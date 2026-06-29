import { Router, Request, Response } from 'express';
import pool from '../db/pool';
import { authenticate, requireAdmin } from '../middleware/auth';
import { upload } from '../middleware/upload';

const router = Router();

// Helper to build media URL
function mediaUrl(req: Request, file?: Express.Multer.File): string | undefined {
  if (!file) return undefined;
  return `${req.protocol}://${req.get('host')}/${file.path}`;
}

// GET /api/news — public feed
// Query params: ?category=slug  ?breaking=true  ?mine=true  ?page=1  ?limit=20  ?search=keyword
router.get('/', async (req: Request, res: Response) => {
  // 💡 FIXED: Extracted 'search' query parameter from incoming request
  const { category, breaking, mine, search, page = '1', limit = '20' } = req.query;
  const offset = (Number(page) - 1) * Number(limit);

  let where = ['n.is_published = true'];
  const params: unknown[] = [];

  if (category) {
    params.push(category);
    where.push(`c.slug = $${params.length}`);
  }
  if (breaking === 'true') {
    where.push(`n.is_breaking = true`);
  }

  // 💡 FIXED: If a search keyword is provided, add case-insensitive matching rules
  if (search && typeof search === 'string' && search.trim() !== '') {
    params.push(`%${search.trim()}%`);
    where.push(`(n.title ILIKE $${params.length} OR n.content ILIKE $${params.length} OR n.summary ILIKE $${params.length})`);
  }

  // For authenticated users, allow ?mine=true
  if (mine === 'true') {
    // handled separately below — requires auth
  }

  const whereClause = where.length ? `WHERE ${where.join(' AND ')}` : '';

  const sql = `
    SELECT
      n.*,
      c.name AS category_name,
      c.slug AS category_slug,
      u.name AS author_name
    FROM news n
    LEFT JOIN categories c ON n.category_id = c.id
    LEFT JOIN users u ON n.author_id = u.id
    ${whereClause}
    ORDER BY n.is_breaking DESC, n.created_at DESC
    LIMIT $${params.length + 1} OFFSET $${params.length + 2}
  `;
  params.push(Number(limit), offset);

  const countSql = `
    SELECT COUNT(*) FROM news n
    LEFT JOIN categories c ON n.category_id = c.id
    ${whereClause}
  `;

  const [rows, countRes] = await Promise.all([
    pool.query(sql, params),
    pool.query(countSql, params.slice(0, params.length - 2)),
  ]);

  res.json({
    articles: rows.rows,
    total: Number(countRes.rows[0].count),
    page: Number(page),
    limit: Number(limit),
  });
});

// GET /api/news/mine — authenticated reporter's own articles
router.get('/mine', authenticate, async (req: Request, res: Response) => {
  const result = await pool.query(
    `SELECT n.*, c.name AS category_name, c.slug AS category_slug
     FROM news n LEFT JOIN categories c ON n.category_id = c.id
     WHERE n.author_id = $1 ORDER BY n.created_at DESC`,
    [req.user!.id]
  );
  res.json(result.rows);
});

// GET /api/news/breaking — public breaking news
router.get('/breaking', async (_req, res: Response) => {
  const result = await pool.query(
    `SELECT n.*, c.name AS category_name, u.name AS author_name
     FROM news n
     LEFT JOIN categories c ON n.category_id = c.id
     LEFT JOIN users u ON n.author_id = u.id
     WHERE n.is_breaking = true AND n.is_published = true
     ORDER BY n.created_at DESC LIMIT 10`
  );
  res.json(result.rows);
});

// GET /api/news/:id — public single article
router.get('/:id', async (req: Request, res: Response) => {
  const result = await pool.query(
    `SELECT n.*, c.name AS category_name, c.slug AS category_slug, u.name AS author_name
     FROM news n
     LEFT JOIN categories c ON n.category_id = c.id
     LEFT JOIN users u ON n.author_id = u.id
     WHERE n.id = $1`,
    [req.params.id]
  );
  if (!result.rows[0]) return res.status(404).json({ error: 'Article not found' });
  res.json(result.rows[0]);
});

// POST /api/news — create article (multipart/form-data)
router.post(
  '/',
  authenticate,
  upload.fields([
    { name: 'image', maxCount: 1 },
    { name: 'video', maxCount: 1 },
    { name: 'audio', maxCount: 1 },
  ]),
  async (req: Request, res: Response) => {
    const { title, content, summary, category_id, is_breaking, is_published } = req.body;
    if (!title || !content) return res.status(400).json({ error: 'Title and content required' });

    const files = req.files as { [fieldname: string]: Express.Multer.File[] } | undefined;
    const imageFile = files?.['image']?.[0];
    const videoFile = files?.['video']?.[0];
    const audioFile = files?.['audio']?.[0];

    let imageUrl: string | undefined;
    let videoUrl: string | undefined;
    let audioUrl: string | undefined;
    let mediaType: string = 'none';

    if (imageFile) {
      imageUrl = `${req.protocol}://${req.get('host')}/${imageFile.path}`;
      mediaType = 'image';
    }
    if (videoFile) {
      videoUrl = `${req.protocol}://${req.get('host')}/${videoFile.path}`;
      mediaType = 'video';
    }
    if (audioFile) {
      audioUrl = `${req.protocol}://${req.get('host')}/${audioFile.path}`;
      mediaType = 'audio';
    }

    const breaking = is_breaking === 'true' || is_breaking === true;
    const published = is_published !== 'false' && is_published !== false;

    const result = await pool.query(
      `INSERT INTO news
         (title, content, summary, category_id, image_url, video_url, audio_url, media_type,
          is_breaking, is_published, author_id, published_at)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
       RETURNING *`,
      [
        title, content, summary || null,
        category_id ? Number(category_id) : null,
        imageUrl || null, videoUrl || null, audioUrl || null, mediaType,
        breaking, published, req.user!.id,
        published ? new Date() : null,
      ]
    );

    res.status(201).json(result.rows[0]);
  }
);

// PATCH /api/news/:id — update article
router.patch(
  '/:id',
  authenticate,
  upload.fields([
    { name: 'image', maxCount: 1 },
    { name: 'video', maxCount: 1 },
    { name: 'audio', maxCount: 1 },
  ]),
  async (req: Request, res: Response) => {
    const { id } = req.params;

    const existing = await pool.query('SELECT * FROM news WHERE id = $1', [id]);
    if (!existing.rows[0]) return res.status(404).json({ error: 'Not found' });
    if (req.user!.role !== 'admin' && existing.rows[0].author_id !== req.user!.id) {
      return res.status(403).json({ error: 'Not your article' });
    }

    const { title, content, summary, category_id, is_breaking, is_published } = req.body;

    const files = req.files as { [fieldname: string]: Express.Multer.File[] } | undefined;
    const imageFile = files?.['image']?.[0];
    const videoFile = files?.['video']?.[0];
    const audioFile = files?.['audio']?.[0];

    const updates: string[] = [];
    const params: unknown[] = [];

    const set = (col: string, val: unknown) => {
      params.push(val);
      updates.push(`${col} = $${params.length}`);
    };

    if (title) set('title', title);
    if (content) set('content', content);
    if (summary !== undefined) set('summary', summary);
    if (category_id !== undefined) set('category_id', category_id ? Number(category_id) : null);
    if (is_breaking !== undefined) set('is_breaking', is_breaking === 'true' || is_breaking === true);
    if (is_published !== undefined) {
      const pub = is_published !== 'false' && is_published !== false;
      set('is_published', pub);
      if (pub && !existing.rows[0].published_at) set('published_at', new Date());
    }

    if (imageFile) {
      set('image_url', `${req.protocol}://${req.get('host')}/${imageFile.path}`);
      set('media_type', 'image');
    }
    if (videoFile) {
      set('video_url', `${req.protocol}://${req.get('host')}/${videoFile.path}`);
      set('media_type', 'video');
    }
    if (audioFile) {
      set('audio_url', `${req.protocol}://${req.get('host')}/${audioFile.path}`);
      set('media_type', 'audio');
    }

    if (updates.length === 0) return res.status(400).json({ error: 'No fields to update' });
    set('updated_at', new Date());

    params.push(id);
    const result = await pool.query(
      `UPDATE news SET ${updates.join(', ')} WHERE id = $${params.length} RETURNING *`,
      params
    );
    res.json(result.rows[0]);
  }
);

// PATCH /api/news/:id/breaking — toggle breaking news (admin only)
router.patch('/:id/breaking', authenticate, requireAdmin, async (req: Request, res: Response) => {
  const { is_breaking } = req.body;
  const result = await pool.query(
    'UPDATE news SET is_breaking = $1, updated_at = NOW() WHERE id = $2 RETURNING id, is_breaking',
    [Boolean(is_breaking), req.params.id]
  );
  if (!result.rows[0]) return res.status(404).json({ error: 'Not found' });
  res.json(result.rows[0]);
});

// DELETE /api/news/:id
router.delete('/:id', authenticate, async (req: Request, res: Response) => {
  const existing = await pool.query('SELECT author_id FROM news WHERE id = $1', [req.params.id]);
  if (!existing.rows[0]) return res.status(404).json({ error: 'Not found' });
  if (req.user!.role !== 'admin' && existing.rows[0].author_id !== req.user!.id) {
    return res.status(403).json({ error: 'Not your article' });
  }
  await pool.query('DELETE FROM news WHERE id = $1', [req.params.id]);
  res.json({ message: 'Deleted' });
});

export default router;
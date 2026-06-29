import { Router, Request, Response } from 'express';
import pool from '../db/pool';
import { authenticate, requireAdmin } from '../middleware/auth';

const router = Router();

// GET /api/categories — public
router.get('/', async (_req, res: Response) => {
  const result = await pool.query('SELECT * FROM categories ORDER BY name ASC');
  res.json(result.rows);
});

// POST /api/categories — admin only
router.post('/', authenticate, requireAdmin, async (req: Request, res: Response) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: 'Category name required' });
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  try {
    const result = await pool.query(
      'INSERT INTO categories (name, slug) VALUES ($1, $2) RETURNING *',
      [name, slug]
    );
    res.status(201).json(result.rows[0]);
  } catch {
    res.status(409).json({ error: 'Category already exists' });
  }
});

// DELETE /api/categories/:id — admin only
router.delete('/:id', authenticate, requireAdmin, async (req: Request, res: Response) => {
  await pool.query('DELETE FROM categories WHERE id = $1', [req.params.id]);
  res.json({ message: 'Category deleted' });
});

export default router;

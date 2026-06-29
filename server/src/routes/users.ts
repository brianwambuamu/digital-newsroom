import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';
import pool from '../db/pool';
import { authenticate, requireAdmin } from '../middleware/auth';
import { sendCredentials } from '../middleware/email';

const router = Router();
router.use(authenticate, requireAdmin);

// GET /api/users
router.get('/', async (_req, res: Response) => {
  const result = await pool.query(
    `SELECT id, name, email, role, is_active, created_at FROM users WHERE role = 'reporter' ORDER BY created_at DESC`
  );
  res.json(result.rows);
});

// POST /api/users — create reporter
router.post('/', async (req: Request, res: Response) => {
  const { name, email } = req.body;
  if (!name || !email) return res.status(400).json({ error: 'Name and email required' });

  const exists = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
  if (exists.rows.length > 0) return res.status(409).json({ error: 'Email already in use' });

  const tempPassword = uuidv4().slice(0, 12);
  const hash = await bcrypt.hash(tempPassword, 12);

  const result = await pool.query(
    `INSERT INTO users (name, email, password_hash, role) VALUES ($1, $2, $3, 'reporter') RETURNING id, name, email, role, is_active, created_at`,
    [name, email, hash]
  );

  try {
    await sendCredentials(email, name, tempPassword);
  } catch (err) {
    console.error('Email send failed:', err);
  }

  res.status(201).json(result.rows[0]);
});

// PATCH /api/users/:id/terminate
router.patch('/:id/terminate', async (req: Request, res: Response) => {
  await pool.query('UPDATE users SET is_active = false WHERE id = $1', [req.params.id]);
  res.json({ message: 'Reporter deactivated' });
});

// PATCH /api/users/:id/reactivate
router.patch('/:id/reactivate', async (req: Request, res: Response) => {
  await pool.query('UPDATE users SET is_active = true WHERE id = $1', [req.params.id]);
  res.json({ message: 'Reporter reactivated' });
});

// DELETE /api/users/:id
router.delete('/:id', async (req: Request, res: Response) => {
  await pool.query('DELETE FROM users WHERE id = $1 AND role = $2', [req.params.id, 'reporter']);
  res.json({ message: 'Reporter deleted' });
});

export default router;

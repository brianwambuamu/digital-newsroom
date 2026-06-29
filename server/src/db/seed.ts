import bcrypt from 'bcryptjs';
import pool from './pool';
import dotenv from 'dotenv';
dotenv.config();

const CATEGORIES = [
  { name: 'Breaking News', slug: 'breaking-news' },
  { name: 'Politics', slug: 'politics' },
  { name: 'Business', slug: 'business' },
  { name: 'Technology', slug: 'technology' },
  { name: 'Sports', slug: 'sports' },
  { name: 'Entertainment', slug: 'entertainment' },
  { name: 'Health', slug: 'health' },
  { name: 'Science', slug: 'science' },
  { name: 'World', slug: 'world' },
  { name: 'Lifestyle', slug: 'lifestyle' },
  { name: 'Opinion', slug: 'opinion' },
  { name: 'Environment', slug: 'environment' },
  { name: 'Education', slug: 'education' },
  { name: 'Crime & Justice', slug: 'crime-justice' },
  { name: 'Finance', slug: 'finance' },
  { name: 'Travel', slug: 'travel' },
  { name: 'Food & Drink', slug: 'food-drink' },
  { name: 'Arts & Culture', slug: 'arts-culture' },
];

async function seed() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // Seed categories
    for (const cat of CATEGORIES) {
      await client.query(
        `INSERT INTO categories (name, slug) VALUES ($1, $2) ON CONFLICT (slug) DO NOTHING`,
        [cat.name, cat.slug]
      );
    }
    console.log(`✅  Seeded ${CATEGORIES.length} categories`);

    // Seed admin
    const email = process.env.INITIAL_ADMIN_EMAIL || 'admin@newsroom.com';
    const password = process.env.INITIAL_ADMIN_PASSWORD || 'Admin@123';
    const name = process.env.INITIAL_ADMIN_NAME || 'Admin';

    const existing = await client.query('SELECT id FROM users WHERE email = $1', [email]);
    if (existing.rows.length === 0) {
      const hash = await bcrypt.hash(password, 12);
      await client.query(
        `INSERT INTO users (name, email, password_hash, role) VALUES ($1, $2, $3, 'admin')`,
        [name, email, hash]
      );
      console.log(`✅  Admin created: ${email}`);
    } else {
      console.log(`ℹ️   Admin already exists: ${email}`);
    }

    await client.query('COMMIT');
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('Seed failed:', err);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
}

seed();

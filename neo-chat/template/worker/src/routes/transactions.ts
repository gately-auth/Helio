import { Hono } from 'hono';
import { dbGet, dbAll } from '../lib/db';
import type { Env } from '../index';

export const transactionRoutes = new Hono<{
  Bindings: Env;
  Variables: { userId: string };
}>();

// GET /transactions
transactionRoutes.get('/', async (c) => {
  const userId = c.get('userId');
  const page = Number(c.req.query('page') ?? 1);
  const limit = Math.min(Number(c.req.query('limit') ?? 20), 100);
  const category = c.req.query('category');
  const offset = (page - 1) * limit;

  // Get account id for this user
  const account = await dbGet<{ id: string }>(
    c.env.DB,
    'SELECT id FROM accounts WHERE user_id = ? LIMIT 1',
    [userId]
  );
  if (!account) return c.json([]);

  let query = 'SELECT * FROM transactions WHERE account_id = ?';
  const params: unknown[] = [account.id];

  if (category && category !== 'All') {
    query += ' AND category = ?';
    params.push(category);
  }

  query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
  params.push(limit, offset);

  const transactions = await dbAll(c.env.DB, query, params);
  return c.json(transactions);
});

// GET /transactions/:id
transactionRoutes.get('/:id', async (c) => {
  const userId = c.get('userId');
  const txId = c.req.param('id');

  const account = await dbGet<{ id: string }>(
    c.env.DB,
    'SELECT id FROM accounts WHERE user_id = ? LIMIT 1',
    [userId]
  );
  if (!account) return c.json({ error: 'Not found' }, 404);

  const tx = await dbGet(
    c.env.DB,
    'SELECT * FROM transactions WHERE id = ? AND account_id = ?',
    [txId, account.id]
  );
  if (!tx) return c.json({ error: 'Transaction not found' }, 404);
  return c.json(tx);
});

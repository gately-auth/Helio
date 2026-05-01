import { Hono } from 'hono';
import { dbGet } from '../lib/db';
import type { Env } from '../index';

export const accountRoutes = new Hono<{
  Bindings: Env;
  Variables: { userId: string };
}>();

// GET /account
accountRoutes.get('/', async (c) => {
  const userId = c.get('userId');
  const account = await dbGet(
    c.env.DB,
    'SELECT * FROM accounts WHERE user_id = ? LIMIT 1',
    [userId]
  );
  if (!account) return c.json({ error: 'Account not found' }, 404);
  return c.json(account);
});

// GET /account/balance
accountRoutes.get('/balance', async (c) => {
  const userId = c.get('userId');
  const account = await dbGet<{ balance: number; available_balance: number }>(
    c.env.DB,
    'SELECT balance, available_balance FROM accounts WHERE user_id = ? LIMIT 1',
    [userId]
  );
  if (!account) return c.json({ error: 'Account not found' }, 404);
  return c.json(account);
});

// GET /account/user
accountRoutes.get('/user', async (c) => {
  const userId = c.get('userId');
  const user = await dbGet(
    c.env.DB,
    'SELECT id, name, email, kyc_status, created_at FROM users WHERE id = ?',
    [userId]
  );
  if (!user) return c.json({ error: 'User not found' }, 404);
  return c.json(user);
});

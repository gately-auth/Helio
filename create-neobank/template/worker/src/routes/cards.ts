import { Hono } from 'hono';
import { dbGet, dbAll, dbRun } from '../lib/db';
import type { Env } from '../index';

export const cardRoutes = new Hono<{
  Bindings: Env;
  Variables: { userId: string };
}>();

// GET /cards
cardRoutes.get('/', async (c) => {
  const userId = c.get('userId');
  const account = await dbGet<{ id: string }>(
    c.env.DB,
    'SELECT id FROM accounts WHERE user_id = ? LIMIT 1',
    [userId]
  );
  if (!account) return c.json([]);

  const cards = await dbAll(
    c.env.DB,
    'SELECT * FROM cards WHERE account_id = ? ORDER BY created_at ASC',
    [account.id]
  );
  return c.json(cards);
});

// PATCH /cards/:id/freeze
cardRoutes.patch('/:id/freeze', async (c) => {
  const userId = c.get('userId');
  const cardId = c.req.param('id');
  const { frozen } = await c.req.json<{ frozen: boolean }>();

  const account = await dbGet<{ id: string }>(
    c.env.DB,
    'SELECT id FROM accounts WHERE user_id = ? LIMIT 1',
    [userId]
  );
  if (!account) return c.json({ error: 'Not found' }, 404);

  const card = await dbGet(
    c.env.DB,
    'SELECT * FROM cards WHERE id = ? AND account_id = ?',
    [cardId, account.id]
  );
  if (!card) return c.json({ error: 'Card not found' }, 404);

  await dbRun(
    c.env.DB,
    'UPDATE cards SET frozen = ? WHERE id = ?',
    [frozen ? 1 : 0, cardId]
  );

  const updated = await dbGet(c.env.DB, 'SELECT * FROM cards WHERE id = ?', [cardId]);
  return c.json(updated);
});

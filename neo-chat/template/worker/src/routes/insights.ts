import { Hono } from 'hono';
import { dbGet, dbAll } from '../lib/db';
import type { Env } from '../index';

const CATEGORY_COLORS: Record<string, string> = {
  Food: '#F59E0B',
  Transport: '#3B82F6',
  Shopping: '#8B5CF6',
  Bills: '#EF4444',
  Entertainment: '#EC4899',
  Health: '#10B981',
  Income: '#22C55E',
  Travel: '#06B6D4',
  Other: '#6B7280',
};

export const insightRoutes = new Hono<{
  Bindings: Env;
  Variables: { userId: string };
}>();

// GET /insights/spending — category breakdown for current month
insightRoutes.get('/spending', async (c) => {
  const userId = c.get('userId');
  const account = await dbGet<{ id: string }>(
    c.env.DB,
    'SELECT id FROM accounts WHERE user_id = ? LIMIT 1',
    [userId]
  );
  if (!account) return c.json([]);

  const rows = await dbAll<{ category: string; total: number }>(
    c.env.DB,
    `SELECT category, SUM(amount) as total
     FROM transactions
     WHERE account_id = ?
       AND type = 'debit'
       AND created_at >= datetime('now', 'start of month')
     GROUP BY category
     ORDER BY total DESC`,
    [account.id]
  );

  const grandTotal = rows.reduce((s, r) => s + r.total, 0);

  const insights = rows.map(row => ({
    category: row.category,
    amount: row.total,
    percentage: grandTotal > 0 ? Math.round((row.total / grandTotal) * 100) : 0,
    trend: 'stable' as const,
    color: CATEGORY_COLORS[row.category] ?? CATEGORY_COLORS.Other,
  }));

  return c.json(insights);
});

// GET /insights/monthly — last 6 months spending totals
insightRoutes.get('/monthly', async (c) => {
  const userId = c.get('userId');
  const account = await dbGet<{ id: string }>(
    c.env.DB,
    'SELECT id FROM accounts WHERE user_id = ? LIMIT 1',
    [userId]
  );
  if (!account) return c.json([]);

  const rows = await dbAll<{ month: string; amount: number }>(
    c.env.DB,
    `SELECT strftime('%b', created_at) as month,
            SUM(amount) as amount
     FROM transactions
     WHERE account_id = ?
       AND type = 'debit'
       AND created_at >= datetime('now', '-6 months')
     GROUP BY strftime('%Y-%m', created_at)
     ORDER BY created_at ASC`,
    [account.id]
  );

  return c.json(rows);
});

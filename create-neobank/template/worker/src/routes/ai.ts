import { Hono } from 'hono';
import { dbGet, dbAll } from '../lib/db';
import type { Env } from '../index';

export const aiRoutes = new Hono<{
  Bindings: Env;
  Variables: { userId: string };
}>();

// POST /ai/chat — AI financial assistant powered by Workers AI
aiRoutes.post('/chat', async (c) => {
  const userId = c.get('userId');
  const { message, history = [] } = await c.req.json<{
    message: string;
    history: { role: 'user' | 'assistant'; content: string }[];
  }>();

  if (!message?.trim()) {
    return c.json({ error: 'message is required' }, 400);
  }

  // Fetch user's financial context for the AI
  const account = await dbGet<{ balance: number; available_balance: number }>(
    c.env.DB,
    'SELECT balance, available_balance FROM accounts WHERE user_id = ? LIMIT 1',
    [userId]
  );

  const recentTx = await dbAll<{ description: string; amount: number; type: string; category: string; created_at: string }>(
    c.env.DB,
    `SELECT description, amount, type, category, created_at
     FROM transactions t
     JOIN accounts a ON t.account_id = a.id
     WHERE a.user_id = ?
     ORDER BY t.created_at DESC
     LIMIT 10`,
    [userId]
  );

  const spendingByCategory = await dbAll<{ category: string; total: number }>(
    c.env.DB,
    `SELECT category, SUM(amount) as total
     FROM transactions t
     JOIN accounts a ON t.account_id = a.id
     WHERE a.user_id = ?
       AND t.type = 'debit'
       AND t.created_at >= datetime('now', 'start of month')
     GROUP BY category
     ORDER BY total DESC`,
    [userId]
  );

  // Build system prompt with financial context
  const systemPrompt = `You are a helpful AI financial assistant for NeoBank. You help users understand their spending, manage budgets, and make better financial decisions.

Current user financial context:
- Account balance: $${account?.balance?.toFixed(2) ?? 'N/A'}
- Available balance: $${account?.available_balance?.toFixed(2) ?? 'N/A'}
- Recent transactions (last 10): ${JSON.stringify(recentTx.map(t => ({
    description: t.description,
    amount: t.amount,
    type: t.type,
    category: t.category,
    date: t.created_at,
  })))}
- This month's spending by category: ${JSON.stringify(spendingByCategory)}

Guidelines:
- Be concise and friendly
- Use specific numbers from the user's data when relevant
- Give actionable advice
- Format currency as USD
- Keep responses under 150 words unless the user asks for detail`;

  try {
    // Use Cloudflare Workers AI (llama model)
    const response = await c.env.AI.run('@cf/meta/llama-3.1-8b-instruct', {
      messages: [
        { role: 'system', content: systemPrompt },
        ...history.slice(-6), // Keep last 6 messages for context
        { role: 'user', content: message },
      ],
      max_tokens: 300,
    });

    const aiMessage = (response as any).response ?? "I couldn't process that. Please try again.";
    return c.json({ message: aiMessage });
  } catch (err) {
    console.error('Workers AI error:', err);
    return c.json({ error: 'AI service unavailable' }, 503);
  }
});

// POST /ai/categorize — Auto-categorize a transaction using AI
aiRoutes.post('/categorize', async (c) => {
  const { description } = await c.req.json<{ description: string }>();

  if (!description?.trim()) {
    return c.json({ error: 'description is required' }, 400);
  }

  const CATEGORIES = ['Food', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Health', 'Income', 'Travel', 'Other'];

  try {
    const response = await c.env.AI.run('@cf/meta/llama-3.1-8b-instruct', {
      messages: [
        {
          role: 'system',
          content: `You are a transaction categorizer. Given a transaction description, respond with ONLY one of these categories: ${CATEGORIES.join(', ')}. No explanation, just the category name.`,
        },
        { role: 'user', content: description },
      ],
      max_tokens: 10,
    });

    const raw = ((response as any).response ?? 'Other').trim();
    const category = CATEGORIES.find(c => raw.toLowerCase().includes(c.toLowerCase())) ?? 'Other';
    return c.json({ category });
  } catch {
    return c.json({ category: 'Other' });
  }
});

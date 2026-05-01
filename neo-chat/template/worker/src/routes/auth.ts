import { Hono } from 'hono';
import { signToken } from '../lib/jwt';
import { dbGet, dbRun } from '../lib/db';
import type { Env } from '../index';

export const authRoutes = new Hono<{ Bindings: Env }>();

// ─── POST /auth/register ──────────────────────────────────────────────────────

authRoutes.post('/register', async (c) => {
  const { name, email, password } = await c.req.json<{
    name: string;
    email: string;
    password: string;
  }>();

  if (!name || !email || !password) {
    return c.json({ error: 'name, email, and password are required' }, 400);
  }

  // Check if user exists
  const existing = await dbGet(c.env.DB, 'SELECT id FROM users WHERE email = ?', [email]);
  if (existing) {
    return c.json({ error: 'Email already registered' }, 409);
  }

  // Hash password using Web Crypto (bcrypt not available in Workers)
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const passwordHash = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

  // Create user
  const userId = crypto.randomUUID();
  await dbRun(c.env.DB,
    'INSERT INTO users (id, name, email, password, kyc_status) VALUES (?, ?, ?, ?, ?)',
    [userId, name, email, passwordHash, 'verified']
  );

  // Create default checking account
  const accountId = crypto.randomUUID();
  const accountNumber = Array.from({ length: 16 }, () => Math.floor(Math.random() * 10)).join('');
  await dbRun(c.env.DB,
    'INSERT INTO accounts (id, user_id, account_number, balance, available_balance) VALUES (?, ?, ?, ?, ?)',
    [accountId, userId, accountNumber, 1000.00, 1000.00]
  );

  // Create default card
  const cardId = crypto.randomUUID();
  const last4 = accountNumber.slice(-4);
  const expiry = `${String(new Date().getMonth() + 1).padStart(2, '0')}/${new Date().getFullYear() + 3 - 2000}`;
  await dbRun(c.env.DB,
    'INSERT INTO cards (id, account_id, last4, type, holder_name, expiry) VALUES (?, ?, ?, ?, ?, ?)',
    [cardId, accountId, last4, 'Visa', name, expiry]
  );

  const token = await signToken(userId, c.env.JWT_SECRET);
  const user = await dbGet(c.env.DB, 'SELECT id, name, email, kyc_status, created_at FROM users WHERE id = ?', [userId]);

  return c.json({ token, user }, 201);
});

// ─── POST /auth/login ─────────────────────────────────────────────────────────

authRoutes.post('/login', async (c) => {
  const { email, password } = await c.req.json<{ email: string; password: string }>();

  if (!email || !password) {
    return c.json({ error: 'email and password are required' }, 400);
  }

  const user = await dbGet<{ id: string; name: string; email: string; password: string; kyc_status: string }>(
    c.env.DB,
    'SELECT id, name, email, password, kyc_status FROM users WHERE email = ?',
    [email]
  );

  if (!user) {
    return c.json({ error: 'Invalid credentials' }, 401);
  }

  // Verify password
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const passwordHash = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

  if (passwordHash !== user.password) {
    return c.json({ error: 'Invalid credentials' }, 401);
  }

  const token = await signToken(user.id, c.env.JWT_SECRET);
  const { password: _, ...safeUser } = user;

  return c.json({ token, user: safeUser });
});

// ─── GET /auth/me ─────────────────────────────────────────────────────────────

authRoutes.get('/me', async (c) => {
  const authHeader = c.req.header('Authorization');
  if (!authHeader?.startsWith('Bearer ')) {
    return c.json({ error: 'Unauthorized' }, 401);
  }
  // Handled by middleware on protected routes — this is a convenience endpoint
  return c.json({ error: 'Use /account for user data' }, 400);
});

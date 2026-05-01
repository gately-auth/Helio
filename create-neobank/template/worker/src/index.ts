/**
 * NeoBank Cloudflare Worker
 * Hono-based REST API backed by D1 (SQLite) and Workers AI
 */

import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { logger } from 'hono/logger';
import { prettyJSON } from 'hono/pretty-json';
import { authRoutes } from './routes/auth';
import { accountRoutes } from './routes/account';
import { transactionRoutes } from './routes/transactions';
import { cardRoutes } from './routes/cards';
import { insightRoutes } from './routes/insights';
import { aiRoutes } from './routes/ai';
import { authMiddleware } from './middleware/auth';

export type Env = {
  DB: D1Database;
  AI: Ai;
  SESSIONS: KVNamespace;
  JWT_SECRET: string;
  ENVIRONMENT: string;
};

const app = new Hono<{ Bindings: Env }>();

// ─── Global Middleware ────────────────────────────────────────────────────────

app.use('*', logger());
app.use('*', prettyJSON());
app.use('*', cors({
  origin: ['http://localhost:8081', 'http://localhost:19006', 'exp://localhost:8081'],
  allowMethods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
}));

// ─── Health Check ─────────────────────────────────────────────────────────────

app.get('/', (c) => c.json({ status: 'ok', service: 'NeoBank API', version: '1.0.0' }));
app.get('/health', (c) => c.json({ status: 'ok', timestamp: new Date().toISOString() }));

// ─── Public Routes ────────────────────────────────────────────────────────────

app.route('/auth', authRoutes);

// ─── Protected Routes ─────────────────────────────────────────────────────────

app.use('/account/*', authMiddleware);
app.use('/transactions/*', authMiddleware);
app.use('/cards/*', authMiddleware);
app.use('/insights/*', authMiddleware);
app.use('/ai/*', authMiddleware);

app.route('/account', accountRoutes);
app.route('/transactions', transactionRoutes);
app.route('/cards', cardRoutes);
app.route('/insights', insightRoutes);
app.route('/ai', aiRoutes);

// ─── 404 ─────────────────────────────────────────────────────────────────────

app.notFound((c) => c.json({ error: 'Not found' }, 404));
app.onError((err, c) => {
  console.error(err);
  return c.json({ error: err.message ?? 'Internal server error' }, 500);
});

export default app;

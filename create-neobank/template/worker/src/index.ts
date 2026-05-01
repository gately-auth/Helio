/**
 * HelioChat Cloudflare Worker
 * Streams AI responses using Workers AI (Llama, Mistral, etc.)
 */

import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { logger } from 'hono/logger';

export type Env = {
  AI: Ai;
};

const app = new Hono<{ Bindings: Env }>();

app.use('*', logger());
app.use('*', cors({
  origin: ['http://localhost:3000', 'http://localhost:5173', 'http://localhost:4321'],
  allowMethods: ['GET', 'POST', 'OPTIONS'],
  allowHeaders: ['Content-Type'],
}));

// ─── Health ───────────────────────────────────────────────────────────────────

app.get('/', c => c.json({ status: 'ok', service: 'HelioChat API' }));

// ─── GET /models ──────────────────────────────────────────────────────────────

app.get('/models', c => c.json([
  { id: '@cf/meta/llama-3.1-8b-instruct',              name: 'Llama 3.1 8B' },
  { id: '@cf/meta/llama-3.2-11b-vision-instruct',      name: 'Llama 3.2 11B' },
  { id: '@cf/mistral/mistral-7b-instruct-v0.1',        name: 'Mistral 7B' },
  { id: '@cf/google/gemma-7b-it-lora',                 name: 'Gemma 7B' },
  { id: '@hf/thebloke/deepseek-coder-6.7b-instruct-awq', name: 'DeepSeek Coder 6.7B' },
]));

// ─── POST /chat ───────────────────────────────────────────────────────────────

app.post('/chat', async (c) => {
  const { messages, model, system } = await c.req.json<{
    messages: { role: string; content: string }[];
    model?: string;
    system?: string;
  }>();

  if (!messages?.length) {
    return c.json({ error: 'messages array is required' }, 400);
  }

  const selectedModel = model ?? '@cf/meta/llama-3.1-8b-instruct';

  // Build message list with optional system prompt
  const fullMessages = [
    {
      role: 'system',
      content: system ?? 'You are a helpful, concise AI assistant. Format code in markdown code blocks.',
    },
    ...messages.slice(-20), // Keep last 20 messages for context
  ];

  try {
    // Stream response using Workers AI
    const stream = await c.env.AI.run(selectedModel as any, {
      messages: fullMessages,
      stream: true,
      max_tokens: 1024,
    });

    // Return SSE stream
    return new Response(stream as ReadableStream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
        'Access-Control-Allow-Origin': '*',
      },
    });
  } catch (err: any) {
    console.error('AI error:', err);
    return c.json({ error: err.message ?? 'AI request failed' }, 500);
  }
});

app.notFound(c => c.json({ error: 'Not found' }, 404));
app.onError((err, c) => c.json({ error: err.message }, 500));

export default app;

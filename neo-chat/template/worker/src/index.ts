/**
 * NeoChat Cloudflare Worker
 * Streams AI responses using Workers AI
 */

import { Hono } from 'hono';
import { logger } from 'hono/logger';

export type Env = { AI: Ai };

const CORS_HEADERS = {
  'Access-Control-Allow-Origin':  '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

const app = new Hono<{ Bindings: Env }>();

app.use('*', logger());

// Handle preflight for every route
app.options('*', c => new Response(null, { status: 204, headers: CORS_HEADERS }));

// ── Health ────────────────────────────────────────────────────────────────────
app.get('/', c => {
  return new Response(JSON.stringify({ status: 'ok', service: 'NeoChat API' }), {
    headers: { 'Content-Type': 'application/json', ...CORS_HEADERS },
  });
});

// ── GET /models ───────────────────────────────────────────────────────────────
app.get('/models', c => {
  const models = [
    { id: '@cf/meta/llama-3.1-8b-instruct',                name: 'Llama 3.1 8B' },
    { id: '@cf/meta/llama-3.2-11b-vision-instruct',        name: 'Llama 3.2 11B' },
    { id: '@cf/mistral/mistral-7b-instruct-v0.1',          name: 'Mistral 7B' },
    { id: '@cf/google/gemma-7b-it-lora',                   name: 'Gemma 7B' },
    { id: '@hf/thebloke/deepseek-coder-6.7b-instruct-awq', name: 'DeepSeek Coder 6.7B' },
  ];
  return new Response(JSON.stringify(models), {
    headers: { 'Content-Type': 'application/json', ...CORS_HEADERS },
  });
});

// ── POST /chat ────────────────────────────────────────────────────────────────
app.post('/chat', async (c) => {
  let body: {
    messages?: { role: string; content: string }[];
    model?: string;
    system?: string;
  };

  try {
    body = await c.req.json();
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON body' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json', ...CORS_HEADERS },
    });
  }

  const { messages, model, system } = body;

  if (!messages?.length) {
    return new Response(JSON.stringify({ error: 'messages array is required' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json', ...CORS_HEADERS },
    });
  }

  const selectedModel = (model ?? '@cf/meta/llama-3.1-8b-instruct') as any;

  const systemContent = system?.trim() ||
    'You are a helpful, concise AI assistant. Format code in markdown code blocks with the language specified.';

  const fullMessages: { role: string; content: string }[] = [
    { role: 'system', content: systemContent },
    ...messages.slice(-20),
  ];

  try {
    const aiStream = await c.env.AI.run(selectedModel, {
      messages: fullMessages as any,
      stream: true,
      max_tokens: 2048,
    }) as ReadableStream;

    return new Response(aiStream, {
      headers: {
        'Content-Type':  'text/event-stream',
        'Cache-Control': 'no-cache, no-transform',
        'Connection':    'keep-alive',
        'X-Accel-Buffering': 'no',
        ...CORS_HEADERS,
      },
    });
  } catch (err: any) {
    console.error('Workers AI error:', err);
    return new Response(JSON.stringify({ error: err?.message ?? 'AI request failed' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json', ...CORS_HEADERS },
    });
  }
});

app.notFound(c =>
  new Response(JSON.stringify({ error: 'Not found' }), {
    status: 404,
    headers: { 'Content-Type': 'application/json', ...CORS_HEADERS },
  })
);

export default app;

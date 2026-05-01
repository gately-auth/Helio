# HelioChat

**AI Chatbot Template — Cloudflare Workers AI + React + Vite**

Built by [Gately](https://usegately.com)

---

A clean, fast AI chat app template. Pick a model, start chatting. No database, no auth, no complexity.

## Features

- 💬 Streaming AI chat (Server-Sent Events)
- 🤖 5 built-in models — Llama 3.1, Mistral, Gemma, DeepSeek Coder
- 🌙 Dark UI with markdown + syntax highlighting
- 💾 Chat history saved in localStorage (no backend needed)
- ⚡ Cloudflare Workers AI — runs at the edge globally
- 🔧 Settings page — custom system prompt, API URL

## Quick Start

### 1. Start the Worker (AI backend)

```bash
cd worker
npm install
wrangler dev
```

That's it. No database, no secrets needed for local dev.

### 2. Start the React app

```bash
cd app
npm install
cp .env.example .env
npm run dev
```

Open **http://localhost:3000** and start chatting.

## Deploy

### Worker
```bash
cd worker
wrangler deploy
```

### App (Cloudflare Pages)
```bash
cd app
npm run build
wrangler pages deploy dist
```

## Stack

| | |
|---|---|
| Frontend | React 18 + Vite + Tailwind CSS |
| Backend | Cloudflare Workers + Hono |
| AI | Cloudflare Workers AI |
| Storage | localStorage (browser) |

---

Built with ❤️ by [Gately](https://usegately.com)

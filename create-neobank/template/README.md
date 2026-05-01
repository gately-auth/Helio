# NeoBank

**AI-Powered Mobile Banking App Template**

Built by [Gately](https://usegately.com) · Expo · Cloudflare D1 · Workers AI

---

A production-ready mobile banking app template with AI-powered spending insights, transaction categorization, and a financial assistant chat — all running at the edge on Cloudflare.

## Features

- **Dashboard** — Balance card, quick actions, spending chart, recent transactions
- **Transaction history** — Paginated list with search and category filters
- **Card management** — Freeze/unfreeze, spending limits, online payments toggle
- **AI Assistant** — Chat with your finances, powered by Cloudflare Workers AI (Llama 3.1)
- **Auto-categorization** — AI categorizes transactions automatically
- **Biometric auth** — Face ID / fingerprint login via `expo-local-authentication`
- **Dark/light mode** — System-aware, instant toggle
- **Edge backend** — Cloudflare Workers + D1 (SQLite) + Workers AI
- **Secure** — JWT auth, tokens stored in `expo-secure-store`

## Stack

| Layer | Tech |
|-------|------|
| Mobile App | Expo (React Native) |
| Navigation | Expo Router (file-based) |
| Backend | Cloudflare Workers + Hono |
| Database | Cloudflare D1 (SQLite at edge) |
| AI | Cloudflare Workers AI (Llama 3.1 8B) |
| Auth | JWT + expo-secure-store |
| Styling | StyleSheet + LinearGradient |

## Quick Start

```bash
npm create neobank@latest my-bank-app
cd my-bank-app
```

### 1. Set up the database

```bash
cd worker

# Create D1 database
wrangler d1 create neobank-db

# Copy the database_id from the output into wrangler.toml

# Run migrations
npm run db:migrate

# Seed demo data
npm run db:seed
```

### 2. Set JWT secret

```bash
wrangler secret put JWT_SECRET
# Enter a strong random string when prompted
```

### 3. Start the Worker

```bash
# In /worker
wrangler dev
```

### 4. Start the Expo app

```bash
# In /app
cp .env.example .env
# EXPO_PUBLIC_API_URL=http://localhost:8787 (already set)

npx expo start
```

Scan the QR code with Expo Go, or press `i` for iOS simulator / `a` for Android.

## Project Structure

```
my-bank-app/
├── app/                        # Expo React Native app
│   └── src/
│       ├── app/
│       │   ├── (auth)/         # Login screen
│       │   ├── (tabs)/         # Main tab screens
│       │   │   ├── index.tsx   # Home / Dashboard
│       │   │   ├── transactions.tsx
│       │   │   ├── cards.tsx
│       │   │   ├── ai.tsx      # AI chat
│       │   │   └── profile.tsx
│       │   └── _layout.tsx
│       ├── components/         # Shared UI components
│       ├── constants/          # Colors, config
│       ├── context/            # AuthContext
│       ├── hooks/              # useColorScheme
│       ├── lib/                # API client
│       └── types/              # TypeScript types
│
└── worker/                     # Cloudflare Worker API
    ├── src/
    │   ├── index.ts            # Hono app entry
    │   ├── middleware/         # Auth middleware
    │   ├── routes/             # auth, account, transactions, cards, insights, ai
    │   └── lib/                # JWT, DB helpers
    ├── schema.sql              # D1 schema
    ├── seed.sql                # Demo data
    └── wrangler.toml           # Cloudflare config
```

## Customization

### Branding
Edit `app/src/constants/Colors.ts` to change the primary color:
```ts
const tint = '#6C63FF'; // Change this to your brand color
```

### API URL
Set `EXPO_PUBLIC_API_URL` in `app/.env` to point to your deployed Worker.

### Deploy Worker
```bash
cd worker
wrangler deploy
wrangler d1 execute neobank-db --remote --file=./schema.sql
```

### Deploy App
```bash
cd app
npx expo build  # or use EAS Build
```

## Demo Credentials

```
Email:    demo@neobank.app
Password: password
```

---

Built with ❤️ by [Gately](https://usegately.com)

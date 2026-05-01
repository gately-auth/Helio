-- NeoBank D1 Schema
-- Run: wrangler d1 execute neobank-db --file=./schema.sql

PRAGMA foreign_keys = ON;

-- ─── Users ────────────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS users (
  id          TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  name        TEXT NOT NULL,
  email       TEXT NOT NULL UNIQUE,
  password    TEXT NOT NULL,
  kyc_status  TEXT NOT NULL DEFAULT 'pending' CHECK (kyc_status IN ('pending', 'verified', 'rejected')),
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at  TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);

-- ─── Accounts ─────────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS accounts (
  id               TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  user_id          TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  account_number   TEXT NOT NULL UNIQUE,
  routing_number   TEXT NOT NULL DEFAULT '021000021',
  balance          REAL NOT NULL DEFAULT 0,
  available_balance REAL NOT NULL DEFAULT 0,
  currency         TEXT NOT NULL DEFAULT 'USD',
  type             TEXT NOT NULL DEFAULT 'checking' CHECK (type IN ('checking', 'savings')),
  status           TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'frozen', 'closed')),
  created_at       TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at       TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_accounts_user_id ON accounts(user_id);

-- ─── Transactions ─────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS transactions (
  id           TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  account_id   TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  amount       REAL NOT NULL,
  type         TEXT NOT NULL CHECK (type IN ('debit', 'credit')),
  category     TEXT NOT NULL DEFAULT 'Other',
  ai_category  TEXT,
  description  TEXT NOT NULL,
  merchant     TEXT,
  status       TEXT NOT NULL DEFAULT 'completed' CHECK (status IN ('pending', 'completed', 'failed')),
  created_at   TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_transactions_account_id ON transactions(account_id);
CREATE INDEX IF NOT EXISTS idx_transactions_created_at ON transactions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_transactions_category ON transactions(category);

-- ─── Cards ────────────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS cards (
  id                TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  account_id        TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  last4             TEXT NOT NULL,
  type              TEXT NOT NULL DEFAULT 'Visa' CHECK (type IN ('Visa', 'Mastercard')),
  holder_name       TEXT NOT NULL,
  expiry            TEXT NOT NULL,
  frozen            INTEGER NOT NULL DEFAULT 0,
  online_payments   INTEGER NOT NULL DEFAULT 1,
  contactless       INTEGER NOT NULL DEFAULT 1,
  monthly_limit     REAL NOT NULL DEFAULT 5000,
  spent_this_month  REAL NOT NULL DEFAULT 0,
  created_at        TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_cards_account_id ON cards(account_id);

-- ─── Sessions ─────────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS sessions (
  id         TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  user_id    TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash TEXT NOT NULL UNIQUE,
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_sessions_token_hash ON sessions(token_hash);
CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions(user_id);

-- NeoBank Demo Seed Data
-- Run: wrangler d1 execute neobank-db --file=./seed.sql

-- Demo user (password: "password")
INSERT OR IGNORE INTO users (id, name, email, password, kyc_status) VALUES
  ('demo-user-001', 'Alex Johnson', 'demo@neobank.app', '$2a$10$rOzJqQZQZQZQZQZQZQZQZOzJqQZQZQZQZQZQZQZQZQZQZQZQZQZQ', 'verified');

-- Demo account
INSERT OR IGNORE INTO accounts (id, user_id, account_number, balance, available_balance) VALUES
  ('demo-account-001', 'demo-user-001', '4532015112830366', 12450.00, 11200.00);

-- Demo cards
INSERT OR IGNORE INTO cards (id, account_id, last4, type, holder_name, expiry, monthly_limit, spent_this_month) VALUES
  ('demo-card-001', 'demo-account-001', '4242', 'Visa', 'Alex Johnson', '12/27', 5000, 1840),
  ('demo-card-002', 'demo-account-001', '5555', 'Mastercard', 'Alex Johnson', '09/26', 3000, 620);

-- Demo transactions
INSERT OR IGNORE INTO transactions (id, account_id, amount, type, category, description, merchant, status, created_at) VALUES
  ('tx-001', 'demo-account-001', 4200.00, 'credit', 'Income', 'Salary deposit', 'Acme Corp', 'completed', datetime('now', '-2 days')),
  ('tx-002', 'demo-account-001', 85.50, 'debit', 'Food', 'Grocery shopping', 'Whole Foods', 'completed', datetime('now', '-1 day')),
  ('tx-003', 'demo-account-001', 12.99, 'debit', 'Entertainment', 'Streaming subscription', 'Netflix', 'completed', datetime('now', '-1 day')),
  ('tx-004', 'demo-account-001', 45.00, 'debit', 'Transport', 'Ride share', 'Uber', 'completed', datetime('now', '-3 hours')),
  ('tx-005', 'demo-account-001', 320.00, 'debit', 'Shopping', 'Online purchase', 'Amazon', 'completed', datetime('now', '-5 hours')),
  ('tx-006', 'demo-account-001', 9.50, 'debit', 'Food', 'Coffee', 'Starbucks', 'completed', datetime('now', '-6 hours')),
  ('tx-007', 'demo-account-001', 150.00, 'debit', 'Bills', 'Electric bill', 'City Power', 'completed', datetime('now', '-4 days')),
  ('tx-008', 'demo-account-001', 250.00, 'credit', 'Income', 'Freelance payment', 'Client XYZ', 'completed', datetime('now', '-5 days')),
  ('tx-009', 'demo-account-001', 67.80, 'debit', 'Food', 'Restaurant dinner', 'The Grill House', 'completed', datetime('now', '-6 days')),
  ('tx-010', 'demo-account-001', 29.99, 'debit', 'Health', 'Pharmacy', 'CVS Pharmacy', 'pending', datetime('now', '-30 minutes'));

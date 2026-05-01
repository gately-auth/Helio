export interface User {
  id: string;
  name: string;
  email: string;
  avatar_url?: string;
  kyc_status: 'pending' | 'verified' | 'rejected';
  created_at: string;
}

export interface Account {
  id: string;
  user_id: string;
  account_number: string;
  routing_number: string;
  balance: number;
  available_balance: number;
  currency: string;
  type: 'checking' | 'savings';
  status: 'active' | 'frozen' | 'closed';
}

export interface Transaction {
  id: string;
  account_id: string;
  amount: number;
  type: 'debit' | 'credit';
  category: string;
  description: string;
  merchant?: string;
  merchant_logo?: string;
  status: 'pending' | 'completed' | 'failed';
  created_at: string;
  ai_category?: string;
}

export interface Card {
  id: string;
  account_id: string;
  last4: string;
  type: 'Visa' | 'Mastercard';
  holder_name: string;
  expiry: string;
  frozen: boolean;
  online_payments: boolean;
  contactless: boolean;
  monthly_limit: number;
  spent_this_month: number;
}

export interface SpendingInsight {
  category: string;
  amount: number;
  percentage: number;
  trend: 'up' | 'down' | 'stable';
  color: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface AuthSession {
  email: string;
  token: string;
  user?: User;
}

/**
 * NeoBank API client
 * All calls go to the Cloudflare Worker backend.
 * Set EXPO_PUBLIC_API_URL in your .env file.
 */

import * as SecureStore from 'expo-secure-store';
import type { Account, Transaction, Card, SpendingInsight, ChatMessage } from '@/types';

const BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:8787';

async function getToken(): Promise<string | null> {
  return SecureStore.getItemAsync('auth_token');
}

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = await getToken();
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Request failed' }));
    throw new Error((err as any).error ?? `HTTP ${res.status}`);
  }

  return res.json() as Promise<T>;
}

export const api = {
  // ─── Auth ────────────────────────────────────────────────────────────────

  async login(email: string, password: string) {
    return request<{ token: string; user: any }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  async register(name: string, email: string, password: string) {
    return request<{ token: string; user: any }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    });
  },

  // ─── Account ─────────────────────────────────────────────────────────────

  async getAccount(): Promise<Account> {
    return request<Account>('/account');
  },

  async getBalance(): Promise<{ balance: number; available_balance: number }> {
    return request('/account/balance');
  },

  // ─── Transactions ─────────────────────────────────────────────────────────

  async getTransactions(params?: {
    page?: number;
    limit?: number;
    category?: string;
  }): Promise<Transaction[]> {
    const qs = new URLSearchParams();
    if (params?.page) qs.set('page', String(params.page));
    if (params?.limit) qs.set('limit', String(params.limit));
    if (params?.category) qs.set('category', params.category);
    return request<Transaction[]>(`/transactions?${qs.toString()}`);
  },

  async getTransaction(id: string): Promise<Transaction> {
    return request<Transaction>(`/transactions/${id}`);
  },

  // ─── Cards ────────────────────────────────────────────────────────────────

  async getCards(): Promise<Card[]> {
    return request<Card[]>('/cards');
  },

  async toggleCardFreeze(cardId: string, freeze: boolean): Promise<Card> {
    return request<Card>(`/cards/${cardId}/freeze`, {
      method: 'PATCH',
      body: JSON.stringify({ frozen: freeze }),
    });
  },

  // ─── Insights ─────────────────────────────────────────────────────────────

  async getSpendingInsights(): Promise<SpendingInsight[]> {
    return request<SpendingInsight[]>('/insights/spending');
  },

  async getMonthlySpending(): Promise<{ month: string; amount: number }[]> {
    return request('/insights/monthly');
  },

  // ─── AI ───────────────────────────────────────────────────────────────────

  async aiChat(
    message: string,
    history: ChatMessage[] = []
  ): Promise<{ message: string }> {
    return request<{ message: string }>('/ai/chat', {
      method: 'POST',
      body: JSON.stringify({ message, history }),
    });
  },

  async categorizeTransaction(description: string): Promise<{ category: string }> {
    return request<{ category: string }>('/ai/categorize', {
      method: 'POST',
      body: JSON.stringify({ description }),
    });
  },
};

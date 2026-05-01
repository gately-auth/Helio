/**
 * Simple localStorage-backed chat session store.
 * No backend needed for persistence — sessions live in the browser.
 */

import type { ChatSession, Message, Attachment } from './api';

export type { Attachment };

const KEY = 'heliochat_sessions';

export function getSessions(): ChatSession[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as ChatSession[];
    return parsed.map(s => ({
      ...s,
      createdAt: new Date(s.createdAt),
      messages: s.messages.map(m => ({ ...m, createdAt: new Date(m.createdAt) })),
    }));
  } catch {
    return [];
  }
}

export function saveSession(session: ChatSession): void {
  const sessions = getSessions().filter(s => s.id !== session.id);
  localStorage.setItem(KEY, JSON.stringify([session, ...sessions]));
}

export function deleteSession(id: string): void {
  const sessions = getSessions().filter(s => s.id !== id);
  localStorage.setItem(KEY, JSON.stringify(sessions));
}

export function getSession(id: string): ChatSession | null {
  return getSessions().find(s => s.id === id) ?? null;
}

export function newSession(model: string): ChatSession {
  return {
    id: crypto.randomUUID(),
    title: 'New Chat',
    model,
    createdAt: new Date(),
    messages: [],
  };
}

export function newMessage(role: 'user' | 'assistant', content: string, attachments?: import('./api').Attachment[]): Message {
  return { id: crypto.randomUUID(), role, content, attachments, createdAt: new Date() };
}

/** Auto-title a session from its first user message */
export function autoTitle(content: string): string {
  return content.length > 40 ? content.slice(0, 40) + '…' : content;
}

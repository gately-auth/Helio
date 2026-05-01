const BASE = import.meta.env.VITE_API_URL ?? 'https://heliochat-worker.khay.workers.dev';

export interface Attachment {
  id: string;
  name: string;
  type: 'image' | 'file';
  mimeType: string;
  dataUrl: string;   // base64 data URL for preview / sending
  size: number;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  attachments?: Attachment[];
  createdAt: Date;
}

export interface ChatSession {
  id: string;
  title: string;
  model: string;
  createdAt: Date;
  messages: Message[];
}

/** Stream a chat response from the Worker */
export async function streamChat(
  messages: { role: string; content: string }[],
  model: string,
  onChunk: (text: string) => void,
  signal?: AbortSignal
): Promise<void> {
  // System prompt from settings (optional)
  const system = localStorage.getItem('heliochat_system_prompt') || undefined;

  // Always use the env-configured URL — never the stale localStorage value
  const url = `${BASE}/chat`;

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages, model, system }),
    signal,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: `HTTP ${res.status}` }));
    throw new Error((err as any).error ?? `HTTP ${res.status}`);
  }

  const reader = res.body?.getReader();
  if (!reader) throw new Error('No response body');

  const decoder = new TextDecoder();
  let buffer = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });

    // Process all complete SSE lines in the buffer
    const lines = buffer.split('\n');
    // Keep the last (potentially incomplete) line in the buffer
    buffer = lines.pop() ?? '';

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed.startsWith('data:')) continue;

      const data = trimmed.slice(5).trim();
      if (!data || data === '[DONE]') continue;

      // Workers AI sends JSON: {"response":"token"} or {"p":"..."}
      try {
        const parsed = JSON.parse(data);
        // Main token field
        const token = parsed.response ?? parsed.token ?? parsed.text ?? parsed.p ?? '';
        if (token) onChunk(token);
      } catch {
        // Fallback: treat as plain text (shouldn't happen with Workers AI)
        if (data) onChunk(data);
      }
    }
  }

  // Flush any remaining buffer content
  if (buffer.trim().startsWith('data:')) {
    const data = buffer.trim().slice(5).trim();
    if (data && data !== '[DONE]') {
      try {
        const parsed = JSON.parse(data);
        const token = parsed.response ?? parsed.token ?? parsed.text ?? '';
        if (token) onChunk(token);
      } catch {
        if (data) onChunk(data);
      }
    }
  }
}

/** Get available models from the Worker */
export async function getModels(): Promise<{ id: string; name: string }[]> {
  const res = await fetch(`${BASE}/models`);
  if (!res.ok) return DEFAULT_MODELS;
  return res.json();
}

export const DEFAULT_MODELS = [
  { id: '@cf/meta/llama-3.1-8b-instruct', name: 'Llama 3.1 8B' },
  { id: '@cf/meta/llama-3.2-11b-vision-instruct', name: 'Llama 3.2 11B' },
  { id: '@cf/mistral/mistral-7b-instruct-v0.1', name: 'Mistral 7B' },
  { id: '@cf/google/gemma-7b-it-lora', name: 'Gemma 7B' },
  { id: '@hf/thebloke/deepseek-coder-6.7b-instruct-awq', name: 'DeepSeek Coder 6.7B' },
];

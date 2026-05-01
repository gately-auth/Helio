const BASE = import.meta.env.VITE_API_URL ?? '/api';

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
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
  const res = await fetch(`${BASE}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages, model }),
    signal,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Request failed' }));
    throw new Error((err as any).error ?? `HTTP ${res.status}`);
  }

  const reader = res.body?.getReader();
  if (!reader) throw new Error('No response body');

  const decoder = new TextDecoder();
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    const chunk = decoder.decode(value, { stream: true });
    // Parse SSE lines: "data: <text>\n\n"
    for (const line of chunk.split('\n')) {
      if (line.startsWith('data: ')) {
        const text = line.slice(6);
        if (text === '[DONE]') return;
        onChunk(text);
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

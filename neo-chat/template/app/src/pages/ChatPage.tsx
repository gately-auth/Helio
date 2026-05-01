import { useEffect, useRef, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Sparkles, Zap, Code2, BookOpen, Lightbulb } from 'lucide-react';
import { ChatMessage } from '../components/ChatMessage';
import { ChatInput } from '../components/ChatInput';
import { ModelPicker } from '../components/ModelPicker';
import { streamChat, DEFAULT_MODELS, type Message } from '../lib/api';
import {
  getSession, saveSession, newSession, newMessage, autoTitle,
} from '../lib/store';

const SUGGESTIONS = [
  { icon: Zap, label: 'Explain quantum computing', prompt: 'Explain quantum computing in simple terms' },
  { icon: Code2, label: 'Write a REST API', prompt: 'Write a simple REST API in TypeScript using Hono' },
  { icon: BookOpen, label: 'Summarize a topic', prompt: 'Summarize the history of the internet in 5 bullet points' },
  { icon: Lightbulb, label: 'Brainstorm ideas', prompt: 'Give me 10 creative SaaS product ideas for developers' },
];

export function ChatPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [messages, setMessages] = useState<Message[]>([]);
  const [model, setModel] = useState(DEFAULT_MODELS[0].id);
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamingContent, setStreamingContent] = useState('');
  const abortRef = useRef<AbortController | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const sessionId = useRef<string>(id ?? '');

  // Load session when route changes
  useEffect(() => {
    if (id) {
      const session = getSession(id);
      if (session) {
        setMessages(session.messages);
        setModel(session.model);
        sessionId.current = id;
      } else {
        navigate('/chat', { replace: true });
      }
    } else {
      setMessages([]);
      sessionId.current = '';
    }
  }, [id]);

  // Scroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, streamingContent]);

  const send = useCallback(async (content: string) => {
    // Create session if needed
    let sid = sessionId.current;
    if (!sid) {
      const session = newSession(model);
      session.title = autoTitle(content);
      saveSession(session);
      sid = session.id;
      sessionId.current = sid;
      navigate(`/chat/${sid}`, { replace: true });
    }

    const userMsg = newMessage('user', content);
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);

    // Persist user message
    const session = getSession(sid)!;
    session.messages = updatedMessages;
    if (session.title === 'New Chat') session.title = autoTitle(content);
    saveSession(session);

    // Stream assistant response
    setIsStreaming(true);
    setStreamingContent('');
    abortRef.current = new AbortController();

    let fullContent = '';
    try {
      await streamChat(
        updatedMessages.map(m => ({ role: m.role, content: m.content })),
        model,
        (chunk) => {
          fullContent += chunk;
          setStreamingContent(fullContent);
        },
        abortRef.current.signal
      );
    } catch (err: any) {
      if (err.name !== 'AbortError') {
        fullContent = `Sorry, something went wrong: ${err.message}`;
        setStreamingContent(fullContent);
      }
    }

    // Commit assistant message
    const assistantMsg = newMessage('assistant', fullContent || '…');
    const finalMessages = [...updatedMessages, assistantMsg];
    setMessages(finalMessages);
    setStreamingContent('');
    setIsStreaming(false);

    // Save final session
    const finalSession = getSession(sid)!;
    finalSession.messages = finalMessages;
    saveSession(finalSession);
  }, [messages, model, navigate]);

  const stop = () => {
    abortRef.current?.abort();
    setIsStreaming(false);
  };

  const isEmpty = messages.length === 0 && !isStreaming;

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800 shrink-0">
        <h1 className="text-sm font-medium text-zinc-300">
          {id ? (getSession(id)?.title ?? 'Chat') : 'New Chat'}
        </h1>
        <ModelPicker value={model} onChange={setModel} />
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto">
        {isEmpty ? (
          <EmptyState onSuggestion={send} />
        ) : (
          <div className="max-w-3xl mx-auto py-4">
            {messages.map(msg => (
              <ChatMessage key={msg.id} message={msg} />
            ))}
            {isStreaming && streamingContent && (
              <ChatMessage
                message={newMessage('assistant', streamingContent)}
                isStreaming
              />
            )}
            {isStreaming && !streamingContent && (
              <div className="flex gap-3 px-4 py-4">
                <div className="w-8 h-8 rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center shrink-0">
                  <span className="flex gap-1">
                    {[0, 1, 2].map(i => (
                      <span
                        key={i}
                        className="w-1.5 h-1.5 rounded-full bg-zinc-400 animate-bounce"
                        style={{ animationDelay: `${i * 0.15}s` }}
                      />
                    ))}
                  </span>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>
        )}
      </div>

      {/* Input */}
      <div className="shrink-0 max-w-3xl mx-auto w-full">
        <ChatInput onSend={send} onStop={stop} isStreaming={isStreaming} />
      </div>
    </div>
  );
}

function EmptyState({ onSuggestion }: { onSuggestion: (p: string) => void }) {
  return (
    <div className="flex flex-col items-center justify-center h-full px-4 text-center">
      <div className="w-14 h-14 rounded-2xl bg-brand-500/20 border border-brand-500/30 flex items-center justify-center mb-4">
        <Sparkles size={24} className="text-brand-400" />
      </div>
      <h2 className="text-xl font-semibold text-white mb-1">How can I help you?</h2>
      <p className="text-sm text-zinc-500 mb-8 max-w-sm">
        Ask me anything — I'm powered by Cloudflare Workers AI running at the edge.
      </p>
      <div className="grid grid-cols-2 gap-3 max-w-lg w-full">
        {SUGGESTIONS.map(({ icon: Icon, label, prompt }) => (
          <button
            key={label}
            onClick={() => onSuggestion(prompt)}
            className="flex items-center gap-3 px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-600 hover:bg-zinc-800/80 text-left transition-colors group"
          >
            <Icon size={16} className="text-zinc-500 group-hover:text-brand-400 transition-colors shrink-0" />
            <span className="text-sm text-zinc-400 group-hover:text-zinc-200 transition-colors">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

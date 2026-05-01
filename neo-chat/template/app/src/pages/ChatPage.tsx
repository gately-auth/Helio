import { useEffect, useRef, useState, useCallback } from 'react';
import { useParams, useNavigate, useOutletContext } from 'react-router-dom';
import { Menu, Sun, Moon } from 'lucide-react';
import { Icon } from '@iconify/react';
import { motion } from 'framer-motion';
import { ChatMessage } from '../components/ChatMessage';
import { ChatInput } from '../components/ChatInput';
import { streamChat, DEFAULT_MODELS, type Message, type Attachment } from '../lib/api';
import { getSession, saveSession, newSession, newMessage, autoTitle } from '../lib/store';
import { useTheme } from '../context/ThemeContext';

interface OutletCtx { onMenuOpen: () => void }

export function ChatPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { onMenuOpen } = useOutletContext<OutletCtx>();
  const { theme, toggle } = useTheme();

  const [messages, setMessages] = useState<Message[]>([]);
  const [model, setModel] = useState(DEFAULT_MODELS[0].id);
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamingContent, setStreamingContent] = useState('');

  const abortRef    = useRef<AbortController | null>(null);
  const bottomRef   = useRef<HTMLDivElement>(null);
  const sessionId   = useRef<string>(id ?? '');
  // Keep a ref to latest messages so the send callback never goes stale
  const messagesRef = useRef<Message[]>([]);

  useEffect(() => { messagesRef.current = messages; }, [messages]);

  // ── Load session on route change ───────────────────────────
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
      messagesRef.current = [];
      sessionId.current = '';
    }
  }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  // ── Auto-scroll ────────────────────────────────────────────
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, streamingContent]);

  // ── Send ───────────────────────────────────────────────────
  // Uses messagesRef so it never captures stale state.
  const send = useCallback(async (content: string, attachments: Attachment[] = []) => {
    const currentMessages = messagesRef.current;

    // Create session if this is a new chat
    let sid = sessionId.current;
    if (!sid) {
      const session = newSession(model);
      session.title = autoTitle(content || (attachments[0]?.name ?? 'Attachment'));
      saveSession(session);
      sid = session.id;
      sessionId.current = sid;
      navigate(`/chat/${sid}`, { replace: true });
    }

    // Build user message — include attachment context in content for vision models
    let fullContent = content;
    if (attachments.length > 0 && !content) {
      fullContent = attachments.map(a => `[Attached: ${a.name}]`).join('\n');
    } else if (attachments.length > 0) {
      fullContent = content + '\n' + attachments.map(a => `[Attached: ${a.name}]`).join('\n');
    }

    const userMsg = newMessage('user', fullContent, attachments);
    const updatedMessages = [...currentMessages, userMsg];

    // Update state + ref together
    setMessages(updatedMessages);
    messagesRef.current = updatedMessages;

    // Persist
    const session = getSession(sid)!;
    session.messages = updatedMessages;
    if (session.title === 'New Chat') session.title = autoTitle(content || attachments[0]?.name || 'Chat');
    saveSession(session);

    // Stream
    setIsStreaming(true);
    setStreamingContent('');
    abortRef.current = new AbortController();

    let assistantContent = '';
    try {
      await streamChat(
        updatedMessages.map(m => ({ role: m.role, content: m.content })),
        model,
        (chunk) => {
          assistantContent += chunk;
          setStreamingContent(assistantContent);
        },
        abortRef.current.signal
      );
    } catch (err: any) {
      if (err.name !== 'AbortError') {
        assistantContent = `Sorry, something went wrong: ${err.message}`;
        setStreamingContent(assistantContent);
      }
    }

    // Commit assistant message
    const assistantMsg = newMessage('assistant', assistantContent || '…');
    const finalMessages = [...updatedMessages, assistantMsg];
    setMessages(finalMessages);
    messagesRef.current = finalMessages;
    setStreamingContent('');
    setIsStreaming(false);

    // Persist final
    const finalSession = getSession(sid)!;
    finalSession.messages = finalMessages;
    saveSession(finalSession);
  }, [model, navigate]); // model + navigate only — messages come from ref

  const stop = () => {
    abortRef.current?.abort();
    setIsStreaming(false);
  };

  const isEmpty = messages.length === 0 && !isStreaming;
  const sessionTitle = id ? (getSession(id)?.title ?? 'Chat') : 'New Chat';

  return (
    <div className="relative flex flex-col h-full" style={{ background: 'var(--surface-base)' }}>

      {/* ── Header ────────────────────────────────────────────── */}
      <header
        className="h-14 flex items-center gap-3 px-4 border-b shrink-0"
        style={{ borderColor: 'var(--surface-border)', background: 'var(--surface-raised)' }}
      >
        {/* Hamburger — mobile only */}
        <button
          onClick={onMenuOpen}
          className="md:hidden p-1.5 rounded-lg transition-colors"
          style={{ color: 'var(--content-muted)' }}
          aria-label="Open menu"
        >
          <Menu size={18} />
        </button>

        <h1
          className="flex-1 text-xs font-geist-upper tracking-wider truncate"
          style={{ color: 'var(--content-secondary)' }}
        >
          {sessionTitle}
        </h1>

        <button
          onClick={toggle}
          className="p-1.5 rounded-lg transition-colors"
          style={{ color: 'var(--content-muted)' }}
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </header>

      {/* ── Messages — full height, padded at bottom so last msg clears the floating input ── */}
      <div className="flex-1 overflow-y-auto pb-32">
        {isEmpty ? (
          <EmptyState onSuggestion={(prompt) => send(prompt)} />
        ) : (
          <div className="max-w-3xl mx-auto py-4 px-2 sm:px-0">
            {messages.map(msg => (
              <ChatMessage key={msg.id} message={msg} />
            ))}

            {/* Streaming assistant bubble */}
            {isStreaming && streamingContent && (
              <ChatMessage
                message={newMessage('assistant', streamingContent)}
                isStreaming
              />
            )}

            {/* Thinking dots — handled inside ChatMessage when content is empty */}
            {isStreaming && !streamingContent && (
              <ChatMessage
                message={newMessage('assistant', '')}
                isStreaming
              />
            )}

            <div ref={bottomRef} />
          </div>
        )}
      </div>

      {/* ── Floating input — flush to bottom, full width ──────── */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <div className="pointer-events-auto max-w-3xl mx-auto">
          <ChatInput
            onSend={send}
            onStop={stop}
            isStreaming={isStreaming}
            model={model}
            onModelChange={setModel}
          />
        </div>
      </div>
    </div>
  );
}

// ── Empty / welcome state ────────────────────────────────────────────────────
function EmptyState({ onSuggestion }: { onSuggestion: (p: string) => void }) {
  const SUGGESTIONS = [
    { icon: 'hugeicons:idea-01',      label: 'Explain quantum computing', prompt: 'Explain quantum computing in simple terms' },
    { icon: 'hugeicons:code',         label: 'Write a REST API',          prompt: 'Write a simple REST API in TypeScript using Hono' },
    { icon: 'hugeicons:book-open-01', label: 'Summarize a topic',         prompt: 'Summarize the history of the internet in 5 bullet points' },
    { icon: 'hugeicons:ai-brain-02',  label: 'Brainstorm ideas',          prompt: 'Give me 10 creative SaaS product ideas for developers' },
  ];

  return (
    <div className="flex flex-col items-center justify-center h-full px-4 text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="w-14 h-14 rounded-2xl border flex items-center justify-center mb-5"
        style={{ background: 'var(--surface-raised)', borderColor: 'var(--surface-border)' }}
      >
        <Icon icon="hugeicons:ai-brain-01" className="w-7 h-7" style={{ color: 'var(--brand)' }} />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.08, duration: 0.28 }}
        className="text-lg font-geist-upper tracking-wider mb-2"
        style={{ color: 'var(--content-primary)' }}
      >
        How can I help?
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.13, duration: 0.28 }}
        className="text-sm mb-8 max-w-xs leading-relaxed"
        style={{ color: 'var(--content-muted)' }}
      >
        Ask me anything — powered by Cloudflare Workers AI at the edge.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18, duration: 0.28 }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-lg w-full"
      >
        {SUGGESTIONS.map(({ icon, label, prompt }) => (
          <button
            key={label}
            onClick={() => onSuggestion(prompt)}
            className="flex items-center gap-3 px-4 py-3 rounded-xl border text-left transition-all"
            style={{ background: 'var(--surface-raised)', borderColor: 'var(--surface-border)' }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--brand)')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--surface-border)')}
          >
            <Icon icon={icon} className="w-4 h-4 shrink-0" style={{ color: 'var(--brand)' }} />
            <span className="text-xs" style={{ color: 'var(--content-secondary)' }}>{label}</span>
          </button>
        ))}
      </motion.div>
    </div>
  );
}

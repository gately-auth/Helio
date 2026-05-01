import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Copy, Check, FileText } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../lib/utils';
import type { Message, Attachment } from '../lib/api';

interface Props {
  message: Message;
  isStreaming?: boolean;
}

function stripAttachmentLines(content: string) {
  return content.replace(/\[Attached: .+?\]\n?/g, '').trim();
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function AttachmentPreview({ att, isUser }: { att: Attachment; isUser: boolean }) {
  if (att.type === 'image') {
    return (
      <div
        className="rounded-2xl overflow-hidden border max-w-[240px]"
        style={{ borderColor: isUser ? 'rgba(255,255,255,0.2)' : 'var(--surface-border)' }}
      >
        <img src={att.dataUrl} alt={att.name} className="w-full h-auto object-cover max-h-48" />
      </div>
    );
  }
  return (
    <div
      className="flex items-center gap-2 px-3 py-2 rounded-2xl border max-w-[200px]"
      style={{
        background: isUser ? 'rgba(255,255,255,0.12)' : 'var(--surface-overlay)',
        borderColor: isUser ? 'rgba(255,255,255,0.2)' : 'var(--surface-border)',
      }}
    >
      <FileText size={13} className="shrink-0 opacity-70" />
      <div className="min-w-0">
        <p className="text-xs font-medium truncate">{att.name}</p>
        <p className="text-[10px] opacity-60">{formatBytes(att.size)}</p>
      </div>
    </div>
  );
}

export function ChatMessage({ message, isStreaming }: Props) {
  const isUser = message.role === 'user';
  const hasAttachments = (message.attachments?.length ?? 0) > 0;
  const displayContent = isUser ? stripAttachmentLines(message.content) : message.content;

  // ── User message ─────────────────────────────────────────
  if (isUser) {
    return (
      <div className="flex justify-end px-4 py-2">
        <div
          className="max-w-[78%] sm:max-w-[68%] rounded-3xl text-sm leading-relaxed overflow-hidden"
          style={{
            background: 'var(--surface-overlay)',
            color: 'var(--content-primary)',
          }}
        >
          {/* Attachments */}
          {hasAttachments && (
            <div className={cn('flex flex-wrap gap-2 p-3', displayContent && 'pb-1')}>
              {message.attachments!.map(att => (
                <AttachmentPreview key={att.id} att={att} isUser />
              ))}
            </div>
          )}
          {/* Text */}
          {displayContent && (
            <p className="whitespace-pre-wrap break-words px-4 py-3 text-sm">
              {displayContent}
            </p>
          )}
        </div>
      </div>
    );
  }

  // ── AI message — no bubble, just rich text ────────────────
  return (
    <div className="px-4 py-2">
      {/* Attachments (rare for AI, but handle gracefully) */}
      {hasAttachments && (
        <div className="flex flex-wrap gap-2 mb-2">
          {message.attachments!.map(att => (
            <AttachmentPreview key={att.id} att={att} isUser={false} />
          ))}
        </div>
      )}

      {/* Rich text — no wrapper bubble */}
      {displayContent ? (
        <div
          className="text-sm leading-relaxed max-w-[88%]"
          style={{ color: 'var(--content-primary)' }}
        >
          <ReactMarkdown
            className="prose prose-sm max-w-none break-words
              prose-p:my-1.5 prose-pre:my-2 prose-headings:my-3
              prose-headings:font-geist-upper
              dark:prose-invert"
            components={{
              code({ node, className, children, ...props }: any) {
                const match = /language-(\w+)/.exec(className || '');
                const isBlock = !props.inline;
                return isBlock && match ? (
                  <CodeBlock language={match[1]} code={String(children).replace(/\n$/, '')} />
                ) : (
                  <code
                    className="px-1.5 py-0.5 rounded-md text-xs font-mono"
                    style={{ background: 'var(--surface-overlay)', color: 'var(--content-primary)' }}
                    {...props}
                  >
                    {children}
                  </code>
                );
              },
            }}
          >
            {displayContent}
          </ReactMarkdown>

          {/* Streaming cursor */}
          {isStreaming && (
            <span
              className="inline-block w-1.5 h-4 ml-0.5 animate-pulse rounded-sm"
              style={{ background: 'var(--content-muted)' }}
            />
          )}
        </div>
      ) : isStreaming ? (
        /* Thinking dots — no bubble, just dots */
        <span className="flex gap-1 py-1">
          {[0, 1, 2].map(i => (
            <span
              key={i}
              className="w-1.5 h-1.5 rounded-full animate-bounce"
              style={{ background: 'var(--content-muted)', animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </span>
      ) : null}
    </div>
  );
}

// ── Code block ───────────────────────────────────────────────────────────────
function CodeBlock({ language, code }: { language: string; code: string }) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="relative rounded-2xl overflow-hidden my-2 border"
      style={{ borderColor: 'var(--surface-border)' }}
    >
      <div
        className="flex items-center justify-between px-3 py-1.5 border-b"
        style={{ background: 'var(--surface-overlay)', borderColor: 'var(--surface-border)' }}
      >
        <span className="text-[10px] font-mono" style={{ color: 'var(--content-muted)' }}>
          {language}
        </span>
        <button
          onClick={copy}
          className="flex items-center gap-1 text-[10px] transition-colors"
          style={{ color: 'var(--content-muted)' }}
          onMouseEnter={e => (e.currentTarget.style.color = 'var(--content-primary)')}
          onMouseLeave={e => (e.currentTarget.style.color = 'var(--content-muted)')}
        >
          {copied ? <Check size={10} /> : <Copy size={10} />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <SyntaxHighlighter
        language={language}
        style={oneDark}
        customStyle={{ margin: 0, borderRadius: 0, fontSize: '0.75rem', background: '#0a0a0a' }}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
}

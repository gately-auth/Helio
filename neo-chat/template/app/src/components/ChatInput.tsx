import { useState, useRef, useEffect } from 'react';
import { Send, Square, Paperclip } from 'lucide-react';
import { cn } from '../lib/utils';

interface Props {
  onSend: (message: string) => void;
  onStop: () => void;
  isStreaming: boolean;
  disabled?: boolean;
}

export function ChatInput({ onSend, onStop, isStreaming, disabled }: Props) {
  const [value, setValue] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 200) + 'px';
  }, [value]);

  const handleSend = () => {
    const trimmed = value.trim();
    if (!trimmed || isStreaming) return;
    onSend(trimmed);
    setValue('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="px-4 pb-4 pt-2">
      <div className={cn(
        'flex items-end gap-2 rounded-2xl border bg-zinc-900 px-4 py-3 transition-colors',
        disabled ? 'border-zinc-800 opacity-60' : 'border-zinc-700 focus-within:border-brand-500/60'
      )}>
        <textarea
          ref={textareaRef}
          value={value}
          onChange={e => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Message HelioChat… (Shift+Enter for new line)"
          disabled={disabled}
          rows={1}
          className="flex-1 bg-transparent text-sm text-zinc-100 placeholder-zinc-500 resize-none outline-none leading-relaxed max-h-48"
        />
        <div className="flex items-center gap-1 shrink-0 pb-0.5">
          {isStreaming ? (
            <button
              onClick={onStop}
              className="w-8 h-8 rounded-lg bg-zinc-700 hover:bg-zinc-600 flex items-center justify-center transition-colors"
              title="Stop generating"
            >
              <Square size={14} className="text-zinc-300" />
            </button>
          ) : (
            <button
              onClick={handleSend}
              disabled={!value.trim() || disabled}
              className={cn(
                'w-8 h-8 rounded-lg flex items-center justify-center transition-colors',
                value.trim() && !disabled
                  ? 'bg-brand-500 hover:bg-brand-600 text-white'
                  : 'bg-zinc-800 text-zinc-600 cursor-not-allowed'
              )}
              title="Send (Enter)"
            >
              <Send size={14} />
            </button>
          )}
        </div>
      </div>
      <p className="text-center text-xs text-zinc-600 mt-2">
        Powered by Cloudflare Workers AI · Responses may be inaccurate
      </p>
    </div>
  );
}

import { useState, useRef, useEffect, useCallback } from 'react';
import { Send, Square, ChevronDown, Check, X, FileText, Image } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { DEFAULT_MODELS, type Attachment } from '../lib/api';
import { cn } from '../lib/utils';

interface Props {
  onSend: (message: string, attachments: Attachment[]) => void;
  onStop: () => void;
  isStreaming: boolean;
  disabled?: boolean;
  model: string;
  onModelChange: (model: string) => void;
}

// ── Helpers ──────────────────────────────────────────────────────────────────

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// ── Inline model picker ──────────────────────────────────────────────────────
function InlineModelPicker({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [open, setOpen] = useState(false);
  const current = DEFAULT_MODELS.find(m => m.id === value) ?? DEFAULT_MODELS[0];

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        className="flex items-center gap-1.5 px-2 py-1 rounded-lg text-xs transition-colors select-none"
        title="Switch model"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-green-400 shrink-0" />
        <span
          className="max-w-[110px] truncate font-medium"
          style={{ color: 'var(--content-secondary)' }}
        >
          {current.name}
        </span>
        <ChevronDown
          size={11}
          className={cn('transition-transform duration-150 shrink-0', open && 'rotate-180')}
          style={{ color: 'var(--content-muted)' }}
        />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: 6, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.97 }}
              transition={{ duration: 0.14, ease: 'easeOut' }}
              className="absolute bottom-full mb-2 left-0 z-20 w-64 rounded-2xl border shadow-2xl overflow-hidden"
              style={{ background: 'var(--surface-raised)', borderColor: 'var(--surface-border)' }}
            >
              <div className="px-3 py-2 border-b" style={{ borderColor: 'var(--surface-border)' }}>
                <p className="text-[10px] font-geist-upper tracking-widest" style={{ color: 'var(--content-muted)' }}>
                  Select Model
                </p>
              </div>
              <div className="py-1">
                {DEFAULT_MODELS.map(m => {
                  const isActive = m.id === value;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => { onChange(m.id); setOpen(false); }}
                      className="w-full flex items-center gap-3 px-3 py-2.5 text-left transition-colors"
                      style={{
                        background: isActive ? 'rgba(108,99,255,0.08)' : undefined,
                        color: isActive ? 'rgb(139 131 255)' : 'var(--content-secondary)',
                      }}
                      onMouseEnter={e => { if (!isActive) (e.currentTarget as HTMLElement).style.background = 'var(--surface-overlay)'; }}
                      onMouseLeave={e => { if (!isActive) (e.currentTarget as HTMLElement).style.background = ''; }}
                    >
                      <span className="w-4 h-4 flex items-center justify-center shrink-0">
                        {isActive
                          ? <Check size={12} className="text-brand-400" />
                          : <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                        }
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-medium truncate">{m.name}</p>
                        <p className="text-[10px] font-mono truncate mt-0.5" style={{ color: 'var(--content-muted)' }}>
                          {m.id.split('/').pop()}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Attachment thumbnail ─────────────────────────────────────────────────────
function AttachmentChip({ att, onRemove }: { att: Attachment; onRemove: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.85 }}
      transition={{ duration: 0.15 }}
      className="relative group flex-shrink-0"
    >
      {att.type === 'image' ? (
        <div className="w-14 h-14 rounded-xl overflow-hidden border" style={{ borderColor: 'var(--surface-border)' }}>
          <img src={att.dataUrl} alt={att.name} className="w-full h-full object-cover" />
        </div>
      ) : (
        <div
          className="flex items-center gap-2 px-3 py-2 rounded-xl border max-w-[160px]"
          style={{ background: 'var(--surface-overlay)', borderColor: 'var(--surface-border)' }}
        >
          <FileText size={14} className="shrink-0 text-brand-400" />
          <div className="min-w-0">
            <p className="text-xs font-medium truncate" style={{ color: 'var(--content-primary)' }}>{att.name}</p>
            <p className="text-[10px]" style={{ color: 'var(--content-muted)' }}>{formatBytes(att.size)}</p>
          </div>
        </div>
      )}
      {/* Remove button */}
      <button
        type="button"
        onClick={onRemove}
        className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-red-500 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
        aria-label="Remove attachment"
      >
        <X size={9} />
      </button>
    </motion.div>
  );
}

// ── Main ChatInput ───────────────────────────────────────────────────────────
export function ChatInput({ onSend, onStop, isStreaming, disabled, model, onModelChange }: Props) {
  const [value, setValue] = useState('');
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [dragOver, setDragOver] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const MAX_CHARS = 4000;

  // Auto-resize textarea
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 200) + 'px';
  }, [value]);

  // ── File handling ──────────────────────────────────────────
  const addFiles = useCallback(async (files: FileList | File[]) => {
    const arr = Array.from(files).slice(0, 5); // max 5 attachments
    const newAtts: Attachment[] = await Promise.all(
      arr.map(async (file) => {
        const dataUrl = await readFileAsDataUrl(file);
        const isImage = file.type.startsWith('image/');
        return {
          id: crypto.randomUUID(),
          name: file.name,
          type: isImage ? 'image' : 'file',
          mimeType: file.type,
          dataUrl,
          size: file.size,
        } satisfies Attachment;
      })
    );
    setAttachments(prev => [...prev, ...newAtts].slice(0, 5));
  }, []);

  const removeAttachment = (id: string) =>
    setAttachments(prev => prev.filter(a => a.id !== id));

  // ── Send ───────────────────────────────────────────────────
  const handleSend = useCallback(() => {
    const trimmed = value.trim();
    // Allow send if there's text OR attachments
    if ((!trimmed && attachments.length === 0) || disabled) return;
    if (isStreaming) {
      onStop();
      return;
    }
    onSend(trimmed, attachments);
    setValue('');
    setAttachments([]);
    if (textareaRef.current) textareaRef.current.style.height = 'auto';
    // Re-focus after send
    setTimeout(() => textareaRef.current?.focus(), 0);
  }, [value, attachments, disabled, isStreaming, onSend, onStop]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // ── Drag & drop ────────────────────────────────────────────
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files.length) addFiles(e.dataTransfer.files);
  };

  const canSend = (value.trim().length > 0 || attachments.length > 0) && !disabled;
  const charsLeft = MAX_CHARS - value.length;
  const nearLimit = charsLeft < 200;

  return (
    <div className="pt-1">
      {/* ── Outer container — top rounded only, flush to bottom edges ── */}
      <div
        className={cn(
          'flex flex-col border-t border-l border-r transition-all duration-150 backdrop-blur-xl',
          'rounded-tl-3xl rounded-tr-3xl rounded-bl-none rounded-br-none',
          disabled && 'opacity-60',
          dragOver && 'border-brand-500/60'
        )}
        style={{
          background: 'color-mix(in srgb, var(--surface-raised) 80%, transparent)',
          borderColor: dragOver ? undefined : 'var(--surface-border)',
          borderBottomWidth: 0,
        }}
        onDragOver={e => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
      >
        {/* ── Attachment previews ──────────────────────────── */}
        <AnimatePresence>
          {attachments.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="flex flex-wrap gap-2 px-4 pt-3 pb-1"
            >
              {attachments.map(att => (
                <AttachmentChip key={att.id} att={att} onRemove={() => removeAttachment(att.id)} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Textarea — taller default ─────────────────────── */}
        <textarea
          ref={textareaRef}
          value={value}
          onChange={e => setValue(e.target.value.slice(0, MAX_CHARS))}
          onKeyDown={handleKeyDown}
          placeholder={attachments.length > 0 ? 'Add a message… (optional)' : 'Message NeoChat…  (Shift+Enter for new line)'}
          disabled={disabled}
          rows={3}
          className="w-full bg-transparent text-sm resize-none outline-none leading-relaxed px-4 pt-4 pb-2 max-h-52"
          style={{ color: 'var(--content-primary)', minHeight: '80px' }}
        />

        {/* ── Footer bar — safe area bottom padding ─────────── */}
        <div className="flex items-center justify-between px-3 pb-safe pt-1 gap-2 pb-3 border-t" style={{ borderColor: 'var(--surface-border)' }}>

          {/* Left — attach button + model picker */}
          <div className="flex items-center gap-1">
            {/* Hidden file input */}
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*,.pdf,.txt,.md,.csv,.json,.ts,.tsx,.js,.jsx,.py,.rs,.go"
              className="hidden"
              onChange={e => { if (e.target.files) addFiles(e.target.files); e.target.value = ''; }}
            />
            {/* Attach button */}
            <motion.button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.93 }}
              className="w-7 h-7 rounded-lg flex items-center justify-center transition-colors"
              style={{ color: 'var(--content-muted)' }}
              title="Attach image or file"
              aria-label="Attach file"
            >
              {/* Paperclip-style icon using lucide Image for images, or a generic attach */}
              <Image size={14} />
            </motion.button>

            <InlineModelPicker value={model} onChange={onModelChange} />
          </div>

          {/* Right — char count + send/stop */}
          <div className="flex items-center gap-2 shrink-0">
            <AnimatePresence>
              {nearLimit && (
                <motion.span
                  initial={{ opacity: 0, x: 6 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 6 }}
                  className="text-[10px] tabular-nums"
                  style={{ color: charsLeft < 50 ? '#f87171' : 'var(--content-muted)' }}
                >
                  {charsLeft}
                </motion.span>
              )}
            </AnimatePresence>

            {/* Stop button */}
            {isStreaming ? (
              <motion.button
                type="button"
                onClick={onStop}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.94 }}
                className="flex items-center gap-1.5 h-8 px-3 rounded-2xl text-xs font-medium transition-colors"
                style={{ background: 'var(--surface-overlay)', color: 'var(--content-secondary)' }}
                title="Stop generating"
              >
                <Square size={12} />
                <span>Stop</span>
              </motion.button>
            ) : (
              <motion.button
                type="button"
                onClick={handleSend}
                disabled={!canSend}
                whileHover={canSend ? { scale: 1.03 } : {}}
                whileTap={canSend ? { scale: 0.97 } : {}}
                className="flex items-center gap-1.5 h-8 px-3 rounded-2xl text-xs font-medium transition-all"
                style={canSend
                  ? {
                      background: 'var(--brand)',
                      color: 'var(--brand-fg)',
                      cursor: 'pointer',
                      boxShadow: '0 4px 0 0 var(--brand-shadow)',
                    }
                  : {
                      background: 'var(--surface-overlay)',
                      color: 'var(--content-muted)',
                      cursor: 'not-allowed',
                    }
                }
                title="Send (Enter)"
              >
                <Send size={12} />
                <span>Send</span>
              </motion.button>
            )}
          </div>
        </div>
      </div>

      {/* Drag hint — shown inside the border area */}
      <AnimatePresence>
        {dragOver && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center text-xs py-1"
            style={{ color: 'var(--content-muted)' }}
          >
            Drop to attach
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

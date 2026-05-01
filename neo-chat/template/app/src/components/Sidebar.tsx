import { useNavigate, useParams, NavLink } from 'react-router-dom';
import { Trash2, Settings } from 'lucide-react';
import { Icon } from '@iconify/react';
import { getSessions, deleteSession, newSession, saveSession } from '../lib/store';
import { DEFAULT_MODELS } from '../lib/api';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { ChatSession } from '../lib/api';
import { cn } from '../lib/utils';

const HEADER_H = 'h-14';

interface Props { onClose: () => void }

export function Sidebar({ onClose }: Props) {
  const navigate = useNavigate();
  const { id } = useParams();
  const [sessions, setSessions] = useState<ChatSession[]>([]);

  useEffect(() => { setSessions(getSessions()); }, [id]);

  const handleNew = () => {
    const session = newSession(DEFAULT_MODELS[0].id);
    saveSession(session);
    setSessions(getSessions());
    navigate(`/chat/${session.id}`);
    onClose();
  };

  const handleDelete = (e: React.MouseEvent, sessionId: string) => {
    e.preventDefault();
    e.stopPropagation();
    deleteSession(sessionId);
    setSessions(getSessions());
    if (id === sessionId) navigate('/chat');
  };

  return (
    <aside
      className="w-64 flex flex-col shrink-0 border-r"
      style={{ background: 'var(--surface-raised)', borderColor: 'var(--surface-border)', height: '100dvh' }}
    >
      {/* ── Header ─────────────────────────────────────────── */}
      <div
        className={cn('flex items-center justify-between px-4 border-b shrink-0', HEADER_H)}
        style={{ borderColor: 'var(--surface-border)' }}
      >
        {/* Logo + wordmark */}
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: 'var(--brand)' }}
          >
            <Icon icon="hugeicons:ai-brain-01" className="w-4 h-4" style={{ color: 'var(--brand-fg)' }} />
          </div>
          <p className="text-xs font-semibold leading-none font-geist-upper tracking-widest truncate"
            style={{ color: 'var(--content-primary)' }}>
            NeoChat
          </p>
        </div>

        {/* New chat icon button */}
        <motion.button
          onClick={handleNew}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.93 }}
          className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors"
          style={{ background: 'var(--surface-overlay)', color: 'var(--content-secondary)' }}
          title="New chat"
          aria-label="New chat"
        >
          <Icon icon="hugeicons:pencil-edit-02" className="w-4 h-4" />
        </motion.button>
      </div>

      {/* ── Sessions list ──────────────────────────────────── */}
      <div className="flex-1 overflow-y-auto px-2 py-2 space-y-0.5">
        {sessions.length > 0 && (
          <p className="px-3 pt-1 pb-2 text-[10px] font-geist-upper tracking-widest"
            style={{ color: 'var(--content-muted)' }}>
            Recents
          </p>
        )}

        <AnimatePresence initial={false}>
          {sessions.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center gap-3 mt-10 px-4 text-center"
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: 'var(--surface-overlay)' }}>
                <Icon icon="hugeicons:bubble-chat-add" className="w-5 h-5" style={{ color: 'var(--content-muted)' }} />
              </div>
              <p className="text-xs" style={{ color: 'var(--content-muted)' }}>No chats yet.</p>
              <button
                onClick={handleNew}
                className="text-xs font-medium transition-colors"
                style={{ color: 'var(--brand)' }}
              >
                Start one →
              </button>
            </motion.div>
          ) : (
            sessions.map((session, i) => (
              <motion.div
                key={session.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ delay: i * 0.03, duration: 0.15 }}
              >
                <NavLink
                  to={`/chat/${session.id}`}
                  onClick={onClose}
                  className={({ isActive }) =>
                    cn('group flex items-center gap-2 px-3 py-2 rounded-xl text-sm transition-colors cursor-pointer',
                      isActive ? 'bg-surface-overlay' : '')
                  }
                  style={({ isActive }) => ({
                    color: isActive ? 'var(--content-primary)' : 'var(--content-secondary)',
                    background: isActive ? 'var(--surface-overlay)' : undefined,
                  })}
                >
                  <Icon icon="hugeicons:bubble-chat" className="w-3.5 h-3.5 shrink-0 opacity-60" />
                  <span className="flex-1 truncate text-xs">{session.title}</span>
                  <button
                    onClick={(e) => handleDelete(e, session.id)}
                    className="opacity-0 group-hover:opacity-100 p-0.5 rounded transition-all hover:text-red-400"
                    aria-label="Delete chat"
                  >
                    <Trash2 size={11} />
                  </button>
                </NavLink>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>

      {/* ── Footer ─────────────────────────────────────────── */}
      <div className="px-2 py-2 border-t shrink-0 space-y-0.5"
        style={{ borderColor: 'var(--surface-border)' }}>

        {/* New Chat — primary button */}
        <button
          onClick={handleNew}
          className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-2xl font-medium transition-all"
          style={{
            background: 'var(--brand)',
            color: 'var(--brand-fg)',
            boxShadow: '0 4px 0 0 var(--brand-shadow)',
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLElement).style.background = 'var(--brand-hover)';
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLElement).style.background = 'var(--brand)';
          }}
        >
          <Icon icon="hugeicons:add-circle" className="w-4 h-4 shrink-0" />
          <span className="font-geist-upper text-[11px] tracking-wider">New Chat</span>
        </button>

        {/* Settings */}
        <NavLink
          to="/settings"
          onClick={onClose}
          className={({ isActive }) =>
            cn('flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm transition-colors',
              isActive ? 'bg-surface-overlay' : '')
          }
          style={({ isActive }) => ({
            color: isActive ? 'var(--content-primary)' : 'var(--content-secondary)',
            background: isActive ? 'var(--surface-overlay)' : undefined,
          })}
        >
          <Settings size={14} className="shrink-0" />
          <span className="font-geist-upper text-[11px] tracking-wider">Settings</span>
        </NavLink>
      </div>
    </aside>
  );
}

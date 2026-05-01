import { useNavigate, useParams, NavLink } from 'react-router-dom';
import { Plus, Trash2, MessageSquare, Settings, Sparkles } from 'lucide-react';
import { getSessions, deleteSession, newSession, saveSession } from '../lib/store';
import { DEFAULT_MODELS } from '../lib/api';
import { useState, useEffect } from 'react';
import type { ChatSession } from '../lib/api';
import { cn } from '../lib/utils';

export function Sidebar() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [sessions, setSessions] = useState<ChatSession[]>([]);

  useEffect(() => {
    setSessions(getSessions());
  }, [id]); // refresh when route changes

  const handleNew = () => {
    const session = newSession(DEFAULT_MODELS[0].id);
    saveSession(session);
    setSessions(getSessions());
    navigate(`/chat/${session.id}`);
  };

  const handleDelete = (e: React.MouseEvent, sessionId: string) => {
    e.preventDefault();
    e.stopPropagation();
    deleteSession(sessionId);
    setSessions(getSessions());
    if (id === sessionId) navigate('/chat');
  };

  return (
    <aside className="w-64 flex flex-col bg-zinc-900 border-r border-zinc-800 shrink-0">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-4 py-4 border-b border-zinc-800">
        <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center shrink-0">
          <Sparkles size={16} className="text-white" />
        </div>
        <div>
          <p className="text-sm font-semibold text-white leading-none">HelioChat</p>
          <p className="text-xs text-zinc-500 mt-0.5">Powered by Workers AI</p>
        </div>
      </div>

      {/* New Chat */}
      <div className="p-3">
        <button
          onClick={handleNew}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg bg-brand-500 hover:bg-brand-600 text-white text-sm font-medium transition-colors"
        >
          <Plus size={16} />
          New Chat
        </button>
      </div>

      {/* Sessions */}
      <div className="flex-1 overflow-y-auto px-2 pb-2 space-y-0.5">
        {sessions.length === 0 ? (
          <p className="text-xs text-zinc-600 text-center mt-8 px-4">
            No chats yet. Start a new one!
          </p>
        ) : (
          sessions.map(session => (
            <NavLink
              key={session.id}
              to={`/chat/${session.id}`}
              className={({ isActive }) =>
                cn(
                  'group flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer',
                  isActive
                    ? 'bg-zinc-800 text-white'
                    : 'text-zinc-400 hover:bg-zinc-800/60 hover:text-zinc-200'
                )
              }
            >
              <MessageSquare size={14} className="shrink-0 opacity-60" />
              <span className="flex-1 truncate">{session.title}</span>
              <button
                onClick={(e) => handleDelete(e, session.id)}
                className="opacity-0 group-hover:opacity-100 p-0.5 rounded hover:text-red-400 transition-all"
              >
                <Trash2 size={13} />
              </button>
            </NavLink>
          ))
        )}
      </div>

      {/* Settings */}
      <div className="p-3 border-t border-zinc-800">
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            cn(
              'flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors',
              isActive
                ? 'bg-zinc-800 text-white'
                : 'text-zinc-400 hover:bg-zinc-800/60 hover:text-zinc-200'
            )
          }
        >
          <Settings size={15} />
          Settings
        </NavLink>
      </div>
    </aside>
  );
}

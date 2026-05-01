import { useState } from 'react';
import { Save, Trash2, ExternalLink, Menu, Sun, Moon } from 'lucide-react';
import { DEFAULT_MODELS } from '../lib/api';
import { getSessions, deleteSession } from '../lib/store';
import { useOutletContext } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

interface OutletCtx { onMenuOpen: () => void }

export function SettingsPage() {
  const { onMenuOpen } = useOutletContext<OutletCtx>();
  const { theme, toggle } = useTheme();

  const [apiUrl, setApiUrl] = useState(
    () => localStorage.getItem('heliochat_api_url') ?? (import.meta.env.VITE_API_URL as string) ?? '/api'
  );
  const [systemPrompt, setSystemPrompt] = useState(
    () => localStorage.getItem('heliochat_system_prompt') ?? ''
  );
  const [saved, setSaved] = useState(false);

  const save = () => {
    localStorage.setItem('heliochat_api_url', apiUrl);
    localStorage.setItem('heliochat_system_prompt', systemPrompt);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const clearHistory = () => {
    if (!confirm('Delete all chat history? This cannot be undone.')) return;
    getSessions().forEach(s => deleteSession(s.id));
    window.location.reload();
  };

  return (
    <div className="flex flex-col h-full" style={{ background: 'var(--surface-base)' }}>

      {/* ── Header — h-14 matches sidebar ─────────────────── */}
      <header
        className="h-14 flex items-center gap-3 px-4 border-b shrink-0"
        style={{ borderColor: 'var(--surface-border)', background: 'var(--surface-raised)' }}
      >
        <button
          onClick={onMenuOpen}
          className="md:hidden p-1.5 rounded-lg transition-colors"
          style={{ color: 'var(--content-muted)' }}
          aria-label="Open menu"
        >
          <Menu size={18} />
        </button>
        <h1 className="flex-1 font-geist-upper text-xs tracking-widest"
          style={{ color: 'var(--content-secondary)' }}>
          Settings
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

      {/* ── Content ───────────────────────────────────────── */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">

          {/* Appearance */}
          <Section title="Appearance">
            <div className="flex items-center justify-between p-4 rounded-xl border"
              style={{ background: 'var(--surface-raised)', borderColor: 'var(--surface-border)' }}>
              <div>
                <p className="text-xs font-medium" style={{ color: 'var(--content-primary)' }}>Theme</p>
                <p className="text-[11px] mt-0.5" style={{ color: 'var(--content-muted)' }}>
                  {theme === 'dark' ? 'Pure black' : 'Pure white'}
                </p>
              </div>
              <button
                onClick={toggle}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs transition-colors"
                style={{
                  background: 'var(--surface-overlay)',
                  borderColor: 'var(--surface-border)',
                  color: 'var(--content-secondary)',
                }}
              >
                {theme === 'dark' ? <Sun size={13} /> : <Moon size={13} />}
                {theme === 'dark' ? 'Light' : 'Dark'}
              </button>
            </div>
          </Section>

          {/* API */}
          <Section title="API Configuration">
            <Field label="Worker API URL" description="URL of your Cloudflare Worker backend">
              <input
                type="text"
                value={apiUrl}
                onChange={e => setApiUrl(e.target.value)}
                className="w-full rounded-xl px-3 py-2.5 text-xs border outline-none transition-colors"
                style={{
                  background: 'var(--surface-raised)',
                  borderColor: 'var(--surface-border)',
                  color: 'var(--content-primary)',
                }}
                placeholder="http://localhost:8787"
              />
            </Field>
          </Section>

          {/* System Prompt */}
          <Section title="AI Behaviour">
            <Field label="System Prompt" description="Custom instructions sent to the AI before every conversation">
              <textarea
                value={systemPrompt}
                onChange={e => setSystemPrompt(e.target.value)}
                rows={4}
                className="w-full rounded-xl px-3 py-2.5 text-xs border outline-none transition-colors resize-none"
                style={{
                  background: 'var(--surface-raised)',
                  borderColor: 'var(--surface-border)',
                  color: 'var(--content-primary)',
                }}
                placeholder="You are a helpful assistant..."
              />
            </Field>
          </Section>

          {/* Models */}
          <Section title="Available Models">
            <div className="space-y-2">
              {DEFAULT_MODELS.map(model => (
                <div key={model.id}
                  className="flex items-center justify-between px-3 py-2.5 rounded-xl border"
                  style={{ background: 'var(--surface-raised)', borderColor: 'var(--surface-border)' }}>
                  <div>
                    <p className="text-xs font-medium" style={{ color: 'var(--content-primary)' }}>
                      {model.name}
                    </p>
                    <p className="text-[10px] font-mono mt-0.5" style={{ color: 'var(--content-muted)' }}>
                      {model.id}
                    </p>
                  </div>
                  <span className="flex items-center gap-1.5 text-[11px] text-green-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                    Available
                  </span>
                </div>
              ))}
            </div>
            <a
              href="https://developers.cloudflare.com/workers-ai/models/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[11px] mt-3 transition-colors"
              style={{ color: 'var(--content-secondary)' }}
            >
              Browse all Workers AI models
              <ExternalLink size={11} />
            </a>
          </Section>

          {/* Danger Zone */}
          <Section title="Data">
            <div className="flex items-center justify-between p-4 rounded-xl border border-red-900/40"
              style={{ background: 'rgba(127,29,29,0.08)' }}>
              <div>
                <p className="text-xs font-medium" style={{ color: 'var(--content-primary)' }}>
                  Clear chat history
                </p>
                <p className="text-[11px] mt-0.5" style={{ color: 'var(--content-muted)' }}>
                  Permanently delete all conversations
                </p>
              </div>
              <button
                onClick={clearHistory}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-colors"
                style={{ background: 'rgba(239,68,68,0.12)', color: '#f87171' }}
              >
                <Trash2 size={12} />
                Clear All
              </button>
            </div>
          </Section>

          {/* Save */}
          <button
            onClick={save}
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-medium transition-all"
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
            <Save size={13} />
            {saved ? 'Saved!' : 'Save Settings'}
          </button>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-8">
      <h2 className="font-geist-upper text-[10px] tracking-widest mb-3"
        style={{ color: 'var(--content-muted)' }}>
        {title}
      </h2>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

function Field({ label, description, children }: { label: string; description?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-medium mb-1" style={{ color: 'var(--content-secondary)' }}>
        {label}
      </label>
      {description && (
        <p className="text-[11px] mb-2" style={{ color: 'var(--content-muted)' }}>{description}</p>
      )}
      {children}
    </div>
  );
}

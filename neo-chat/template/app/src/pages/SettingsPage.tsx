import { useState } from 'react';
import { Save, Trash2, ExternalLink } from 'lucide-react';
import { DEFAULT_MODELS } from '../lib/api';
import { getSessions, deleteSession } from '../lib/store';

export function SettingsPage() {
  const [apiUrl, setApiUrl] = useState(
    () => localStorage.getItem('heliochat_api_url') ?? import.meta.env.VITE_API_URL ?? '/api'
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
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-2xl mx-auto px-6 py-8">
        <h1 className="text-xl font-semibold text-white mb-6">Settings</h1>

        {/* API */}
        <Section title="API Configuration">
          <Field label="Worker API URL" description="URL of your Cloudflare Worker backend">
            <input
              type="text"
              value={apiUrl}
              onChange={e => setApiUrl(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:border-brand-500 transition-colors"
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
              className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:border-brand-500 transition-colors resize-none"
              placeholder="You are a helpful assistant..."
            />
          </Field>
        </Section>

        {/* Models */}
        <Section title="Available Models">
          <div className="space-y-2">
            {DEFAULT_MODELS.map(model => (
              <div key={model.id} className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-zinc-900 border border-zinc-800">
                <div>
                  <p className="text-sm font-medium text-zinc-200">{model.name}</p>
                  <p className="text-xs text-zinc-500 font-mono mt-0.5">{model.id}</p>
                </div>
                <span className="flex items-center gap-1.5 text-xs text-green-400">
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
            className="inline-flex items-center gap-1.5 text-xs text-brand-400 hover:text-brand-300 mt-3 transition-colors"
          >
            Browse all Workers AI models
            <ExternalLink size={11} />
          </a>
        </Section>

        {/* Danger Zone */}
        <Section title="Data">
          <div className="flex items-center justify-between p-4 rounded-lg border border-red-900/40 bg-red-950/20">
            <div>
              <p className="text-sm font-medium text-zinc-200">Clear chat history</p>
              <p className="text-xs text-zinc-500 mt-0.5">Permanently delete all conversations</p>
            </div>
            <button
              onClick={clearHistory}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-900/40 hover:bg-red-900/60 text-red-400 text-xs font-medium transition-colors"
            >
              <Trash2 size={13} />
              Clear All
            </button>
          </div>
        </Section>

        {/* Save */}
        <button
          onClick={save}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-500 hover:bg-brand-600 text-white text-sm font-medium transition-colors"
        >
          <Save size={15} />
          {saved ? 'Saved!' : 'Save Settings'}
        </button>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-8">
      <h2 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3">{title}</h2>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

function Field({ label, description, children }: { label: string; description?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-medium text-zinc-300 mb-1">{label}</label>
      {description && <p className="text-xs text-zinc-500 mb-2">{description}</p>}
      {children}
    </div>
  );
}

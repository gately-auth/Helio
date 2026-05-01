import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Icon } from '@iconify/react';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon } from 'lucide-react';

const FEATURES = [
  {
    icon: 'hugeicons:ai-brain-01',
    title: 'Edge AI',
    desc: 'Powered by Cloudflare Workers AI — runs at the edge, close to you.',
  },
  {
    icon: 'hugeicons:bubble-chat',
    title: 'Multi-model',
    desc: 'Switch between Llama, Mistral, and more with one tap.',
  },
  {
    icon: 'hugeicons:shield-01',
    title: 'Private',
    desc: 'Chats stay on your device. Nothing is stored on our servers.',
  },
];

// Stagger children
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

export function IntroPage() {
  const navigate = useNavigate();
  const { theme, toggle } = useTheme();

  const handleStart = () => {
    localStorage.setItem('neo-chat-intro-seen', '1');
    navigate('/chat', { replace: true });
  };

  return (
    <div
      className="relative flex flex-col items-center justify-between min-h-screen px-6 py-12 overflow-hidden"
      style={{ background: 'var(--surface-base)' }}
    >
      {/* Theme toggle — top right */}
      <div className="absolute top-4 right-4">
        <button
          onClick={toggle}
          className="p-2 rounded-xl transition-colors"
          style={{ background: 'var(--surface-raised)', color: 'var(--content-muted)' }}
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>

      {/* ── Hero ──────────────────────────────────────────── */}
      <motion.div
        className="flex flex-col items-center text-center mt-8"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Animated logo */}
        <motion.div
          variants={item}
          className="relative mb-6"
        >
          <motion.div
            animate={{ scale: [1, 1.06, 1] }}
            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            className="w-20 h-20 rounded-3xl bg-brand-500 flex items-center justify-center shadow-2xl shadow-brand-500/30"
          >
            <Icon icon="hugeicons:ai-brain-01" className="w-10 h-10 text-white" />
          </motion.div>
          {/* Glow ring */}
          <motion.div
            animate={{ opacity: [0.3, 0.7, 0.3], scale: [1, 1.15, 1] }}
            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            className="absolute inset-0 rounded-3xl bg-brand-500/20 -z-10"
          />
        </motion.div>

        <motion.h1
          variants={item}
          className="text-4xl font-bold font-geist-upper tracking-widest mb-2"
          style={{ color: 'var(--content-primary)' }}
        >
          NeoChat
        </motion.h1>

        <motion.p
          variants={item}
          className="text-sm max-w-xs leading-relaxed"
          style={{ color: 'var(--content-muted)' }}
        >
          AI conversations powered by Cloudflare Workers AI — fast, private, and running at the edge.
        </motion.p>
      </motion.div>

      {/* ── Feature cards ─────────────────────────────────── */}
      <motion.div
        className="w-full max-w-sm space-y-3 my-10"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {FEATURES.map((f) => (
          <motion.div
            key={f.title}
            variants={item}
            className="flex items-start gap-4 p-4 rounded-2xl border"
            style={{
              background: 'var(--surface-raised)',
              borderColor: 'var(--surface-border)',
            }}
          >
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: 'var(--surface-overlay)' }}
            >
              <Icon icon={f.icon} className="w-5 h-5 text-brand-400" />
            </div>
            <div>
              <p
                className="text-xs font-geist-upper tracking-wider font-semibold mb-0.5"
                style={{ color: 'var(--content-primary)' }}
              >
                {f.title}
              </p>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--content-muted)' }}>
                {f.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* ── CTA ───────────────────────────────────────────── */}
      <motion.div
        className="w-full max-w-sm pb-safe"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55, duration: 0.4, ease: 'easeOut' }}
      >
        <motion.button
          onClick={handleStart}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className="w-full flex items-center justify-center gap-2.5 py-4 rounded-2xl bg-brand-500 hover:bg-brand-600 text-white font-medium transition-colors shadow-lg shadow-brand-500/25"
        >
          <Icon icon="hugeicons:bubble-chat-add" className="w-5 h-5" />
          <span className="font-geist-upper text-sm tracking-wider">Start Chatting</span>
        </motion.button>

        <p className="text-center text-xs mt-4" style={{ color: 'var(--content-muted)' }}>
          No account needed · Runs on Cloudflare Workers AI
        </p>
      </motion.div>
    </div>
  );
}

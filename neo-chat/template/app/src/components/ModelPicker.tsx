import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { DEFAULT_MODELS } from '../lib/api';
import { cn } from '../lib/utils';

interface Props {
  value: string;
  onChange: (model: string) => void;
}

export function ModelPicker({ value, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const current = DEFAULT_MODELS.find(m => m.id === value) ?? DEFAULT_MODELS[0];

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(o => !o)}
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs transition-colors hover:border-brand-500/40"
        style={{
          background: 'var(--surface-overlay)',
          borderColor: 'var(--surface-border)',
          color: 'var(--content-secondary)',
        }}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-green-400 shrink-0" />
        <span className="hidden sm:inline">{current.name}</span>
        <span className="sm:hidden">Model</span>
        <ChevronDown size={11} className={cn('transition-transform', open && 'rotate-180')} />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div
            className="absolute top-full mt-1 right-0 z-20 w-56 rounded-xl border shadow-xl overflow-hidden"
            style={{
              background: 'var(--surface-raised)',
              borderColor: 'var(--surface-border)',
            }}
          >
            {DEFAULT_MODELS.map(model => (
              <button
                key={model.id}
                onClick={() => { onChange(model.id); setOpen(false); }}
                className={cn(
                  'w-full text-left px-3 py-2.5 text-xs transition-colors flex items-center gap-2',
                  model.id === value ? 'text-brand-400' : 'hover:bg-surface-overlay'
                )}
                style={{
                  background: model.id === value ? 'rgba(108,99,255,0.1)' : undefined,
                  color: model.id === value ? undefined : 'var(--content-secondary)',
                }}
              >
                <span className={cn(
                  'w-1.5 h-1.5 rounded-full shrink-0',
                  model.id === value ? 'bg-brand-400' : 'bg-green-400'
                )} />
                {model.name}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

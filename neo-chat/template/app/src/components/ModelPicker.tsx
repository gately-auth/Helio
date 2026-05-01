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
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-xs text-zinc-300 transition-colors"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
        {current.name}
        <ChevronDown size={12} className={cn('transition-transform', open && 'rotate-180')} />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute top-full mt-1 left-0 z-20 w-52 rounded-xl bg-zinc-900 border border-zinc-700 shadow-xl overflow-hidden">
            {DEFAULT_MODELS.map(model => (
              <button
                key={model.id}
                onClick={() => { onChange(model.id); setOpen(false); }}
                className={cn(
                  'w-full text-left px-3 py-2.5 text-xs transition-colors flex items-center gap-2',
                  model.id === value
                    ? 'bg-brand-500/20 text-brand-300'
                    : 'text-zinc-300 hover:bg-zinc-800'
                )}
              >
                <span className={cn(
                  'w-1.5 h-1.5 rounded-full shrink-0',
                  model.id === value ? 'bg-brand-400' : 'bg-zinc-600'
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

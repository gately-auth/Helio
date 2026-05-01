'use client';

import { useState } from 'react';
import { ThumbsUp, ThumbsDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ArticleFeedbackProps {
  primaryColor: string;
}

export function ArticleFeedback({ primaryColor }: ArticleFeedbackProps) {
  const [voted, setVoted] = useState<'up' | 'down' | null>(null);

  if (voted) {
    return (
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <span>Thanks for your feedback!</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <span className="text-sm text-muted-foreground">Was this helpful?</span>
      <button
        onClick={() => setVoted('up')}
        className={cn(
          'flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm border transition-colors',
          'text-muted-foreground hover:text-foreground hover:border-border border-border/50'
        )}
      >
        <ThumbsUp size={13} />
        Yes
      </button>
      <button
        onClick={() => setVoted('down')}
        className={cn(
          'flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm border transition-colors',
          'text-muted-foreground hover:text-foreground hover:border-border border-border/50'
        )}
      >
        <ThumbsDown size={13} />
        No
      </button>
    </div>
  );
}

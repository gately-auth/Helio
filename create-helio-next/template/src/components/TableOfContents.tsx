'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { extractHeadings } from '@/lib/utils';

interface TableOfContentsProps {
  content: string;
  primaryColor: string;
}

export function TableOfContents({ content, primaryColor }: TableOfContentsProps) {
  const headings = extractHeadings(content);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-80px 0px -60% 0px', threshold: 0 }
    );

    headings.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [headings]);

  if (headings.length < 2) return null;

  return (
    <nav className="sticky top-[80px]">
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
        On this page
      </p>
      <ul className="space-y-1">
        {headings.map(({ id, text, level }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={cn(
                'block text-sm transition-colors py-0.5 hover:text-foreground',
                level === 3 && 'pl-3',
                level === 4 && 'pl-6',
                activeId === id ? 'font-medium' : 'text-muted-foreground'
              )}
              style={activeId === id ? { color: primaryColor } : undefined}
            >
              {text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

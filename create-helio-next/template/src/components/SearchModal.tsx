'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { Search, X, FileText } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useSearch } from '@/hooks/useSearch';
import type { Article, Category } from '@/lib/localData';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  articles: Article[];
  categories: Category[];
  primaryColor: string;
}

export function SearchModal({
  open,
  onClose,
  articles,
  categories,
  primaryColor,
}: SearchModalProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const { query, setQuery, results } = useSearch(articles, categories);

  // Focus input when opened
  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [open, setQuery]);

  // Keyboard shortcut
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (open) onClose();
      }
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative w-full max-w-xl bg-background border border-border rounded-xl shadow-2xl overflow-hidden animate-fade-in">
        {/* Search input */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
          <Search size={16} className="text-muted-foreground shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search documentation..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <X size={14} />
            </button>
          )}
          <kbd className="text-[10px] px-1.5 py-0.5 rounded bg-muted border border-border font-mono text-muted-foreground">
            ESC
          </kbd>
        </div>

        {/* Results */}
        <div className="max-h-[400px] overflow-y-auto">
          {query.length >= 2 && results.length === 0 && (
            <div className="py-12 text-center text-sm text-muted-foreground">
              No results for &ldquo;{query}&rdquo;
            </div>
          )}

          {results.length > 0 && (
            <ul className="py-2">
              {results.map((result) => (
                <li key={result.id}>
                  <Link
                    href={`/article/${result.slug}`}
                    onClick={onClose}
                    className="flex items-start gap-3 px-4 py-3 hover:bg-accent transition-colors group"
                  >
                    <FileText
                      size={15}
                      className="mt-0.5 shrink-0 text-muted-foreground group-hover:text-foreground transition-colors"
                    />
                    <div className="min-w-0">
                      <p
                        className="text-sm font-medium truncate group-hover:text-foreground transition-colors"
                        style={{ color: primaryColor }}
                      >
                        {result.title}
                      </p>
                      {result.categoryName && (
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {result.categoryName}
                        </p>
                      )}
                      {result.excerpt && (
                        <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                          {result.excerpt}
                        </p>
                      )}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}

          {!query && (
            <div className="py-8 text-center text-sm text-muted-foreground">
              Start typing to search…
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-2 border-t border-border flex items-center gap-3 text-[11px] text-muted-foreground">
          <span className="flex items-center gap-1">
            <kbd className="px-1 py-0.5 rounded bg-muted border border-border font-mono">↑↓</kbd>
            navigate
          </span>
          <span className="flex items-center gap-1">
            <kbd className="px-1 py-0.5 rounded bg-muted border border-border font-mono">↵</kbd>
            open
          </span>
          <span className="flex items-center gap-1">
            <kbd className="px-1 py-0.5 rounded bg-muted border border-border font-mono">ESC</kbd>
            close
          </span>
        </div>
      </div>
    </div>
  );
}

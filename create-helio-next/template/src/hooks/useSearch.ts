'use client';

import { useState, useMemo } from 'react';
import type { Article, Category } from '@/lib/localData';

export function useSearch(articles: Article[], categories: Category[]) {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q || q.length < 2) return [];

    return articles
      .filter((a) => a.is_published)
      .filter((a) => {
        const haystack = [
          a.title,
          a.excerpt ?? '',
          a.content.replace(/<[^>]+>/g, ' '),
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      })
      .slice(0, 12)
      .map((a) => {
        const category = categories.find((c) => c.id === a.category_id);
        return { ...a, categoryName: category?.name ?? null };
      });
  }, [query, articles, categories]);

  return { query, setQuery, results };
}

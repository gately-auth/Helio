/**
 * Data layer — abstracts content sources.
 * Currently reads from local TypeScript files in src/data/.
 * Swap these functions to fetch from Supabase, a CMS, or any API.
 */

import { articles, categories, folders } from '@/data/index';
import { faqs } from '@/data/faqs';
import { helpCenterConfig } from '@/data/config';

export type Article = {
  id: string;
  title: string;
  slug: string;
  excerpt?: string | null;
  content: string;
  category_id: string | null;
  is_published: boolean;
  display_order?: number | null;
  sidebar_title?: string | null;
  icon?: string | null;
  created_at: string;
  updated_at: string;
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  icon?: string | null;
  display_order?: number | null;
  folder_id?: string | null;
  parent_category_id?: string | null;
};

export type Folder = {
  id: string;
  name: string;
  slug: string;
  icon?: string | null;
  description?: string | null;
  is_default: boolean;
  display_order?: number;
};

export type Faq = {
  id: string;
  question: string;
  answer: string;
  is_published: boolean;
};

export function getArticles(): Article[] {
  return articles as Article[];
}

export function getCategories(): Category[] {
  return categories as Category[];
}

export function getFolders(): Folder[] {
  return folders as Folder[];
}

export function getFaqs(): Faq[] {
  return (faqs as Faq[]).filter((f) => f.is_published);
}

export function getHelpCenterConfig() {
  return helpCenterConfig;
}

export function getArticleBySlug(slug: string): Article | undefined {
  return (articles as Article[]).find((a) => a.slug === slug);
}

export function getArticlesByCategory(categoryId: string): Article[] {
  return (articles as Article[])
    .filter((a) => a.category_id === categoryId && a.is_published)
    .sort((a, b) => (a.display_order ?? 999) - (b.display_order ?? 999));
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return (categories as Category[]).find((c) => c.slug === slug);
}

export function getAdjacentArticles(
  currentSlug: string,
  categoryId: string | null
): { prev: Article | null; next: Article | null } {
  const pool = categoryId
    ? getArticlesByCategory(categoryId)
    : getArticles().filter((a) => a.is_published);

  const idx = pool.findIndex((a) => a.slug === currentSlug);
  return {
    prev: idx > 0 ? pool[idx - 1] : null,
    next: idx < pool.length - 1 ? pool[idx + 1] : null,
  };
}

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Icon } from './ui/icon';
import type { Article, Category } from '@/lib/localData';

const METHOD_COLORS: Record<string, { bg: string; text: string }> = {
  GET:    { bg: '#22c55e1a', text: '#16a34a' },
  POST:   { bg: '#3b82f61a', text: '#2563eb' },
  PUT:    { bg: '#f59e0b1a', text: '#d97706' },
  PATCH:  { bg: '#f973161a', text: '#ea580c' },
  DELETE: { bg: '#ef44441a', text: '#dc2626' },
};

function MethodBadge({ method }: { method: string }) {
  const colors = METHOD_COLORS[method] ?? { bg: '#6b72801a', text: '#4b5563' };
  return (
    <span
      className="inline-flex items-center justify-center px-1.5 rounded text-[9px] font-bold tracking-wider font-mono shrink-0 h-4"
      style={{ background: colors.bg, color: colors.text }}
    >
      {method}
    </span>
  );
}

function parseArticleTitle(article: Article): { method?: string; displayTitle: string } {
  const sidebarTitle = article.sidebar_title?.trim();
  const match = (sidebarTitle ?? article.title)?.match(
    /^(GET|POST|PUT|PATCH|DELETE|HEAD)\s+(\/\S*)/i
  );
  if (match) {
    const method = match[1].toUpperCase();
    const path = match[2];
    const segments = path.split('/').filter((s) => s && !s.startsWith('{') && !s.startsWith(':'));
    const last = segments[segments.length - 1] ?? 'API';
    const displayTitle = last
      .replace(/[-_]/g, ' ')
      .split(' ')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
      .join(' ');
    return { method, displayTitle };
  }
  return { displayTitle: sidebarTitle ?? article.title };
}

interface SidebarProps {
  articles: Article[];
  categories: Category[];
  config: {
    primary_color: string;
    sidebar_style?: string;
  };
  activeCategoryId?: string | null;
}

export function HelpCenterSidebar({
  articles,
  categories,
  config,
  activeCategoryId,
}: SidebarProps) {
  const pathname = usePathname();
  const style = config.sidebar_style ?? 'default';

  const sortedCategories = [...categories].sort(
    (a, b) => (a.display_order ?? 999) - (b.display_order ?? 999)
  );

  return (
    <nav className="py-4 px-2 space-y-1">
      {sortedCategories.map((category) => (
        <CategorySection
          key={category.id}
          category={category}
          articles={articles
            .filter((a) => a.category_id === category.id && a.is_published)
            .sort((a, b) => (a.display_order ?? 999) - (b.display_order ?? 999))}
          pathname={pathname}
          primaryColor={config.primary_color}
          style={style}
          defaultOpen={category.id === activeCategoryId}
        />
      ))}
    </nav>
  );
}

function CategorySection({
  category,
  articles,
  pathname,
  primaryColor,
  style,
  defaultOpen,
}: {
  category: Category;
  articles: Article[];
  pathname: string;
  primaryColor: string;
  style: string;
  defaultOpen?: boolean;
}) {
  const hasActive = articles.some((a) => pathname === `/article/${a.slug}`);
  const [open, setOpen] = useState(defaultOpen || hasActive || style !== 'accordion');

  if (articles.length === 0) return null;

  return (
    <div className="mb-1">
      {/* Category header */}
      <button
        onClick={() => setOpen((v) => !v)}
        className={cn(
          'w-full flex items-center justify-between gap-2 px-2 py-1.5 rounded-md text-left transition-colors',
          'text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-foreground',
          style === 'cards' || style === 'floating' ? 'mb-1' : ''
        )}
      >
        <span className="flex items-center gap-1.5">
          {category.icon && <Icon icon={category.icon} size={13} />}
          {category.name}
        </span>
        {style === 'accordion' && (
          open ? <ChevronDown size={12} /> : <ChevronRight size={12} />
        )}
      </button>

      {/* Articles */}
      {open && (
        <ul className="space-y-0.5 ml-1">
          {articles.map((article) => (
            <ArticleItem
              key={article.id}
              article={article}
              pathname={pathname}
              primaryColor={primaryColor}
              style={style}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

function ArticleItem({
  article,
  pathname,
  primaryColor,
  style,
}: {
  article: Article;
  pathname: string;
  primaryColor: string;
  style: string;
}) {
  const href = `/article/${article.slug}`;
  const isActive = pathname === href;
  const { method, displayTitle } = parseArticleTitle(article);

  const baseClass = cn(
    'flex items-center gap-2 w-full text-sm transition-colors rounded-md px-2 py-1.5',
    isActive
      ? 'font-medium'
      : 'text-muted-foreground hover:text-foreground'
  );

  const styleClass = {
    default: cn(isActive && 'bg-accent'),
    minimal: cn(isActive && 'text-foreground font-medium'),
    compact: cn('py-1 text-xs', isActive && 'bg-accent'),
    cards: cn('border', isActive ? 'border-border bg-card shadow-sm' : 'border-transparent hover:border-border hover:bg-card'),
    modern: cn('rounded-full', isActive && 'bg-accent'),
    floating: cn('shadow-sm', isActive ? 'bg-card border border-border shadow' : 'hover:bg-card hover:border hover:border-border'),
    bordered: cn('rounded-none border-l-2 pl-3', isActive ? 'border-l-[var(--helio-primary)]' : 'border-transparent hover:border-border'),
    gradient: cn(isActive ? 'bg-gradient-to-r from-accent to-transparent' : 'hover:bg-accent/50'),
    accordion: cn(isActive && 'bg-accent'),
  }[style] ?? '';

  return (
    <li>
      <Link
        href={href}
        className={cn(baseClass, styleClass)}
        style={isActive ? { color: primaryColor } : undefined}
      >
        {article.icon && !method && (
          <Icon icon={article.icon} size={13} className="shrink-0 opacity-60" />
        )}
        {method && <MethodBadge method={method} />}
        <span className="truncate">{displayTitle}</span>
      </Link>
    </li>
  );
}

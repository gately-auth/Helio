'use client';

import { useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Icon } from './ui/icon';
import { HelpCenterHeader } from './HelpCenterHeader';
import { HelpCenterSidebar } from './HelpCenterSidebar';
import { SearchModal } from './SearchModal';
import { ScrollArea } from './ui/scroll-area';
import type { Article, Category, Folder } from '@/lib/localData';

interface CategoryPageWrapperProps {
  category: Category;
  config: {
    portal_name: string;
    primary_color: string;
    secondary_color: string;
    logo_url?: string | null;
    show_search?: boolean;
    header_links?: { label: string; url: string }[];
    show_primary_button?: boolean;
    primary_button_label?: string;
    primary_button_url?: string;
    sidebar_style?: string;
  };
  articles: Article[];
  categories: Category[];
  folders: Folder[];
}

export function CategoryPageWrapper({
  category,
  config,
  articles,
  categories,
  folders,
}: CategoryPageWrapperProps) {
  const [searchOpen, setSearchOpen] = useState(false);

  const publishedArticles = articles.filter((a) => a.is_published);
  const categoryArticles = publishedArticles
    .filter((a) => a.category_id === category.id)
    .sort((a, b) => (a.display_order ?? 999) - (b.display_order ?? 999));

  const sidebar = (
    <HelpCenterSidebar
      articles={publishedArticles}
      categories={categories}
      config={config}
      activeCategoryId={category.id}
    />
  );

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <HelpCenterHeader
        config={config}
        onSearchOpen={() => setSearchOpen(true)}
        showBackButton
        mobileSidebar={sidebar}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        articles={publishedArticles}
        categories={categories}
        primaryColor={config.primary_color}
      />

      <div
        className="flex flex-1 w-full"
        style={{ maxWidth: '1400px', margin: '0 auto' }}
      >
        {/* Sidebar */}
        <aside className="hidden md:block w-[260px] shrink-0 border-r border-border/50">
          <ScrollArea className="h-[calc(100vh-62px)] sticky top-[62px]">
            {sidebar}
          </ScrollArea>
        </aside>

        {/* Main */}
        <main className="flex-1 min-w-0 px-6 md:px-10 py-8 md:py-12">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-xs text-muted-foreground mb-6">
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-foreground">{category.name}</span>
          </nav>

          {/* Category header */}
          <header className="mb-10">
            <div className="flex items-center gap-4 mb-3">
              {category.icon && (
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${config.primary_color}18` }}
                >
                  <Icon
                    icon={category.icon}
                    size={24}
                    style={{ color: config.primary_color }}
                  />
                </div>
              )}
              <div>
                <h1 className="text-2xl font-bold font-mono tracking-tight">
                  {category.name}
                </h1>
                <p className="text-sm text-muted-foreground mt-0.5">
                  {categoryArticles.length}{' '}
                  {categoryArticles.length === 1 ? 'article' : 'articles'}
                </p>
              </div>
            </div>
            {category.description && (
              <p className="text-muted-foreground">{category.description}</p>
            )}
          </header>

          {/* Articles grid */}
          {categoryArticles.length === 0 ? (
            <p className="text-muted-foreground text-sm">
              No articles in this category yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {categoryArticles.map((article) => (
                <Link
                  key={article.id}
                  href={`/article/${article.slug}`}
                  className={cn(
                    'group flex items-start gap-3 p-5 rounded-xl border border-border',
                    'bg-card hover:bg-accent/50 transition-all hover:border-border/80 hover:shadow-sm'
                  )}
                >
                  {article.icon && (
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                      style={{ backgroundColor: `${config.primary_color}15` }}
                    >
                      <Icon
                        icon={article.icon}
                        size={16}
                        style={{ color: config.primary_color }}
                      />
                    </div>
                  )}
                  <div className="min-w-0">
                    <h3 className="font-medium text-sm mb-1 group-hover:text-foreground transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                    {article.excerpt && (
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {article.excerpt}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

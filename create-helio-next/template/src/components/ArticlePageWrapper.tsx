'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { injectHeadingIds } from '@/lib/utils';
import { getAdjacentArticles } from '@/lib/localData';
import { HelpCenterHeader } from './HelpCenterHeader';
import { HelpCenterSidebar } from './HelpCenterSidebar';
import { SearchModal } from './SearchModal';
import { TableOfContents } from './TableOfContents';
import { ArticleFeedback } from './ArticleFeedback';
import { ScrollArea } from './ui/scroll-area';
import type { Article, Category, Folder } from '@/lib/localData';

interface ArticlePageWrapperProps {
  article: Article;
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

export function ArticlePageWrapper({
  article,
  config,
  articles,
  categories,
  folders,
}: ArticlePageWrapperProps) {
  const [searchOpen, setSearchOpen] = useState(false);

  const publishedArticles = articles.filter((a) => a.is_published);
  const { prev, next } = getAdjacentArticles(article.slug, article.category_id);
  const category = categories.find((c) => c.id === article.category_id);
  const processedContent = injectHeadingIds(article.content);

  const sidebar = (
    <HelpCenterSidebar
      articles={publishedArticles}
      categories={categories}
      config={config}
      activeCategoryId={article.category_id}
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
        {/* Sidebar — desktop */}
        <aside className="hidden md:block w-[260px] shrink-0 border-r border-border/50">
          <ScrollArea className="h-[calc(100vh-62px)] sticky top-[62px]">
            {sidebar}
          </ScrollArea>
        </aside>

        {/* Main content */}
        <main className="flex-1 min-w-0 px-6 md:px-10 py-8 md:py-12">
          {/* Breadcrumb */}
          {category && (
            <nav className="flex items-center gap-1.5 text-xs text-muted-foreground mb-6">
              <Link href="/" className="hover:text-foreground transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link
                href={`/category/${category.slug}`}
                className="hover:text-foreground transition-colors"
              >
                {category.name}
              </Link>
              <span>/</span>
              <span className="text-foreground truncate">{article.title}</span>
            </nav>
          )}

          {/* Article header */}
          <header className="mb-8">
            <h1 className="text-2xl md:text-3xl font-bold font-mono tracking-tight mb-3">
              {article.title}
            </h1>
            {article.excerpt && (
              <p className="text-muted-foreground text-base leading-relaxed">
                {article.excerpt}
              </p>
            )}
          </header>

          {/* Article body */}
          <article
            className="article-content max-w-none"
            dangerouslySetInnerHTML={{ __html: processedContent }}
          />

          {/* Feedback */}
          <div className="mt-12 pt-6 border-t border-border/50">
            <ArticleFeedback primaryColor={config.primary_color} />
          </div>

          {/* Prev / Next navigation */}
          {(prev || next) && (
            <nav className="mt-8 grid grid-cols-2 gap-4">
              {prev ? (
                <Link
                  href={`/article/${prev.slug}`}
                  className={cn(
                    'flex flex-col gap-1 p-4 rounded-xl border border-border',
                    'hover:bg-accent transition-colors group'
                  )}
                >
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <ChevronLeft size={12} />
                    Previous
                  </span>
                  <span className="text-sm font-medium group-hover:text-foreground transition-colors line-clamp-2">
                    {prev.title}
                  </span>
                </Link>
              ) : (
                <div />
              )}
              {next ? (
                <Link
                  href={`/article/${next.slug}`}
                  className={cn(
                    'flex flex-col gap-1 p-4 rounded-xl border border-border text-right',
                    'hover:bg-accent transition-colors group'
                  )}
                >
                  <span className="flex items-center justify-end gap-1 text-xs text-muted-foreground">
                    Next
                    <ChevronRight size={12} />
                  </span>
                  <span className="text-sm font-medium group-hover:text-foreground transition-colors line-clamp-2">
                    {next.title}
                  </span>
                </Link>
              ) : (
                <div />
              )}
            </nav>
          )}
        </main>

        {/* Table of Contents — desktop */}
        <aside className="hidden xl:block w-[220px] shrink-0 px-6 py-12">
          <TableOfContents
            content={article.content}
            primaryColor={config.primary_color}
          />
        </aside>
      </div>
    </div>
  );
}

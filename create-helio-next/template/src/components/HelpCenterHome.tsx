'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Icon } from './ui/icon';
import { HelpCenterHeader } from './HelpCenterHeader';
import { SearchModal } from './SearchModal';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';
import type { Article, Category, Folder, Faq } from '@/lib/localData';

interface HelpCenterHomeProps {
  config: {
    portal_name: string;
    primary_color: string;
    secondary_color: string;
    welcome_title: string;
    welcome_subtitle: string;
    logo_url?: string | null;
    show_search?: boolean;
    show_categories?: boolean;
    header_links?: { label: string; url: string }[];
    show_primary_button?: boolean;
    primary_button_label?: string;
    primary_button_url?: string;
    sidebar_style?: string;
  };
  articles: Article[];
  categories: Category[];
  faqs: Faq[];
  folders: Folder[];
}

export function HelpCenterHome({
  config,
  articles,
  categories,
  faqs,
}: HelpCenterHomeProps) {
  const [searchOpen, setSearchOpen] = useState(false);

  const publishedArticles = articles.filter((a) => a.is_published);
  const sortedCategories = [...categories].sort(
    (a, b) => (a.display_order ?? 999) - (b.display_order ?? 999)
  );

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <HelpCenterHeader
        config={config}
        onSearchOpen={() => setSearchOpen(true)}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        articles={publishedArticles}
        categories={categories}
        primaryColor={config.primary_color}
      />

      <main className="flex-1">
        {/* Hero */}
        <section className="py-16 md:py-24 px-4 text-center border-b border-border/50">
          <div className="max-w-2xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold mb-4 font-mono tracking-tight">
              {config.welcome_title}
            </h1>
            <p className="text-muted-foreground text-lg mb-8">
              {config.welcome_subtitle}
            </p>

            {config.show_search && (
              <button
                onClick={() => setSearchOpen(true)}
                className={cn(
                  'w-full max-w-md mx-auto flex items-center gap-3 px-4 py-3 rounded-xl border',
                  'bg-background hover:bg-accent transition-colors text-left',
                  'border-border shadow-sm hover:shadow-md'
                )}
              >
                <Search size={16} className="text-muted-foreground shrink-0" />
                <span className="text-sm text-muted-foreground flex-1">
                  Search documentation…
                </span>
                <kbd className="text-[10px] px-1.5 py-0.5 rounded bg-muted border border-border font-mono text-muted-foreground">
                  ⌘K
                </kbd>
              </button>
            )}
          </div>
        </section>

        {/* Categories */}
        {config.show_categories && sortedCategories.length > 0 && (
          <section className="py-12 px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-lg font-bold font-mono mb-6 text-center">
                Browse by category
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {sortedCategories.map((category) => {
                  const count = publishedArticles.filter(
                    (a) => a.category_id === category.id
                  ).length;
                  return (
                    <Link
                      key={category.id}
                      href={`/category/${category.slug}`}
                      className={cn(
                        'group flex items-start gap-4 p-5 rounded-xl border border-border',
                        'bg-card hover:bg-accent/50 transition-all hover:border-border/80',
                        'hover:shadow-sm'
                      )}
                    >
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                        style={{ backgroundColor: `${config.primary_color}18` }}
                      >
                        {category.icon ? (
                          <Icon
                            icon={category.icon}
                            size={20}
                            style={{ color: config.primary_color }}
                          />
                        ) : (
                          <span
                            className="text-sm font-bold font-mono"
                            style={{ color: config.primary_color }}
                          >
                            {category.name.charAt(0)}
                          </span>
                        )}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-semibold text-sm mb-1 group-hover:text-foreground transition-colors">
                          {category.name}
                        </h3>
                        {category.description && (
                          <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                            {category.description}
                          </p>
                        )}
                        <span className="text-xs text-muted-foreground">
                          {count} {count === 1 ? 'article' : 'articles'}
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* FAQs */}
        {faqs.length > 0 && (
          <section className="py-12 px-4 border-t border-border/50">
            <div className="max-w-2xl mx-auto">
              <h2 className="text-lg font-bold font-mono mb-6 text-center">
                Frequently asked questions
              </h2>
              <Accordion type="single" collapsible className="space-y-2">
                {faqs.map((faq) => (
                  <AccordionItem
                    key={faq.id}
                    value={faq.id}
                    className="border border-border rounded-lg px-4 overflow-hidden"
                  >
                    <AccordionTrigger className="text-sm font-medium text-left hover:no-underline py-4">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm text-muted-foreground pb-4">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 py-6 px-4 text-center text-xs text-muted-foreground">
        <p>
          Powered by{' '}
          <a
            href="https://usegately.com"
            className="hover:text-foreground transition-colors underline underline-offset-2"
          >
            Helio 1.1
          </a>
        </p>
      </footer>
    </div>
  );
}

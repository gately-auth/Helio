'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, Search, Sun, Moon, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTheme } from '@/hooks/useTheme';
import { Sheet, SheetContent } from './ui/sheet';

interface HeaderLink {
  label: string;
  url: string;
}

interface HelpCenterHeaderProps {
  config: {
    portal_name: string;
    primary_color: string;
    logo_url?: string | null;
    header_links?: HeaderLink[];
    show_primary_button?: boolean;
    primary_button_label?: string;
    primary_button_url?: string;
    show_search?: boolean;
  };
  onSearchOpen?: () => void;
  showBackButton?: boolean;
  mobileSidebar?: React.ReactNode;
}

export function HelpCenterHeader({
  config,
  onSearchOpen,
  showBackButton = false,
  mobileSidebar,
}: HelpCenterHeaderProps) {
  const { isDark, toggle } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header
        className={cn(
          'h-[56px] md:h-[62px] border-b flex items-center flex-shrink-0 sticky top-0 z-20 px-4 md:px-8',
          'backdrop-blur-lg bg-background/80',
          isDark ? 'border-zinc-800/50' : 'border-zinc-100/80'
        )}
      >
        <div
          className="flex items-center justify-between w-full"
          style={{ maxWidth: '1400px', margin: '0 auto' }}
        >
          {/* Left: logo + back button */}
          <div className="flex items-center gap-3">
            {showBackButton && (
              <Link
                href="/"
                className="text-muted-foreground hover:text-foreground transition-colors mr-1"
                aria-label="Back to home"
              >
                ←
              </Link>
            )}
            <Link href="/" className="flex items-center gap-2.5 shrink-0">
              {config.logo_url ? (
                <Image
                  src={config.logo_url}
                  alt={config.portal_name}
                  width={28}
                  height={28}
                  className="rounded"
                />
              ) : (
                <span
                  className="w-7 h-7 rounded flex items-center justify-center text-white text-xs font-bold font-mono"
                  style={{ backgroundColor: config.primary_color }}
                >
                  {config.portal_name.charAt(0).toUpperCase()}
                </span>
              )}
              <span className="font-bold text-sm tracking-tight font-mono hidden sm:block">
                {config.portal_name}
              </span>
            </Link>
          </div>

          {/* Center: nav links (desktop) */}
          <nav className="hidden md:flex items-center gap-1">
            {config.header_links?.map((link) => (
              <a
                key={link.url}
                href={link.url}
                className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground rounded-md hover:bg-accent transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: actions */}
          <div className="flex items-center gap-1.5">
            {config.show_search && (
              <button
                onClick={onSearchOpen}
                className={cn(
                  'flex items-center gap-2 px-3 py-1.5 rounded-md text-sm transition-colors',
                  'text-muted-foreground hover:text-foreground hover:bg-accent',
                  'border border-transparent hover:border-border'
                )}
                aria-label="Search"
              >
                <Search size={14} />
                <span className="hidden sm:inline text-xs">Search</span>
                <kbd className="hidden sm:inline text-[10px] px-1.5 py-0.5 rounded bg-muted border border-border font-mono">
                  ⌘K
                </kbd>
              </button>
            )}

            <button
              onClick={toggle}
              className="p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            {config.show_primary_button && config.primary_button_url && (
              <a
                href={config.primary_button_url}
                className="hidden md:inline-flex items-center px-3.5 py-1.5 rounded-md text-sm font-medium text-white transition-opacity hover:opacity-90"
                style={{ backgroundColor: config.primary_color }}
              >
                {config.primary_button_label ?? 'Get Started'}
              </a>
            )}

            {/* Mobile menu toggle */}
            <button
              className="md:hidden p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="p-0 w-[280px]">
          <div className="flex items-center justify-between px-4 h-14 border-b">
            <span className="font-bold text-sm font-mono">{config.portal_name}</span>
            <button
              onClick={() => setMobileOpen(false)}
              className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent"
            >
              <X size={16} />
            </button>
          </div>
          <div className="overflow-y-auto h-[calc(100%-56px)]">
            {mobileSidebar}
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}

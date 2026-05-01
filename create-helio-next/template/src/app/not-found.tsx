import Link from 'next/link';
import { helpCenterConfig } from '@/data/config';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground px-4">
      <div className="text-center max-w-md">
        <p
          className="text-7xl font-bold mb-4 font-mono"
          style={{ color: helpCenterConfig.primary_color }}
        >
          404
        </p>
        <h1 className="text-2xl font-bold mb-3">Page not found</h1>
        <p className="text-muted-foreground mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: helpCenterConfig.primary_color }}
        >
          ← Back to home
        </Link>
      </div>
    </div>
  );
}

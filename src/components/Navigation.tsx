import Link from 'next/link';
import { Button } from '@/components/ui/button';

/**
 * Navigation component (Server Component)
 * 
 * NEXT.JS CONCEPT: Shared Layout Components
 * This component is used in layout.tsx to provide consistent navigation
 * across all pages. Since it doesn't use hooks like useState, it remains
 * a Server Component by default.
 */
export default function Navigation() {
  return (
    <nav className="sticky top-0 z-50 bg-background/95 border-b border-border">
      <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link href="/" className="text-sm font-bold tracking-tight text-foreground">
          Next.js Demo
        </Link>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/" className="text-muted-foreground hover:text-foreground">
              Home
            </Link>
          </Button>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/posts" className="text-muted-foreground hover:text-foreground">
              Posts
            </Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}

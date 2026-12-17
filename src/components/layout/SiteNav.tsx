'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/cn';

export const PRIMARY_NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/certificates', label: 'Certificates' },
  { href: '/leadership', label: 'Leadership' },
] as const;

export function normalizePathname(pathname: string | null | undefined): string {
  if (!pathname) {
    return '/';
  }
  const stripped = pathname.replace(/\/+$/, '');
  return stripped || '/';
}

export function isNavHrefActive(
  pathname: string | null | undefined,
  href: string,
): boolean {
  const normalized = normalizePathname(pathname);
  if (href === '/') {
    return normalized === '/';
  }
  return normalized === href || normalized.startsWith(`${href}/`);
}

export function SiteNav({ variant }: { variant: 'desktop' | 'mobile' }) {
  const pathname = usePathname();
  const isMobile = variant === 'mobile';

  const links = PRIMARY_NAV_LINKS.map((link) => {
    const active = isNavHrefActive(pathname, link.href);
    return (
      <Link
        key={link.href}
        href={link.href}
        aria-current={active ? 'page' : undefined}
        className={cn(
          'inline-flex min-h-11 items-center rounded-md text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink',
          isMobile ? 'px-2' : 'px-3',
          active
            ? 'glass-pill border text-ink'
            : 'border border-transparent text-ink-muted hover:bg-surface-muted/75 hover:text-ink',
        )}
      >
        {link.label}
      </Link>
    );
  });

  if (isMobile) {
    return (
      <nav
        aria-label="Mobile navigation"
        className="border-t border-border px-4 py-1 md:hidden"
      >
        <div className="flex flex-wrap items-center justify-between gap-1">
          {links}
        </div>
      </nav>
    );
  }

  return (
    <nav
      aria-label="Primary navigation"
      className="hidden items-center gap-1 md:flex"
    >
      {links}
    </nav>
  );
}

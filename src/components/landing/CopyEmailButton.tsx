'use client';

import * as React from 'react';
import { Check, Copy } from 'lucide-react';
import { cn } from '@/lib/cn';

interface CopyEmailButtonProps {
  email: string;
  className?: string;
}

export function CopyEmailButton({ email, className }: CopyEmailButtonProps) {
  const [status, setStatus] = React.useState<'idle' | 'copied' | 'failed'>(
    'idle',
  );
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    try {
      await navigator.clipboard.writeText(email);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }

    timerRef.current = setTimeout(() => {
      setStatus('idle');
    }, 2200);
  }

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        className={cn(
          'inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md border border-border bg-surface px-4 text-sm font-semibold text-ink transition-colors duration-150 hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink',
          className,
        )}
      >
        {status === 'copied' ? (
          <Check
            className="h-4 w-4 text-verified"
            strokeWidth={2}
            aria-hidden="true"
          />
        ) : (
          <Copy
            className="h-4 w-4 text-ink-muted"
            strokeWidth={1.75}
            aria-hidden="true"
          />
        )}
        <span>
          {status === 'copied'
            ? 'Email copied'
            : status === 'failed'
              ? 'Copy failed'
              : 'Copy email'}
        </span>
      </button>
      <span className="sr-only" aria-live="polite">
        {status === 'copied'
          ? 'Email address copied to clipboard'
          : status === 'failed'
            ? `Could not copy automatically — use mailto: or copy ${email}`
            : ''}
      </span>
    </>
  );
}

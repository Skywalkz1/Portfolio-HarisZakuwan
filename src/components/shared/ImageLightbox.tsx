'use client';

import * as React from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { withBasePath } from '@/lib/assets';

export interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
}

interface ImageLightboxProps {
  images: LightboxImage[];
  activeIndex: number | null;
  onOpenChange: (index: number | null) => void;
  title?: string;
}

export function ImageLightbox({
  images,
  activeIndex,
  onOpenChange,
  title = 'Image preview',
}: ImageLightboxProps) {
  const isOpen = activeIndex !== null && images.length > 0;
  const safeIndex =
    activeIndex !== null && images.length > 0
      ? Math.max(0, Math.min(activeIndex, images.length - 1))
      : 0;
  const current = images[safeIndex];
  const hasMultiple = images.length > 1;

  React.useEffect(() => {
    if (!isOpen || !hasMultiple) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onOpenChange((safeIndex - 1 + images.length) % images.length);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        onOpenChange((safeIndex + 1) % images.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [hasMultiple, images.length, isOpen, onOpenChange, safeIndex]);

  return (
    <Dialog.Root
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) {
          onOpenChange(null);
        }
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-[rgba(9,9,11,0.84)] transition-opacity duration-150 dark:bg-[rgba(0,0,0,0.9)]" />
        <Dialog.Viewport
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onOpenChange(null);
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
        >
          <Dialog.Popup
            onClick={(event) => {
              const target = event.target as HTMLElement;
              if (!target.closest('img, button')) {
                onOpenChange(null);
              }
            }}
            className="relative flex max-h-[92dvh] w-fit max-w-[94vw] flex-col items-center gap-3 outline-none"
          >
            <Dialog.Title className="sr-only">{title}</Dialog.Title>
            <Dialog.Description className="sr-only">
              {current ? current.alt : title}
            </Dialog.Description>

            <div className="flex w-full items-center justify-between gap-4">
              <div className="min-w-0">
                {current?.caption ? (
                  <p className="truncate font-mono text-sm text-white/90">
                    {current.caption}
                  </p>
                ) : null}
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {hasMultiple ? (
                  <span className="rounded-md bg-black/55 px-2.5 py-1 font-mono text-sm text-white tabular-nums">
                    {safeIndex + 1} / {images.length}
                  </span>
                ) : null}
                <Dialog.Close
                  aria-label="Close image lightbox"
                  className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-md border border-white/25 bg-black/60 text-white transition-colors duration-150 hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <X
                    className="h-5 w-5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </Dialog.Close>
              </div>
            </div>

            {current ? (
              <div className="relative flex items-center justify-center">
                {hasMultiple ? (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenChange(
                        (safeIndex - 1 + images.length) % images.length,
                      )
                    }
                    aria-label="Previous lightbox image"
                    className="mr-2 inline-flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-md border border-white/25 bg-black/60 text-white transition-colors duration-150 hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:mr-4"
                  >
                    <ChevronLeft
                      className="h-5 w-5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </button>
                ) : null}

                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={withBasePath(current.src)}
                  alt={current.alt}
                  className="h-auto max-h-[80dvh] w-auto max-w-[80vw] rounded-md object-contain shadow-2xl sm:max-w-[84vw]"
                />

                {hasMultiple ? (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenChange((safeIndex + 1) % images.length)
                    }
                    aria-label="Next lightbox image"
                    className="ml-2 inline-flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-md border border-white/25 bg-black/60 text-white transition-colors duration-150 hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:ml-4"
                  >
                    <ChevronRight
                      className="h-5 w-5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </button>
                ) : null}
              </div>
            ) : null}
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

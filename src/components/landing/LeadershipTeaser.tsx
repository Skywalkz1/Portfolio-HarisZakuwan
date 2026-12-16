'use client';

import * as React from 'react';
import { Expand } from 'lucide-react';
import {
  ImageLightbox,
  type LightboxImage,
} from '@/components/shared/ImageLightbox';
import { collectMediaImages, withBasePath } from '@/lib/assets';
import type { LeadershipItem } from '@/types/portfolio';

interface LeadershipTeaserProps {
  items: LeadershipItem[];
}

export function LeadershipTeaser({ items }: LeadershipTeaserProps) {
  const [lightboxState, setLightboxState] = React.useState<{
    images: LightboxImage[];
    index: number;
    title: string;
  } | null>(null);

  return (
    <>
      <ul className="mt-4 divide-y divide-border">
        {items.map((item) => {
          const roleImages = collectMediaImages(item.imagePath, item.images);
          const coverSrc = roleImages[0];
          const lightboxImages: LightboxImage[] = roleImages.map(
            (src, idx) => ({
              src,
              alt:
                roleImages.length > 1
                  ? `${item.role} at ${item.organization} photo ${idx + 1} of ${roleImages.length}`
                  : `${item.role} at ${item.organization}`,
              caption: item.imageCaption ?? item.organization,
            }),
          );

          return (
            <li key={item.id} className="py-4 first:pt-0 last:pb-0">
              <div className="flex items-start gap-4">
                {coverSrc ? (
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxState({
                        images: lightboxImages,
                        index: 0,
                        title: item.organization,
                      })
                    }
                    aria-label={`Expand ${item.organization} leadership photo`}
                    className="group relative aspect-[16/10] w-24 shrink-0 cursor-pointer overflow-hidden rounded-md border border-border bg-surface-muted transition-colors duration-150 hover:border-accent-ink/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink sm:w-28"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={withBasePath(coverSrc)}
                      alt={
                        item.imageCaption ??
                        `${item.role} at ${item.organization}`
                      }
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-1.5 bottom-1.5 inline-flex h-6 w-6 items-center justify-center rounded bg-black/60 text-white opacity-80 transition-opacity duration-150 group-hover:opacity-100"
                    >
                      <Expand className="h-3.5 w-3.5" strokeWidth={2} />
                    </span>
                  </button>
                ) : null}

                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-base leading-[1.3] font-semibold text-balance text-ink">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-accent-ink">
                    {item.organization}
                  </p>
                  {item.impactMetrics[0] ? (
                    <p className="mt-1 text-sm text-ink-muted">
                      {item.impactMetrics[0]}
                    </p>
                  ) : null}
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <ImageLightbox
        images={lightboxState?.images ?? []}
        activeIndex={lightboxState ? lightboxState.index : null}
        onOpenChange={(nextIndex) => {
          if (nextIndex === null) {
            setLightboxState(null);
          } else {
            setLightboxState((prev) =>
              prev ? { ...prev, index: nextIndex } : null,
            );
          }
        }}
        title={lightboxState?.title}
      />
    </>
  );
}

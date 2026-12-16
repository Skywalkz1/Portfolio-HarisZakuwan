'use client';

import * as React from 'react';
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import {
  ImageLightbox,
  type LightboxImage,
} from '@/components/shared/ImageLightbox';
import { MediaFrame } from '@/components/shared/MediaFrame';
import { withBasePath } from '@/lib/assets';
import { cn } from '@/lib/cn';

interface MediaGalleryProps {
  images: string[];
  altBase: string;
  aspect: 'portrait' | 'landscape' | 'cert';
  fallbackIcon: 'user' | 'monitor' | 'award' | 'users';
  fallbackTitle: string;
  fallbackSubtitle?: string;
  browserBar?: boolean;
  browserLabel?: string;
  imageFit?: 'cover' | 'contain';
  itemLabel?: string;
  expandable?: boolean;
}

export function MediaGallery({
  images,
  altBase,
  aspect,
  fallbackIcon,
  fallbackTitle,
  fallbackSubtitle,
  browserBar = false,
  browserLabel,
  imageFit = 'cover',
  itemLabel = 'photo',
  expandable = false,
}: MediaGalleryProps) {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [lightboxIndex, setLightboxIndex] = React.useState<number | null>(null);
  const safeIndex =
    images.length > 0 ? Math.min(activeIndex, images.length - 1) : 0;
  const activeImage = images[safeIndex];
  const hasMultiple = images.length > 1;

  const currentAlt = hasMultiple
    ? `${altBase} ${itemLabel} ${safeIndex + 1} of ${images.length}`
    : `${altBase} ${itemLabel}`;

  const lightboxImages: LightboxImage[] = React.useMemo(
    () =>
      images.map((src, idx) => ({
        src,
        alt: hasMultiple
          ? `${altBase} ${itemLabel} ${idx + 1} of ${images.length}`
          : `${altBase} ${itemLabel}`,
        caption: altBase,
      })),
    [altBase, hasMultiple, images, itemLabel],
  );

  const frame = (
    <MediaFrame
      src={activeImage}
      alt={currentAlt}
      aspect={aspect}
      fallbackIcon={fallbackIcon}
      fallbackTitle={fallbackTitle}
      fallbackSubtitle={fallbackSubtitle}
      browserBar={browserBar}
      browserLabel={
        hasMultiple ? `${safeIndex + 1} of ${images.length}` : browserLabel
      }
      imageFit={imageFit}
      className={
        expandable && activeImage
          ? 'transition-colors duration-150 group-hover:border-accent-ink/60'
          : undefined
      }
      imageClassName={
        expandable && activeImage
          ? 'transition-transform duration-200 group-hover:scale-[1.03]'
          : undefined
      }
    />
  );

  return (
    <div>
      {expandable && activeImage ? (
        <button
          type="button"
          onClick={() => setLightboxIndex(safeIndex)}
          aria-label={`Expand ${currentAlt} in lightbox`}
          className="group relative block w-full cursor-pointer rounded-md text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
        >
          {frame}
          <span
            aria-hidden="true"
            className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1.5 rounded bg-black/65 px-2 py-1 font-mono text-sm text-white opacity-85 transition-opacity duration-150 group-hover:opacity-100"
          >
            <Expand className="h-3.5 w-3.5" strokeWidth={2} />
            <span>Expand</span>
          </span>
        </button>
      ) : (
        frame
      )}

      {hasMultiple ? (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {images.map((src, idx) => {
              const isCurrent = idx === safeIndex;
              return (
                <button
                  key={src}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View ${itemLabel} ${idx + 1} of ${images.length}`}
                  aria-current={isCurrent ? 'true' : undefined}
                  className={cn(
                    'h-11 w-16 cursor-pointer overflow-hidden rounded border transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink',
                    isCurrent
                      ? 'border-accent-fill ring-2 ring-accent-ink/30'
                      : 'border-border opacity-75 hover:opacity-100',
                  )}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={withBasePath(src)}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setActiveIndex(
                  (prev) => (prev - 1 + images.length) % images.length,
                )
              }
              aria-label={`Previous ${itemLabel}`}
              className="glass-control inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-md border text-ink transition-colors duration-150 hover:border-ink-muted/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
            >
              <ChevronLeft
                className="h-4 w-4"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </button>
            <span className="font-mono text-sm text-ink-muted tabular-nums">
              {safeIndex + 1} / {images.length}
            </span>
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => (prev + 1) % images.length)
              }
              aria-label={`Next ${itemLabel}`}
              className="glass-control inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-md border text-ink transition-colors duration-150 hover:border-ink-muted/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
            >
              <ChevronRight
                className="h-4 w-4"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      ) : null}

      {expandable ? (
        <ImageLightbox
          images={lightboxImages}
          activeIndex={lightboxIndex}
          onOpenChange={setLightboxIndex}
          title={altBase}
        />
      ) : null}
    </div>
  );
}

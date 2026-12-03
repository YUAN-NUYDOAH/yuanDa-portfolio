"use client";

import { useEffect, useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { SitePhoto } from "@/data/photos";
import { localizePhoto } from "@/data/photos";
import { useLocale } from "@/components/i18n/locale-provider";

type PhotoGalleryProps = {
  photos: SitePhoto[];
  className?: string;
  /** Larger stills for experience cards; compact thumbs for award rows. */
  variant?: "feature" | "thumbs";
};

export function PhotoGallery({
  photos,
  className,
  variant = "thumbs",
}: PhotoGalleryProps) {
  const { locale, t } = useLocale();
  const [index, setIndex] = useState<number | null>(null);

  useEffect(() => {
    if (index !== null && index >= photos.length) {
      setIndex(photos.length ? photos.length - 1 : null);
    }
  }, [photos, index]);

  if (!photos.length) return null;

  return (
    <>
      <ul
        className={cn(
          variant === "feature"
            ? "grid grid-cols-1 sm:grid-cols-2 gap-3"
            : "flex flex-wrap gap-2.5",
          className
        )}
      >
        {photos.map((photo, i) => {
          const local = localizePhoto(photo, locale);
          return (
          <li key={photo.src} className={variant === "feature" ? "min-w-0" : undefined}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              className={cn(
                "group relative block overflow-hidden rounded-md ring-1 ring-white/10 bg-black/20",
                "transition-[box-shadow,transform] duration-300",
                "hover:ring-white/35 focus-visible:outline-none",
                "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                variant === "feature" && "w-full aspect-[3/2]"
              )}
              aria-label={t.photos.view(local.caption)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={local.thumbSrc}
                alt={local.alt}
                className={cn(
                  "object-cover",
                  variant === "feature"
                    ? "h-full w-full"
                    : "h-24 w-32 sm:h-28 sm:w-40"
                )}
              />
              <span
                className={cn(
                  "pointer-events-none absolute inset-x-0 bottom-0",
                  "bg-gradient-to-t from-black/75 to-transparent",
                  "px-2.5 pb-1.5 pt-8 text-left text-[11px] leading-tight text-white/95",
                  variant === "thumbs" &&
                    "opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                )}
              >
                {local.caption}
              </span>
            </button>
          </li>
          );
        })}
      </ul>
      <PhotoLightbox photos={photos} index={index} onIndexChange={setIndex} />
    </>
  );
}

export function PhotoLightbox({
  photos,
  index,
  onIndexChange,
}: {
  photos: SitePhoto[];
  index: number | null;
  onIndexChange: (index: number | null) => void;
}) {
  const { locale, t } = useLocale();
  const open = index !== null;
  const current = index !== null ? localizePhoto(photos[index], locale) : undefined;
  const hasMany = photos.length > 1;

  const go = (dir: -1 | 1) => {
    if (index === null || !hasMany) return;
    onIndexChange((index + dir + photos.length) % photos.length);
  };

  return (
    <DialogPrimitive.Root
      open={open}
      onOpenChange={(next) => {
        if (!next) onIndexChange(null);
      }}
    >
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/88 backdrop-blur-[2px] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content
          data-lenis-prevent
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 p-4 outline-none md:p-10"
          onClick={(event) => {
            if (event.target === event.currentTarget) onIndexChange(null);
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              go(-1);
            } else if (event.key === "ArrowRight") {
              event.preventDefault();
              go(1);
            }
          }}
        >
          <DialogPrimitive.Title className="sr-only">
            {current?.caption ?? t.photos.photo}
          </DialogPrimitive.Title>
          <DialogPrimitive.Description className="sr-only">
            {current?.alt ?? t.photos.closeHint}
          </DialogPrimitive.Description>

          <DialogPrimitive.Close
            className="absolute right-4 top-4 z-10 rounded-full p-2 text-white/80 ring-offset-black transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            aria-label={t.photos.close}
          >
            <X className="h-5 w-5" />
          </DialogPrimitive.Close>

          {current && (
            <div
              className="relative flex max-h-full w-full max-w-5xl flex-col items-center"
              onClick={(event) => event.stopPropagation()}
            >
              {hasMany && (
                <>
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    className="absolute left-0 top-1/2 z-10 -translate-x-1 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white/85 backdrop-blur-sm transition-colors hover:bg-black/70 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 md:-translate-x-14"
                    aria-label={t.photos.prev}
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    className="absolute right-0 top-1/2 z-10 translate-x-1 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white/85 backdrop-blur-sm transition-colors hover:bg-black/70 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 md:translate-x-14"
                    aria-label={t.photos.next}
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              )}

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={current.src}
                alt={current.alt}
                className="max-h-[78vh] w-auto max-w-full rounded-sm object-contain shadow-[0_20px_60px_rgba(0,0,0,0.45)]"
              />
              <div className="mt-3 max-w-xl px-8 text-center">
                <p className="text-sm text-white/90">{current.caption}</p>
                {hasMany && index !== null && (
                  <p className="mt-1 font-mono text-[11px] text-white/40">
                    {index + 1} / {photos.length}
                  </p>
                )}
              </div>
            </div>
          )}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

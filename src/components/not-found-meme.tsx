"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { usePerfProfile } from "@/hooks/use-perf-profile";
import { useLocale } from "@/components/i18n/locale-provider";

export default function NotFoundMeme() {
  const { t } = useLocale();
  const memes = t.notFound.memes;
  const { reducedMotion, lowEnd } = usePerfProfile();
  const [paused, setPaused] = useState(false);
  const [meme, setMeme] = useState<(typeof memes)[number] | null>(null);
  const allowAnimation = !reducedMotion && !lowEnd;
  const playing = allowAnimation && !paused;

  useEffect(() => {
    // Pick after hydration so server and client markup agree on the first render.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMeme(memes[Math.floor(Math.random() * memes.length)]);
  }, [memes]);

  return (
    <figure className="overflow-hidden rounded-2xl border border-border bg-muted/40">
      <div className="relative aspect-[2/1] w-full bg-black" aria-busy={!meme}>
        {meme && (
          <Image
            src={`/assets/404/${meme.name}${playing ? "" : "-still"}.gif`}
            alt={meme.alt}
            fill
            unoptimized
            className="object-contain"
          />
        )}
      </div>
      <figcaption className="flex min-h-14 items-center justify-between gap-3 px-4 py-2 text-left">
        <span className="text-sm text-muted-foreground">
          {meme?.caption ?? t.notFound.looking}
        </span>
        {meme && allowAnimation && (
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            aria-label={playing ? t.notFound.pause : t.notFound.play}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {playing
              ? <Pause className="h-4 w-4" aria-hidden="true" />
              : <Play className="h-4 w-4" aria-hidden="true" />}
          </button>
        )}
      </figcaption>
    </figure>
  );
}

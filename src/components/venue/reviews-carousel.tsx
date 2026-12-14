"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import type { VenueReview } from "@/config/venue";

const ALL = "Todos";
const INTERVAL = 6000;

/**
 * Depoimentos separados por tipo de evento, num carrossel que avança sozinho.
 * Pausa quando a pessoa passa o mouse, toca ou pediu menos movimento.
 */
export function ReviewsCarousel({ items }: { items: VenueReview[] }) {
  const kinds = [ALL, ...Array.from(new Set(items.map((r) => r.kind)))];
  const [kind, setKind] = useState(ALL);
  const [paused, setPaused] = useState(false);
  const track = useRef<HTMLDivElement>(null);
  const visible = kind === ALL ? items : items.filter((r) => r.kind === kind);

  const step = (dir: 1 | -1): void => {
    const el = track.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const width = (card?.offsetWidth ?? el.clientWidth) + 16;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
    if (dir === 1 && atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
    else el.scrollBy({ left: dir * width, behavior: "smooth" });
  };

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => step(1), INTERVAL);
    return () => window.clearInterval(id);
  }, [paused, kind]);

  useEffect(() => {
    track.current?.scrollTo({ left: 0 });
  }, [kind]);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {kinds.length > 2 ? (
        <div role="tablist" aria-label="Tipo de evento" className="-mx-6 flex gap-2 overflow-x-auto px-6 [scrollbar-width:none] sm:mx-0 sm:px-0">
          {kinds.map((k) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={kind === k}
              onClick={() => setKind(k)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm transition-colors duration-150 ${
                kind === k
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground hover:border-primary/60"
              }`}
            >
              {k}
            </button>
          ))}
        </div>
      ) : null}

      <div
        ref={track}
        aria-live={paused ? "polite" : "off"}
        className="-mx-6 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-6 pb-1 [scrollbar-width:none] sm:-mx-10 sm:px-10 lg:mx-0 lg:px-0"
      >
        {visible.map((r) => (
          <figure
            key={`${r.author}-${r.quote.slice(0, 12)}`}
            className="flex w-[84%] shrink-0 snap-start flex-col rounded-md border border-border bg-card p-6 sm:w-[46%] lg:w-[calc((100%-2rem)/3)]"
          >
            <div className="flex items-center justify-between">
              <span aria-label={`Nota ${r.rating} de 5`} className="flex">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star
                    key={i}
                    aria-hidden
                    className={`h-4 w-4 ${i < Math.round(r.rating) ? "fill-amber-400 text-amber-400" : "fill-amber-400/25 text-amber-400/25"}`}
                  />
                ))}
              </span>
              <Quote aria-hidden className="h-5 w-5 text-primary/40" />
            </div>
            <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-foreground">{r.quote}</blockquote>
            <figcaption className="mt-5 border-t border-border pt-4 text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">{r.author}</span> · {r.kind}
              <span className="block text-xs">
                {r.source} · {r.date}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-5 flex justify-end gap-2">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Depoimento anterior"
          className="rounded-full border border-border bg-card p-2.5 text-foreground transition-colors duration-150 hover:border-primary"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Próximo depoimento"
          className="rounded-full border border-border bg-card p-2.5 text-foreground transition-colors duration-150 hover:border-primary"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

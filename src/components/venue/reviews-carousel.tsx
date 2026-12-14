"use client";

import { useEffect, useRef } from "react";
import { Star } from "lucide-react";
import type { VenueReview } from "@/config/venue";

const SPEED = 0.035; // px por ms
const RESUME_AFTER = 2500;
const MIN_CARDS = 8;

/**
 * Faixa de depoimentos que corre sozinha e em loop. A pessoa pode arrastar
 * para os lados (dedo ou mouse); depois de soltar, a faixa volta a correr.
 */
export function ReviewsCarousel({ items }: { items: VenueReview[] }) {
  const track = useRef<HTMLDivElement>(null);
  const repeat = Math.max(1, Math.ceil(MIN_CARDS / Math.max(items.length, 1)));
  const base = Array.from({ length: repeat }, () => items).flat();
  // Duas cópias idênticas: ao passar da metade, volta ao início sem salto visível.
  const loop = [...base, ...base];

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let pausedUntil = 0;
    let hovering = false;
    let dragging = false;
    let visible = true;
    let last = performance.now();
    let pos = el.scrollLeft;
    let frame = 0;

    // Distância entre o primeiro card e o mesmo card na segunda cópia.
    const period = (): number => {
      const cards = el.children;
      const a = cards[0] as HTMLElement | undefined;
      const b = cards[base.length] as HTMLElement | undefined;
      return a && b ? b.offsetLeft - a.offsetLeft : 0;
    };
    const wrap = (): void => {
      const p = period();
      if (p <= 0) return;
      if (pos >= p) pos -= p;
      if (pos < 0) pos += p;
    };

    const tick = (now: number): void => {
      const dt = Math.min(now - last, 64);
      last = now;
      if (visible && !hovering && !dragging && !reduced.matches && now > pausedUntil) {
        pos += dt * SPEED;
        wrap();
        el.scrollLeft = pos;
      } else if (!dragging) {
        pos = el.scrollLeft;
        wrap();
        if (pos !== el.scrollLeft) el.scrollLeft = pos;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    const hold = (): void => {
      pausedUntil = performance.now() + RESUME_AFTER;
    };

    // Arrastar com o mouse; no toque o navegador já rola nativamente.
    let startX = 0;
    let startScroll = 0;
    const onDown = (e: PointerEvent): void => {
      hold();
      if (e.pointerType !== "mouse") return;
      dragging = true;
      startX = e.clientX;
      startScroll = el.scrollLeft;
      el.setPointerCapture(e.pointerId);
      el.style.cursor = "grabbing";
    };
    const onMove = (e: PointerEvent): void => {
      if (!dragging) return;
      pos = startScroll - (e.clientX - startX);
      wrap();
      el.scrollLeft = pos;
    };
    const onUp = (): void => {
      if (!dragging) return;
      dragging = false;
      el.style.cursor = "";
      hold();
    };
    const onEnter = (): void => {
      hovering = true;
    };
    const onLeave = (): void => {
      hovering = false;
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(el);

    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    el.addEventListener("touchstart", hold, { passive: true });
    el.addEventListener("wheel", hold, { passive: true });
    el.addEventListener("mouseenter", onEnter);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      el.removeEventListener("touchstart", hold);
      el.removeEventListener("wheel", hold);
      el.removeEventListener("mouseenter", onEnter);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [base.length]);

  return (
    <div
      ref={track}
      role="region"
      aria-label="Depoimentos de clientes"
      className="-mx-6 flex cursor-grab select-none gap-4 overflow-x-auto px-6 pb-1 [scrollbar-width:none] sm:-mx-10 sm:px-10 lg:mx-0 lg:px-10 [&::-webkit-scrollbar]:hidden"
    >
      {loop.map((r, i) => (
        <figure
          key={i}
          aria-hidden={i >= items.length || undefined}
          className="flex w-[78vw] max-w-[320px] shrink-0 flex-col rounded-md border border-border bg-card p-5"
        >
          <figcaption className="flex items-center gap-3">
            <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary font-heading text-lg text-primary">
              {r.author.charAt(0)}
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-[15px] font-semibold text-foreground">{r.author}</span>
              <span className="text-xs text-muted-foreground">
                {r.source} · {r.date}
              </span>
            </span>
          </figcaption>
          <span aria-label={`Nota ${r.rating} de 5`} className="mt-4 flex">
            {Array.from({ length: 5 }, (_, s) => (
              <Star
                key={s}
                aria-hidden
                className={`h-4 w-4 ${s < Math.round(r.rating) ? "fill-amber-400 text-amber-400" : "fill-amber-400/25 text-amber-400/25"}`}
              />
            ))}
          </span>
          <blockquote className="mb-4 mt-2.5 line-clamp-6 text-[15px] leading-relaxed text-foreground">{r.quote}</blockquote>
          {r.kind ? (
            <span className="mt-auto self-start rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground">{r.kind}</span>
          ) : null}
        </figure>
      ))}
    </div>
  );
}

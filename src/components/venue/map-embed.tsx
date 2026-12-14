"use client";

import { useEffect, useRef, useState } from "react";
import { MapPin } from "lucide-react";

/**
 * O mapa do Google é pesado. Ele começa a carregar quando a pessoa ainda está
 * a algumas telas de distância, para já estar pronto quando ela chegar.
 */
export function MapEmbed({ src, title }: { src: string; title: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          io.disconnect();
        }
      },
      { rootMargin: "2500px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={box} className="relative aspect-[4/3] w-full overflow-hidden rounded-md border border-border bg-muted">
      {!loaded ? (
        <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-sm text-muted-foreground">
          <MapPin aria-hidden className="h-6 w-6 animate-pulse text-primary motion-reduce:animate-none" />
          Carregando o mapa
        </span>
      ) : null}
      {active ? (
        <iframe
          title={title}
          src={src}
          onLoad={() => setLoaded(true)}
          referrerPolicy="no-referrer-when-downgrade"
          className={`absolute inset-0 h-full w-full transition-opacity duration-200 ${loaded ? "opacity-100" : "opacity-0"}`}
        />
      ) : null}
    </div>
  );
}

"use client";

import Image from "next/image";
import { useRef } from "react";
import { X } from "lucide-react";
import type { VenuePhoto } from "@/config/venue";

/**
 * Foto recortada na página. Ao tocar, abre inteira e centralizada numa
 * janela por cima do site (o <dialog> nativo cuida do foco e do Esc).
 */
export function Photo({
  photo,
  className,
  sizes,
  priority = false,
}: {
  photo: VenuePhoto;
  className: string;
  sizes: string;
  priority?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-label={`Ampliar foto: ${photo.alt}`}
        className={`group relative cursor-zoom-in overflow-hidden rounded-md bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${className}`}
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          priority={priority}
          style={photo.focus ? { objectPosition: photo.focus } : undefined}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
        />
        {photo.label ? (
          <span className="absolute bottom-2 left-2 rounded-sm bg-background/90 px-2 py-1 text-xs font-medium text-foreground">
            {photo.label}
          </span>
        ) : null}
      </button>

      <dialog
        ref={dialog}
        aria-label={photo.alt}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
        className="m-0 h-[100dvh] max-h-none w-screen max-w-none bg-transparent p-0 backdrop:bg-black/90"
      >
        <div
          className="relative flex h-full w-full items-center justify-center p-4 sm:p-10"
          onClick={() => dialog.current?.close()}
        >
          <div className="relative h-full w-full">
            <Image src={photo.src} alt={photo.alt} fill sizes="100vw" className="object-contain" />
          </div>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label="Fechar foto"
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2.5 text-white transition-colors duration-150 hover:bg-white/20"
          >
            <X className="h-6 w-6" />
          </button>
          {photo.label ? (
            <p className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-sm bg-black/60 px-3 py-1.5 text-sm text-white">
              {photo.label}
            </p>
          ) : null}
        </div>
      </dialog>
    </>
  );
}

"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";

/** Abre o menu de compartilhar do celular; no computador, copia o link. */
export function ShareButton({ title, className = "" }: { title: string; className?: string }) {
  const [copied, setCopied] = useState(false);

  const share = async (): Promise<void> => {
    const url = window.location.href.split("#")[0];
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch {
        // A pessoa fechou o menu: nada a fazer.
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copie o link do site:", url);
    }
  };

  return (
    <button
      type="button"
      onClick={share}
      className={`inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 text-sm font-semibold text-foreground transition-colors duration-150 hover:border-primary ${className}`}
    >
      {copied ? <Check aria-hidden className="h-4 w-4 text-primary" /> : <Share2 aria-hidden className="h-4 w-4" />}
      <span aria-live="polite">{copied ? "Link copiado" : "Compartilhar"}</span>
    </button>
  );
}

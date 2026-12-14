"use client";

import type { ReactNode } from "react";

export const QUOTE_EVENT = "venue:quote-type";

/** Leva ao formulário de orçamento já com o tipo de evento marcado. */
export function QuoteLink({ type, className, children }: { type: string; className: string; children: ReactNode }) {
  return (
    <a
      href="#orcamento"
      onClick={() => window.dispatchEvent(new CustomEvent<string>(QUOTE_EVENT, { detail: type }))}
      className={className}
    >
      {children}
    </a>
  );
}

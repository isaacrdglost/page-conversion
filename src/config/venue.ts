import type { ContactConfig, FaqItem, IconName, SeoConfig, ThemeConfig } from "./types";

/**
 * Página de espaço de eventos (chácara, salão, sítio). Layout próprio, com uma
 * seção por tipo de evento e um formulário que monta o pedido de orçamento no
 * WhatsApp do espaço.
 */
export interface VenuePhoto {
  src: string;
  alt: string;
  label?: string;
  /** Ponto de foco no recorte (object-position), ex: "50% 80%". */
  focus?: string;
}

export interface VenueEvent {
  /** Âncora da seção, ex: "casamentos". */
  id: string;
  eyebrow: string;
  title: string;
  text: string;
  highlights: string[];
  photos: VenuePhoto[];
  cta: string;
  /** Tipo que já vem marcado no formulário, igual a um dos quote.types. */
  quoteType: string;
}

export interface VenueReview {
  quote: string;
  author: string;
  /** Tipo de evento, vira o filtro do carrossel: "Casamento", "15 anos"... */
  kind: string;
  rating: number;
  source: string;
  date: string;
}

export interface VenueConfig {
  theme: ThemeConfig;
  seo: SeoConfig;
  contact: ContactConfig;
  facebook?: string;
  logo: { src: string; alt: string; width: number; height: number };
  google: { score: number; count: number; url: string };
  nav: { label: string; href: string }[];
  hero: {
    eyebrow: string;
    title: string;
    text: string;
    cta: string;
    secondaryCta: string;
    photos: VenuePhoto[];
  };
  stats: { value: string; label: string; icon: IconName }[];
  space: {
    eyebrow: string;
    title: string;
    text: string;
    features: { title: string; text: string; icon: IconName }[];
    photos: VenuePhoto[];
  };
  events: VenueEvent[];
  gallery: { eyebrow: string; title: string; photos: VenuePhoto[] };
  steps: { title: string; text: string; icon: IconName }[];
  reviews: {
    title: string;
    items: VenueReview[];
  };
  faq: FaqItem[];
  quote: {
    title: string;
    text: string;
    types: { label: string; icon: IconName }[];
    guests: string[];
    services: string[];
  };
  location: { title: string; text: string };
  footer: { line: string; city: string };
}

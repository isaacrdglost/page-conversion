import type { ContactConfig, FaqItem, SeoConfig, ThemeConfig } from "./types";

/**
 * Página de espaço de eventos (chácara, salão, sítio). Layout próprio, com uma
 * seção por tipo de evento e um formulário que monta o pedido de orçamento no
 * WhatsApp do espaço.
 */
export interface VenuePhoto {
  src: string;
  alt: string;
  label?: string;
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
  /** Valor pré-selecionado no formulário de orçamento. */
  formType: string;
}

export interface VenueConfig {
  theme: ThemeConfig;
  seo: SeoConfig;
  contact: ContactConfig;
  logo: { src: string; alt: string; width: number; height: number };
  nav: { label: string; href: string }[];
  hero: {
    eyebrow: string;
    title: string;
    text: string;
    cta: string;
    secondaryCta: string;
    photos: VenuePhoto[];
    proof: string[];
  };
  space: {
    eyebrow: string;
    title: string;
    text: string;
    features: { title: string; text: string }[];
    photos: VenuePhoto[];
  };
  events: VenueEvent[];
  steps: { title: string; text: string }[];
  reviews: {
    title: string;
    google: { rating: string; count: string; url: string };
    items: { quote: string; author: string; detail: string; source: string }[];
  };
  faq: FaqItem[];
  quote: {
    title: string;
    text: string;
    types: string[];
    services: string[];
  };
  location: { title: string; text: string };
  footer: { line: string; city: string };
}

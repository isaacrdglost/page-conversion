import type { SiteConfig } from "../types";
import { recantoCeuAzul } from "./recanto-ceu-azul";

/**
 * Amostras feitas para um lead específico. Ficam em /amostra/<slug>, fora da home
 * e sem a camada de venda: os botões levam ao WhatsApp do próprio cliente.
 */
export const amostras: Record<string, SiteConfig> = {
  "recanto-ceu-azul": recantoCeuAzul,
};

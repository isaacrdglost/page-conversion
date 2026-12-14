import { Star } from "lucide-react";

/** Estrelas preenchidas na proporção da nota (4,7 = quatro cheias e uma quase cheia). */
export function GoogleRating({
  google,
  className = "",
}: {
  google: { score: number; count: number; url: string };
  className?: string;
}) {
  const fills = [0, 1, 2, 3, 4].map((i) => Math.min(1, Math.max(0, google.score - i)));
  return (
    <a
      href={google.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Nota ${google.score.toLocaleString("pt-BR")} de 5 com ${google.count} avaliações no Google`}
      className={`inline-flex items-center gap-2.5 rounded-full border border-border bg-card px-3.5 py-2 text-sm text-foreground transition-colors duration-150 hover:border-primary ${className}`}
    >
      <span aria-hidden className="flex">
        {fills.map((fill, i) => (
          <span key={i} className="relative h-4 w-4">
            <Star className="absolute inset-0 h-4 w-4 fill-amber-400/25 text-amber-400/25" />
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            </span>
          </span>
        ))}
      </span>
      <span>
        <strong className="font-semibold">{google.count} avaliações</strong> no Google
      </span>
    </a>
  );
}

"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Check } from "lucide-react";
import { WhatsappIcon } from "@/components/icons/whatsapp";
import { DatePicker } from "@/components/venue/date-picker";
import { QUOTE_EVENT } from "@/components/venue/quote-link";

function Chip({
  active,
  onClick,
  children,
  role = "radio",
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
  role?: "radio" | "checkbox";
}) {
  return (
    <button
      type="button"
      role={role}
      aria-checked={active}
      onClick={onClick}
      className={`inline-flex items-center gap-2 min-h-11 rounded-full border px-3.5 py-2 text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 ${
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-card text-foreground hover:border-primary/60"
      }`}
    >
      {children}
    </button>
  );
}

function Group({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <p className="text-sm font-medium text-foreground">{label}</p>
      <div className="mt-2.5 flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

/**
 * Pedido de orçamento: o visitante marca o que o espaço sempre pergunta
 * (data, tipo, pessoas, serviços) e a mensagem chega pronta no WhatsApp.
 */
export function QuoteForm({
  whatsapp,
  types,
  guests,
  services,
}: {
  whatsapp: string;
  types: { label: string; icon: ReactNode }[];
  guests: string[];
  services: string[];
}) {
  const [name, setName] = useState("");
  const [date, setDate] = useState<Date | null>(null);
  const [type, setType] = useState(types[0]?.label ?? "");
  const [people, setPeople] = useState("");
  const [chosen, setChosen] = useState<string[]>([]);

  useEffect(() => {
    const onPick = (e: Event): void => {
      const picked = (e as CustomEvent<string>).detail;
      if (types.some((t) => t.label === picked)) setType(picked);
    };
    window.addEventListener(QUOTE_EVENT, onPick);
    return () => window.removeEventListener(QUOTE_EVENT, onPick);
  }, [types]);

  const toggle = (service: string): void =>
    setChosen((current) =>
      current.includes(service) ? current.filter((s) => s !== service) : [...current, service],
    );

  const submit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const lines = [
      `Olá! Meu nome é ${name.trim()} e vim pelo site. Quero um orçamento.`,
      "",
      `Data do evento: ${date ? date.toLocaleDateString("pt-BR") : "ainda não tenho"}`,
      `Tipo de evento: ${type}`,
      `Número de pessoas: ${people || "a definir"}`,
      `Serviços: ${chosen.length ? chosen.join(", ") : "quero entender as opções"}`,
    ];
    window.open(
      `https://wa.me/${whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <form onSubmit={submit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium text-foreground">
          Seu nome
          <input
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-2.5 w-full rounded-md border border-border bg-card px-3.5 py-3 text-[15px] text-foreground outline-none transition-colors duration-150 hover:border-primary/60 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/25"
          />
        </label>
        <div className="text-sm font-medium text-foreground">
          <p>Data do evento</p>
          <div className="mt-2.5">
            <DatePicker value={date} onChange={setDate} />
          </div>
        </div>
      </div>

      <div role="radiogroup" aria-label="Tipo de evento">
        <Group label="Tipo de evento">
          {types.map((t) => (
            <Chip key={t.label} active={type === t.label} onClick={() => setType(t.label)}>
              {t.icon}
              {t.label}
            </Chip>
          ))}
        </Group>
      </div>

      <div role="radiogroup" aria-label="Número de pessoas">
        <Group label="Número de pessoas">
          {guests.map((g) => (
            <Chip key={g} active={people === g} onClick={() => setPeople(people === g ? "" : g)}>
              {g}
            </Chip>
          ))}
        </Group>
      </div>

      <div role="group" aria-label="O que você quer contratar">
        <Group label="O que você quer contratar">
          {services.map((s) => {
            const active = chosen.includes(s);
            return (
              <Chip key={s} role="checkbox" active={active} onClick={() => toggle(s)}>
                {active ? <Check aria-hidden className="h-4 w-4" /> : null}
                {s}
              </Chip>
            );
          })}
        </Group>
      </div>

      <button
        type="submit"
        className="mt-1 inline-flex items-center justify-center gap-2.5 rounded-md bg-primary px-6 py-4 text-[15px] font-semibold text-primary-foreground transition-colors duration-150 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <WhatsappIcon className="h-5 w-5" />
        Enviar pedido pelo WhatsApp
      </button>
      <p className="-mt-2 text-center text-xs text-muted-foreground">
        A mensagem abre pronta no WhatsApp do espaço. É só enviar.
      </p>
    </form>
  );
}

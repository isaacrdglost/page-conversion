"use client";

import { useState, type FormEvent } from "react";
import { WhatsappIcon } from "@/components/icons/whatsapp";

/**
 * Pedido de orçamento: o visitante preenche o que o espaço sempre pergunta
 * (data, tipo, pessoas, serviços) e a mensagem chega pronta no WhatsApp.
 */
export function QuoteForm({
  whatsapp,
  types,
  services,
}: {
  whatsapp: string;
  types: string[];
  services: string[];
}) {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [type, setType] = useState(types[0] ?? "");
  const [guests, setGuests] = useState("");
  const [chosen, setChosen] = useState<string[]>([]);

  const toggle = (service: string): void =>
    setChosen((current) =>
      current.includes(service) ? current.filter((s) => s !== service) : [...current, service],
    );

  const submit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const when = date ? new Date(`${date}T12:00:00`).toLocaleDateString("pt-BR") : "a definir";
    const lines = [
      `Olá! Meu nome é ${name.trim()} e vim pelo site. Quero um orçamento.`,
      "",
      `Data do evento: ${when}`,
      `Tipo de evento: ${type}`,
      `Número de pessoas: ${guests || "a definir"}`,
      `Serviços: ${chosen.length ? chosen.join(", ") : "quero entender as opções"}`,
    ];
    const href = `https://wa.me/${whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(href, "_blank", "noopener,noreferrer");
  };

  const field =
    "mt-2 w-full rounded-md border border-border bg-card px-3.5 py-3 text-[15px] text-foreground outline-none transition-colors duration-150 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/25";

  return (
    <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
      <label className="text-sm font-medium text-foreground sm:col-span-2">
        Seu nome
        <input
          required
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={field}
        />
      </label>

      <label className="text-sm font-medium text-foreground">
        Data do evento
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={field} />
      </label>

      <label className="text-sm font-medium text-foreground">
        Número de pessoas
        <input
          inputMode="numeric"
          placeholder="Ex: 150"
          value={guests}
          onChange={(e) => setGuests(e.target.value.replace(/\D/g, ""))}
          className={field}
        />
      </label>

      <label className="text-sm font-medium text-foreground sm:col-span-2">
        Tipo de evento
        <select value={type} onChange={(e) => setType(e.target.value)} className={field}>
          {types.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>

      <fieldset className="sm:col-span-2">
        <legend className="text-sm font-medium text-foreground">O que você quer contratar</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {services.map((service) => {
            const active = chosen.includes(service);
            return (
              <label
                key={service}
                className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors duration-150 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary/30 ${
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-foreground hover:border-primary/60"
                }`}
              >
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={active}
                  onChange={() => toggle(service)}
                />
                {service}
              </label>
            );
          })}
        </div>
      </fieldset>

      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2.5 rounded-md bg-primary px-6 py-4 text-[15px] font-semibold text-primary-foreground transition-colors duration-150 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:col-span-2"
      >
        <WhatsappIcon className="h-5 w-5" />
        Enviar pedido pelo WhatsApp
      </button>
      <p className="text-center text-xs text-muted-foreground sm:col-span-2">
        A mensagem abre pronta no WhatsApp do espaço. É só enviar.
      </p>
    </form>
  );
}

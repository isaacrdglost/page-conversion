"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";

const WEEKDAYS = ["D", "S", "T", "Q", "Q", "S", "S"];
const monthLabel = (d: Date): string =>
  d.toLocaleDateString("pt-BR", { month: "long", year: "numeric" });

function startOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

/** Calendário do próprio site, no lugar do seletor de data do navegador. */
export function DatePicker({
  value,
  onChange,
}: {
  value: Date | null;
  onChange: (date: Date | null) => void;
}) {
  const [open, setOpen] = useState(false);
  const [month, setMonth] = useState<Date>(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const root = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent): void => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const today = startOfDay(new Date());
  const firstWeekday = month.getDay();
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const cells: (Date | null)[] = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1)),
  ];
  const canGoBack = month > new Date(today.getFullYear(), today.getMonth(), 1);
  const shift = (n: number): void => setMonth(new Date(month.getFullYear(), month.getMonth() + n, 1));

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-3 rounded-md border border-border bg-card px-3.5 py-3 text-left text-[15px] text-foreground transition-colors duration-150 hover:border-primary/60 focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
      >
        <span className={value ? "" : "text-muted-foreground"}>
          {value
            ? value.toLocaleDateString("pt-BR", { weekday: "short", day: "numeric", month: "long", year: "numeric" })
            : "Escolher data"}
        </span>
        <CalendarDays aria-hidden className="h-5 w-5 text-primary" />
      </button>

      {open ? (
        <div
          id={panelId}
          role="dialog"
          aria-label="Escolher a data do evento"
          className="absolute left-0 z-30 mt-2 w-full min-w-[280px] max-w-[340px] rounded-md border border-border bg-card p-4 shadow-lg shadow-black/10"
        >
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => shift(-1)}
              disabled={!canGoBack}
              aria-label="Mês anterior"
              className="rounded-md p-1.5 text-foreground transition-colors duration-150 hover:bg-muted disabled:opacity-30"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <p className="text-sm font-semibold capitalize text-foreground">{monthLabel(month)}</p>
            <button
              type="button"
              onClick={() => shift(1)}
              aria-label="Próximo mês"
              className="rounded-md p-1.5 text-foreground transition-colors duration-150 hover:bg-muted"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-3 grid grid-cols-7 gap-1 text-center text-xs font-medium text-muted-foreground">
            {WEEKDAYS.map((d, i) => (
              <span key={i} aria-hidden>
                {d}
              </span>
            ))}
          </div>
          <div className="mt-1 grid grid-cols-7 gap-1">
            {cells.map((day, i) => {
              if (!day) return <span key={i} />;
              const past = day < today;
              const selected = value?.getTime() === day.getTime();
              const weekend = day.getDay() === 0 || day.getDay() === 6;
              return (
                <button
                  key={i}
                  type="button"
                  disabled={past}
                  aria-pressed={selected}
                  aria-label={day.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" })}
                  onClick={() => {
                    onChange(day);
                    setOpen(false);
                  }}
                  className={`aspect-square rounded-md text-sm transition-colors duration-150 disabled:text-muted-foreground/40 ${
                    selected
                      ? "bg-primary font-semibold text-primary-foreground"
                      : `hover:bg-muted ${weekend ? "font-semibold text-primary" : "text-foreground"}`
                  }`}
                >
                  {day.getDate()}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => {
              onChange(null);
              setOpen(false);
            }}
            className="mt-3 w-full rounded-md border border-border py-2 text-sm text-muted-foreground transition-colors duration-150 hover:border-primary/60 hover:text-foreground"
          >
            Ainda não tenho a data
          </button>
        </div>
      ) : null}
    </div>
  );
}

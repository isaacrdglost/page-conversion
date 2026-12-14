import Image from "next/image";
import { ThemeInjector } from "@/components/theme-injector";
import { WhatsAppFloat } from "@/components/ui/whatsapp-float";
import { WhatsappIcon } from "@/components/icons/whatsapp";
import { InstagramIcon } from "@/components/icons/instagram";
import { QuoteForm } from "@/components/venue/quote-form";
import type { VenueConfig, VenueEvent, VenuePhoto } from "@/config/venue";

const waLink = (phone: string, message: string): string =>
  `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

const eventMessage = (type: string): string =>
  `Olá! Vim pelo site e quero um orçamento de ${type.toLowerCase()}.\n\nData do evento: \nNúmero de pessoas: \nServiços que quero contratar: `;

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{children}</p>
  );
}

function Title({ children, className = "" }: { children: string; className?: string }) {
  return (
    <h2
      className={`font-heading text-4xl font-medium leading-[1.05] text-foreground sm:text-5xl ${className}`}
    >
      {children}
    </h2>
  );
}

function Photo({ photo, className, sizes }: { photo: VenuePhoto; className: string; sizes: string }) {
  return (
    <figure className={`relative overflow-hidden rounded-md bg-muted ${className}`}>
      <Image src={photo.src} alt={photo.alt} fill sizes={sizes} className="object-cover" />
      {photo.label ? (
        <figcaption className="absolute bottom-2 left-2 rounded-sm bg-background/90 px-2 py-1 text-xs font-medium text-foreground">
          {photo.label}
        </figcaption>
      ) : null}
    </figure>
  );
}

function EventSection({ event, phone, flip }: { event: VenueEvent; phone: string; flip: boolean }) {
  const [main, ...rest] = event.photos;
  return (
    <section id={event.id} className="scroll-mt-20 py-16 sm:py-24">
      <div className="container-px grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className={`grid grid-cols-2 gap-3 ${flip ? "lg:order-2" : ""}`}>
          {main ? (
            <Photo photo={main} sizes="(min-width: 1024px) 30vw, 90vw" className="col-span-2 aspect-[4/3]" />
          ) : null}
          {rest.slice(0, 2).map((photo) => (
            <Photo key={photo.src} photo={photo} sizes="(min-width: 1024px) 15vw, 45vw" className="aspect-square" />
          ))}
        </div>
        <div>
          <Eyebrow>{event.eyebrow}</Eyebrow>
          <Title className="mt-3">{event.title}</Title>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground">{event.text}</p>
          <ul className="mt-6 grid gap-3">
            {event.highlights.map((item) => (
              <li key={item} className="flex gap-3 text-[15px] text-foreground">
                <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                {item}
              </li>
            ))}
          </ul>
          <a
            href={waLink(phone, eventMessage(event.formType))}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-md border border-primary px-5 py-3 text-sm font-semibold text-primary transition-colors duration-150 hover:bg-primary hover:text-primary-foreground"
          >
            <WhatsappIcon className="h-4 w-4" />
            {event.cta}
          </a>
        </div>
      </div>
    </section>
  );
}

export function VenueTemplate({ config: c, year }: { config: VenueConfig; year: number }) {
  const phone = c.contact.whatsapp;
  const [heroMain, heroTop, heroBottom] = c.hero.photos;

  return (
    <>
      <ThemeInjector theme={c.theme} />

      <header className="sticky top-0 z-40 border-b border-border bg-background/95">
        <div className="container-px flex h-16 items-center justify-between gap-6 sm:h-20">
          <a href="#topo" aria-label={c.logo.alt} className="shrink-0">
            <Image src={c.logo.src} alt={c.logo.alt} width={c.logo.width} height={c.logo.height} priority unoptimized className="h-10 w-auto sm:h-12" />
          </a>
          <nav aria-label="Seções" className="hidden items-center gap-7 lg:flex">
            {c.nav.map((link) => (
              <a key={link.href} href={link.href} className="text-sm font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground">
                {link.label}
              </a>
            ))}
          </nav>
          <a href="#orcamento" className="rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors duration-150 hover:bg-primary/90">
            Pedir orçamento
          </a>
        </div>
      </header>

      <main id="topo">
        <section className="py-12 sm:py-20">
          <div className="container-px grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
            <div>
              <Eyebrow>{c.hero.eyebrow}</Eyebrow>
              <h1 className="mt-4 font-heading text-5xl font-medium leading-[1.02] text-foreground sm:text-6xl lg:text-7xl">
                {c.hero.title}
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{c.hero.text}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#orcamento" className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-4 text-[15px] font-semibold text-primary-foreground transition-colors duration-150 hover:bg-primary/90">
                  {c.hero.cta}
                </a>
                <a href="#espaco" className="inline-flex items-center rounded-md border border-border px-6 py-4 text-[15px] font-semibold text-foreground transition-colors duration-150 hover:border-primary">
                  {c.hero.secondaryCta}
                </a>
              </div>
              <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-6">
                {c.hero.proof.map((item) => (
                  <li key={item} className="text-sm font-medium text-foreground">{item}</li>
                ))}
              </ul>
            </div>
            <div className="grid h-[440px] grid-cols-[1.25fr_1fr] grid-rows-2 gap-3 sm:h-[560px]">
              {heroMain ? <Photo photo={heroMain} sizes="(min-width: 1024px) 28vw, 55vw" className="row-span-2 h-full" /> : null}
              {heroTop ? <Photo photo={heroTop} sizes="(min-width: 1024px) 20vw, 40vw" className="h-full" /> : null}
              {heroBottom ? <Photo photo={heroBottom} sizes="(min-width: 1024px) 20vw, 40vw" className="h-full" /> : null}
            </div>
          </div>
        </section>

        <section id="espaco" className="scroll-mt-20 bg-muted py-16 sm:py-24">
          <div className="container-px">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
              <div>
                <Eyebrow>{c.space.eyebrow}</Eyebrow>
                <Title className="mt-3">{c.space.title}</Title>
                <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground">{c.space.text}</p>
              </div>
              <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
                {c.space.features.map((f) => (
                  <div key={f.title} className="border-t border-border pt-4">
                    <dt className="text-[15px] font-semibold text-foreground">{f.title}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{f.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4">
              {c.space.photos.map((photo, i) => (
                <Photo
                  key={photo.src}
                  photo={photo}
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className={i === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-square"}
                />
              ))}
            </div>
          </div>
        </section>

        {c.events.map((event, i) => (
          <EventSection key={event.id} event={event} phone={phone} flip={i % 2 === 1} />
        ))}

        <section className="border-y border-border bg-muted py-16 sm:py-20">
          <div className="container-px">
            <Eyebrow>Como funciona</Eyebrow>
            <ol className="mt-8 grid gap-8 md:grid-cols-3">
              {c.steps.map((step, i) => (
                <li key={step.title}>
                  <span className="font-heading text-5xl text-primary">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 text-lg font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="avaliacoes" className="scroll-mt-20 py-16 sm:py-24">
          <div className="container-px">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <Title>{c.reviews.title}</Title>
              <a href={c.reviews.google.url} target="_blank" rel="noopener noreferrer" className="rounded-md border border-border px-4 py-3 text-sm text-foreground transition-colors duration-150 hover:border-primary">
                <span className="font-semibold">{c.reviews.google.rating}</span> no Google · {c.reviews.google.count}
              </a>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {c.reviews.items.map((r) => (
                <figure key={r.author} className="flex flex-col rounded-md border border-border bg-card p-6">
                  <blockquote className="font-heading text-2xl leading-snug text-foreground">“{r.quote}”</blockquote>
                  <figcaption className="mt-6 text-sm text-muted-foreground">
                    <span className="font-semibold text-foreground">{r.author}</span> · {r.detail}
                    <span className="block text-xs">{r.source}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="duvidas" className="scroll-mt-20 bg-muted py-16 sm:py-24">
          <div className="container-px grid gap-10 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <Eyebrow>Dúvidas</Eyebrow>
              <Title className="mt-3">Antes de reservar</Title>
            </div>
            <div className="divide-y divide-border border-y border-border">
              {c.faq.map((item) => (
                <details key={item.question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-semibold text-foreground">
                    {item.question}
                    <span aria-hidden className="text-xl text-primary transition-transform duration-150 group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="orcamento" className="scroll-mt-20 bg-surface-dark py-16 sm:py-24">
          <div className="container-px grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-surface-dark-muted">Orçamento</p>
              <h2 className="mt-3 font-heading text-4xl font-medium leading-[1.05] text-surface-dark-foreground sm:text-5xl">
                {c.quote.title}
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-surface-dark-muted">{c.quote.text}</p>
            </div>
            <div className="rounded-md bg-background p-6 sm:p-8">
              <QuoteForm whatsapp={phone} types={c.quote.types} services={c.quote.services} />
            </div>
          </div>
        </section>

        <section id="localizacao" className="scroll-mt-20 py-16 sm:py-24">
          <div className="container-px grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <Eyebrow>Localização</Eyebrow>
              <Title className="mt-3">{c.location.title}</Title>
              <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">{c.location.text}</p>
              <p className="mt-6 text-[15px] font-medium text-foreground">{c.contact.address}</p>
              <p className="mt-1 text-[15px] text-muted-foreground">WhatsApp {c.contact.phoneDisplay}</p>
            </div>
            {c.contact.mapEmbedUrl ? (
              <iframe
                title={`Mapa: ${c.contact.address ?? ""}`}
                src={c.contact.mapEmbedUrl}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-md border border-border"
              />
            ) : null}
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-10">
        <div className="container-px flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <Image src={c.logo.src} alt={c.logo.alt} width={c.logo.width} height={c.logo.height} unoptimized className="h-10 w-auto" />
            <p className="mt-3 text-sm text-muted-foreground">{c.footer.line}</p>
          </div>
          <div className="flex items-center gap-3">
            {c.contact.instagram ? (
              <a href={c.contact.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="rounded-full border border-border p-2.5 text-foreground transition-colors duration-150 hover:border-primary">
                <InstagramIcon className="h-5 w-5" />
              </a>
            ) : null}
            <p className="text-sm text-muted-foreground">© {year} · {c.footer.city}</p>
          </div>
        </div>
      </footer>

      <WhatsAppFloat href={waLink(phone, c.contact.whatsappMessage)} />
    </>
  );
}

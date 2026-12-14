import Image from "next/image";
import { ArrowRight, MapPin, Plus, Quote } from "lucide-react";
import { ThemeInjector } from "@/components/theme-injector";
import { WhatsAppFloat } from "@/components/ui/whatsapp-float";
import { WhatsappIcon } from "@/components/icons/whatsapp";
import { InstagramIcon } from "@/components/icons/instagram";
import { CountUp } from "@/components/ui/count-up";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/lib/icons";
import { QuoteForm } from "@/components/venue/quote-form";
import { GoogleRating } from "@/components/venue/google-rating";
import { MotionRoot } from "@/components/venue/motion-root";
import type { VenueConfig, VenueEvent, VenuePhoto } from "@/config/venue";

/** Conteúdo um pouco mais estreito que o padrão, para centralizar a leitura. */
const WRAP = "mx-auto w-full max-w-[1080px] px-6 sm:px-10";
/** No desktop cada seção ocupa no máximo uma tela. */
const SCREEN = "lg:flex lg:min-h-[calc(100svh-4rem)] lg:items-center";

const waLink = (phone: string, message: string): string =>
  `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

const eventMessage = (type: string): string =>
  `Olá! Vim pelo site e quero um orçamento de ${type}.\n\nData do evento: \nNúmero de pessoas: \nServiços que quero contratar: `;

function Eyebrow({ children, dark = false }: { children: string; dark?: boolean }) {
  return (
    <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${dark ? "text-surface-dark-muted" : "text-primary"}`}>
      {children}
    </p>
  );
}

function Title({ children, className = "" }: { children: string; className?: string }) {
  return (
    <h2 className={`font-heading text-[2.25rem] font-medium leading-[1.05] text-foreground sm:text-5xl ${className}`}>
      {children}
    </h2>
  );
}

function Photo({
  photo,
  className,
  sizes,
  priority = false,
}: {
  photo: VenuePhoto;
  className: string;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <figure className={`group relative overflow-hidden rounded-md bg-muted ${className}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        priority={priority}
        style={photo.focus ? { objectPosition: photo.focus } : undefined}
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
      />
      {photo.label ? (
        <figcaption className="absolute bottom-2 left-2 rounded-sm bg-background/90 px-2 py-1 text-xs font-medium text-foreground">
          {photo.label}
        </figcaption>
      ) : null}
    </figure>
  );
}

/** No celular as fotos viram uma faixa que desliza com o dedo. */
function PhotoRail({ photos, label }: { photos: VenuePhoto[]; label: string }) {
  return (
    <div
      role="region"
      aria-label={label}
      tabIndex={0}
      className="-mx-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-6 pb-1 [scrollbar-width:none] focus-visible:outline-none sm:-mx-10 sm:px-10 lg:hidden"
    >
      {photos.map((photo) => (
        <Photo key={photo.src} photo={photo} sizes="80vw" className="h-56 w-[78%] shrink-0 snap-center sm:h-72 sm:w-[46%]" />
      ))}
    </div>
  );
}

function Highlights({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-[15px] text-foreground">
          <span aria-hidden className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
            <Icon name="Check" size={13} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

function EventSection({ event, phone, flip }: { event: VenueEvent; phone: string; flip: boolean }) {
  const [main, ...rest] = event.photos;
  return (
    <section id={event.id} className={`scroll-mt-16 py-14 sm:py-20 ${SCREEN}`}>
      <div className={`${WRAP} grid items-center gap-8 lg:grid-cols-2 lg:gap-14`}>
        <Reveal
          direction={flip ? "left" : "right"}
          className={`hidden h-[min(64svh,540px)] grid-cols-[1.4fr_1fr] grid-rows-2 gap-3 lg:grid ${flip ? "lg:order-2" : ""}`}
        >
          {main ? <Photo photo={main} sizes="30vw" className="row-span-2" /> : null}
          {rest.slice(0, 2).map((photo) => (
            <Photo key={photo.src} photo={photo} sizes="20vw" className="h-full" />
          ))}
        </Reveal>
        <div className="grid gap-6">
          <Reveal>
            <Eyebrow>{event.eyebrow}</Eyebrow>
            <Title className="mt-3">{event.title}</Title>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-muted-foreground sm:text-base">{event.text}</p>
          </Reveal>
          <PhotoRail photos={event.photos} label={`Fotos: ${event.eyebrow}`} />
          <Reveal delay={0.1}>
            <Highlights items={event.highlights} />
            <a
              href={waLink(phone, eventMessage(event.formType))}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-7 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3.5 text-sm font-semibold text-primary-foreground transition-colors duration-150 hover:bg-primary/90"
            >
              <WhatsappIcon className="h-4 w-4" />
              {event.cta}
              <ArrowRight aria-hidden className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function VenueTemplate({ config: c, year }: { config: VenueConfig; year: number }) {
  const phone = c.contact.whatsapp;
  const [heroMain, heroTop, heroBottom] = c.hero.photos;
  const railPhotos = [...c.hero.photos, ...c.space.photos];

  return (
    <MotionRoot>
      <ThemeInjector theme={c.theme} />

      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className={`${WRAP} flex h-16 items-center justify-between gap-6`}>
          <a href="#topo" aria-label={c.logo.alt} className="shrink-0">
            <Image src={c.logo.src} alt={c.logo.alt} width={c.logo.width} height={c.logo.height} priority unoptimized className="h-10 w-auto" />
          </a>
          <nav aria-label="Seções" className="hidden items-center gap-6 lg:flex">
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
        {/* Abertura: cabe na tela e deixa à mostra o começo da faixa de números. */}
        <section className="flex min-h-[calc(100svh-4rem-3.5rem)] flex-col justify-center gap-7 overflow-hidden py-7 lg:h-[calc(100svh-4rem-3.5rem)] lg:min-h-[520px] lg:py-10">
          <div className={`${WRAP} grid items-center gap-10 lg:h-full lg:grid-cols-[1.05fr_1fr]`}>
            <div>
              <Reveal>
                <Eyebrow>{c.hero.eyebrow}</Eyebrow>
                <h1 className="mt-3 font-heading text-[2.6rem] font-medium leading-[1] text-foreground sm:text-6xl lg:text-[4.1rem]">
                  {c.hero.title}
                </h1>
                <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted-foreground sm:text-lg">{c.hero.text}</p>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="mt-6 flex gap-2.5 sm:gap-3">
                  <a href="#orcamento" className="inline-flex flex-1 items-center justify-center rounded-md bg-primary px-4 py-3.5 text-[15px] font-semibold text-primary-foreground transition-colors duration-150 hover:bg-primary/90 sm:flex-none sm:px-6">
                    {c.hero.cta}
                  </a>
                  <a href="#espaco" className="inline-flex flex-1 items-center justify-center rounded-md border border-border bg-card px-4 py-3.5 text-[15px] font-semibold text-foreground transition-colors duration-150 hover:border-primary sm:flex-none sm:px-6">
                    {c.hero.secondaryCta}
                  </a>
                </div>
                <GoogleRating google={c.google} className="mt-5" />
              </Reveal>
            </div>
            <Reveal direction="left" className="hidden h-full max-h-[600px] grid-cols-[1.25fr_1fr] grid-rows-2 gap-3 lg:grid">
              {heroMain ? <Photo photo={heroMain} priority sizes="28vw" className="row-span-2" /> : null}
              {heroTop ? <Photo photo={heroTop} priority sizes="20vw" className="h-full" /> : null}
              {heroBottom ? <Photo photo={heroBottom} sizes="20vw" className="h-full" /> : null}
            </Reveal>
          </div>
          {/* Faixa de fotos em movimento, só no celular. */}
          <div aria-hidden className="overflow-hidden lg:hidden">
            <div className="venue-marquee flex w-max gap-3">
              {[...railPhotos, ...railPhotos].map((photo, i) => (
                <div key={i} className="relative h-32 w-28 shrink-0 overflow-hidden rounded-md sm:h-40 sm:w-36">
                  <Image src={photo.src} alt="" fill sizes="144px" className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-label="Números" className="border-y border-border bg-muted">
          <ul className={`${WRAP} grid grid-cols-2 gap-y-6 py-7 sm:grid-cols-4`}>
            {c.stats.map((s) => (
              <li key={s.label} className="flex items-center gap-3">
                <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-background text-primary">
                  <Icon name={s.icon} size={18} />
                </span>
                <span>
                  <CountUp value={s.value} className="block font-heading text-3xl leading-none text-foreground" />
                  <span className="text-xs text-muted-foreground">{s.label}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section id="espaco" className={`scroll-mt-16 py-14 sm:py-20 ${SCREEN}`}>
          <div className={`${WRAP} grid items-center gap-8 lg:grid-cols-2 lg:gap-14`}>
            <div>
              <Reveal>
                <Eyebrow>{c.space.eyebrow}</Eyebrow>
                <Title className="mt-3">{c.space.title}</Title>
                <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-muted-foreground sm:text-base">{c.space.text}</p>
              </Reveal>
              <dl className="mt-7 grid grid-cols-2 gap-x-5 gap-y-5">
                {c.space.features.map((f, i) => (
                  <Reveal key={f.title} delay={0.04 * i} className="flex gap-3">
                    <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                      <Icon name={f.icon} size={17} />
                    </span>
                    <div>
                      <dt className="text-sm font-semibold text-foreground">{f.title}</dt>
                      <dd className="mt-0.5 text-[13px] leading-snug text-muted-foreground">{f.text}</dd>
                    </div>
                  </Reveal>
                ))}
              </dl>
            </div>
            <PhotoRail photos={c.space.photos} label="Fotos do espaço" />
            <Reveal direction="left" className="hidden h-[min(66svh,560px)] grid-cols-2 grid-rows-3 gap-3 lg:grid">
              {c.space.photos.slice(0, 5).map((photo, i) => (
                <Photo key={photo.src} photo={photo} sizes="22vw" className={i === 0 ? "row-span-2" : "h-full"} />
              ))}
            </Reveal>
          </div>
        </section>

        {c.events.map((event, i) => (
          <div key={event.id} className={i % 2 === 0 ? "bg-muted" : ""}>
            <EventSection event={event} phone={phone} flip={i % 2 === 1} />
          </div>
        ))}

        <section className="py-14 sm:py-20">
          <div className={WRAP}>
            <Reveal>
              <Eyebrow>Como funciona</Eyebrow>
              <Title className="mt-3">Da primeira mensagem à festa</Title>
            </Reveal>
            <ol className="mt-9 grid gap-7 md:grid-cols-3">
              {c.steps.map((step, i) => (
                <Reveal as="li" key={step.title} delay={0.08 * i}>
                  <div className="flex items-center gap-3">
                    <span aria-hidden className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <Icon name={step.icon} size={19} />
                    </span>
                    <span className="font-heading text-2xl text-primary">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <section id="avaliacoes" className="scroll-mt-16 bg-muted py-14 sm:py-20">
          <div className={WRAP}>
            <Reveal className="flex flex-wrap items-end justify-between gap-5">
              <Title>{c.reviews.title}</Title>
              <GoogleRating google={c.google} />
            </Reveal>
            <div className="-mx-6 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-1 [scrollbar-width:none] sm:-mx-10 sm:px-10 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
              {c.reviews.items.map((r, i) => (
                <Reveal key={r.author} delay={0.08 * i} className="w-[82%] shrink-0 snap-center md:w-auto">
                  <figure className="flex h-full flex-col rounded-md border border-border bg-card p-6">
                    <Quote aria-hidden className="h-6 w-6 text-primary/40" />
                    <blockquote className="mt-3 flex-1 font-heading text-2xl leading-snug text-foreground">{r.quote}</blockquote>
                    <figcaption className="mt-5 text-sm text-muted-foreground">
                      <span className="font-semibold text-foreground">{r.author}</span> · {r.detail}
                      <span className="block text-xs">{r.source}</span>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="duvidas" className="scroll-mt-16 py-14 sm:py-20">
          <div className={`${WRAP} grid gap-8 lg:grid-cols-[1fr_1.5fr]`}>
            <Reveal>
              <Eyebrow>Dúvidas</Eyebrow>
              <Title className="mt-3">Antes de reservar</Title>
            </Reveal>
            <Reveal delay={0.1} className="divide-y divide-border border-y border-border">
              {c.faq.map((item) => (
                <details key={item.question} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-semibold text-foreground sm:text-base [&::-webkit-details-marker]:hidden">
                    {item.question}
                    <Plus aria-hidden className="h-5 w-5 shrink-0 text-primary transition-transform duration-200 group-open:rotate-45" />
                  </summary>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">{item.answer}</p>
                </details>
              ))}
            </Reveal>
          </div>
        </section>

        <section id="orcamento" className="scroll-mt-16 bg-surface-dark py-14 sm:py-20">
          <div className={`${WRAP} grid gap-8 lg:grid-cols-[0.85fr_1.2fr] lg:gap-14`}>
            <Reveal>
              <Eyebrow dark>Orçamento</Eyebrow>
              <h2 className="mt-3 font-heading text-[2.25rem] font-medium leading-[1.05] text-surface-dark-foreground sm:text-5xl">
                {c.quote.title}
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-surface-dark-muted sm:text-base">{c.quote.text}</p>
            </Reveal>
            <Reveal delay={0.1} className="rounded-md bg-background p-5 sm:p-8">
              <QuoteForm
                whatsapp={phone}
                types={c.quote.types.map((t) => ({ label: t.label, icon: <Icon name={t.icon} size={16} /> }))}
                guests={c.quote.guests}
                services={c.quote.services}
              />
            </Reveal>
          </div>
        </section>

        <section id="localizacao" className="scroll-mt-16 py-14 sm:py-20">
          <div className={`${WRAP} grid gap-8 lg:grid-cols-2 lg:items-center`}>
            <Reveal>
              <Eyebrow>Localização</Eyebrow>
              <Title className="mt-3">{c.location.title}</Title>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted-foreground sm:text-base">{c.location.text}</p>
              <p className="mt-5 flex gap-2 text-[15px] font-medium text-foreground">
                <MapPin aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                {c.contact.address}
              </p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.contact.address ?? "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 text-sm font-semibold text-foreground transition-colors duration-150 hover:border-primary"
              >
                Como chegar
                <ArrowRight aria-hidden className="h-4 w-4" />
              </a>
            </Reveal>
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

      <footer className="border-t border-border py-9">
        <div className={`${WRAP} flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center`}>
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
    </MotionRoot>
  );
}

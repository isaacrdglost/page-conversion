import Image from "next/image";
import { ArrowRight, ChevronRight, MapPin, Plus, Star } from "lucide-react";
import { ThemeInjector } from "@/components/theme-injector";
import { WhatsAppFloat } from "@/components/ui/whatsapp-float";
import { InstagramIcon } from "@/components/icons/instagram";
import { CountUp } from "@/components/ui/count-up";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/lib/icons";
import { QuoteForm } from "@/components/venue/quote-form";
import { GoogleRating } from "@/components/venue/google-rating";
import { MotionRoot } from "@/components/venue/motion-root";
import { Photo } from "@/components/venue/photo";
import { ReviewsCarousel } from "@/components/venue/reviews-carousel";
import { QuoteLink } from "@/components/venue/quote-link";
import { ShareButton } from "@/components/venue/share-button";
import { MapEmbed } from "@/components/venue/map-embed";
import type { VenueConfig, VenueEvent, VenuePhoto } from "@/config/venue";

/** Conteúdo um pouco mais estreito que o padrão, para centralizar a leitura. */
const WRAP = "mx-auto w-full max-w-[1080px] px-6 sm:px-10";
/** No desktop cada seção ocupa no máximo uma tela. */
const SCREEN = "lg:flex lg:min-h-[calc(100svh-4rem)] lg:items-center";

const waLink = (phone: string, message: string): string =>
  `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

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

function StatItem({ stat }: { stat: VenueConfig["stats"][number] }) {
  return (
    <li className="flex items-center gap-3">
      <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-background text-primary">
        <Icon name={stat.icon} size={18} />
      </span>
      <span>
        <CountUp value={stat.value} className="block font-heading text-3xl leading-none text-foreground" />
        <span className="whitespace-nowrap text-xs text-muted-foreground">{stat.label}</span>
      </span>
    </li>
  );
}

/** Passos lado a lado, ligados por uma trilha com setas. */
function StepsTrail({ steps }: { steps: VenueConfig["steps"] }) {
  return (
    <ol className="mx-auto mt-9 grid max-w-[880px] grid-cols-3">
      {steps.map((step, i) => (
        <Reveal as="li" key={step.title} delay={0.08 * i} className="relative flex flex-col items-center px-1 text-center sm:px-5">
          {i < steps.length - 1 ? (
            <span aria-hidden className="absolute left-[calc(50%+1.75rem)] right-[calc(-50%+1.75rem)] top-6 border-t border-dashed border-primary/40">
              <span className="absolute left-1/2 top-0 flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-background text-primary">
                <ChevronRight className="h-4 w-4" />
              </span>
            </span>
          ) : null}
          <span aria-hidden className="relative flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Icon name={step.icon} size={20} />
            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full border border-background bg-secondary text-[11px] font-semibold text-primary">
              {i + 1}
            </span>
          </span>
          <h3 className="mt-3 font-sans text-[13px] font-semibold leading-tight text-foreground sm:text-lg">{step.title}</h3>
          <p className="mt-1.5 hidden text-sm leading-relaxed text-muted-foreground sm:block">{step.text}</p>
        </Reveal>
      ))}
    </ol>
  );
}

function EventSection({ event, flip }: { event: VenueEvent; flip: boolean }) {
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
            <QuoteLink
              type={event.quoteType}
              className="group mt-7 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3.5 text-sm font-semibold text-primary-foreground transition-colors duration-150 hover:bg-primary/90"
            >
              {event.cta}
              <ArrowRight aria-hidden className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </QuoteLink>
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

      <header data-native-cursor className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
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
          {/* Celular: números parados, empilhados em coluna. */}
          <ul className={`${WRAP} grid grid-cols-3 gap-2 py-5 sm:hidden`}>
            {c.stats.map((s) => (
              <li key={s.label} className="flex flex-col items-center text-center">
                <span aria-hidden className="text-primary">
                  <Icon name={s.icon} size={16} />
                </span>
                <CountUp value={s.value} className="mt-1.5 block font-heading text-[1.75rem] leading-none text-foreground" />
                <span className="mt-1 text-[11px] leading-tight text-muted-foreground">{s.label}</span>
              </li>
            ))}
          </ul>
          <ul className={`${WRAP} hidden grid-cols-3 py-7 sm:grid`}>
            {c.stats.map((s) => (
              <StatItem key={s.label} stat={s} />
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
            <EventSection event={event} flip={i % 2 === 1} />
          </div>
        ))}

        <section id="galeria" className={`scroll-mt-16 py-14 sm:py-20 ${SCREEN}`}>
          <div className={WRAP}>
            <Reveal>
              <Eyebrow>{c.gallery.eyebrow}</Eyebrow>
              <Title className="mt-3">{c.gallery.title}</Title>
            </Reveal>
            <Reveal delay={0.1} className="mt-8 grid grid-flow-dense grid-cols-3 gap-2 sm:gap-3 lg:h-[min(62svh,560px)] lg:grid-cols-6 lg:grid-rows-3">
              {c.gallery.photos.map((photo, i) => (
                <Photo
                  key={photo.src}
                  photo={photo}
                  sizes="(min-width: 1024px) 18vw, 33vw"
                  className={i === 0 || i === 7 ? "col-span-2 row-span-2 aspect-square lg:aspect-auto lg:h-full" : "aspect-square lg:aspect-auto lg:h-full"}
                />
              ))}
            </Reveal>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className={WRAP}>
            <Reveal className="text-center">
              <Eyebrow>Como funciona</Eyebrow>
              <Title className="mt-3">Da primeira mensagem à festa</Title>
            </Reveal>
            <StepsTrail steps={c.steps} />
          </div>
        </section>

        <section id="avaliacoes" className="scroll-mt-16 overflow-x-clip bg-muted py-14 sm:py-20">
          <div className={WRAP}>
            <Reveal className="flex flex-wrap items-end justify-between gap-5">
              <Title>{c.reviews.title}</Title>
              <GoogleRating google={c.google} />
            </Reveal>
            <div className="mt-8 lg:relative lg:left-1/2 lg:w-screen lg:-translate-x-1/2">
              <ReviewsCarousel items={c.reviews.items} />
            </div>
            <a
              href={c.google.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-md border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground transition-colors duration-150 hover:border-primary"
            >
              <Star aria-hidden className="h-4 w-4 fill-amber-400 text-amber-400" />
              Avaliar no Google
            </a>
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
                <details key={item.question} className="group">
                  <summary className="flex min-h-12 cursor-pointer py-4 list-none items-center justify-between gap-4 text-[15px] font-semibold text-foreground sm:text-base [&::-webkit-details-marker]:hidden">
                    {item.question}
                    <Plus aria-hidden className="h-5 w-5 shrink-0 text-primary transition-transform duration-200 group-open:rotate-45" />
                  </summary>
                  <p className="-mt-1 pb-4 text-[15px] leading-relaxed text-muted-foreground">{item.answer}</p>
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
              <div className="mt-5 flex flex-wrap gap-2">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.contact.address ?? "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 text-sm font-semibold text-foreground transition-colors duration-150 hover:border-primary"
              >
                Como chegar
                <ArrowRight aria-hidden className="h-4 w-4" />
              </a>
              <ShareButton title={c.seo.title} />
              </div>
            </Reveal>
            {c.contact.mapEmbedUrl ? <MapEmbed src={c.contact.mapEmbedUrl} title={`Mapa: ${c.contact.address ?? ""}`} /> : null}
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-9">
        <div className={`${WRAP} flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center`}>
          <div>
            <Image src={c.logo.src} alt={c.logo.alt} width={c.logo.width} height={c.logo.height} unoptimized className="h-10 w-auto" />
            <p className="mt-3 text-sm text-muted-foreground">{c.footer.line}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {c.contact.instagram ? (
              <a href={c.contact.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="rounded-full border border-border p-2.5 text-foreground transition-colors duration-150 hover:border-primary">
                <InstagramIcon className="h-5 w-5" />
              </a>
            ) : null}
            {c.facebook ? (
              <a href={c.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="rounded-full border border-border p-2.5 text-foreground transition-colors duration-150 hover:border-primary">
                <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                  <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9Z" />
                </svg>
              </a>
            ) : null}
            <ShareButton title={c.seo.title} />
            <p className="text-sm text-muted-foreground">© {year} · {c.footer.city}</p>
          </div>
        </div>
      </footer>

      <WhatsAppFloat href={waLink(phone, "Olá! Vim pelo site e gostaria de tirar uma dúvida.")} />
    </MotionRoot>
  );
}

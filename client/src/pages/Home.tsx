/**
 * Kinetakt Website - Home Page (Firmen-Startseite der Dübon Engineering GmbH)
 *
 * Aufbau und Gestaltung nach dem Stitch-Screen „Firmen-Startseite — Dübon
 * Engineering" (Projekt 6460301256328872172), im selben Design-System wie
 * systems.duebon-engineering.de:
 * - Aufmacher weiß, ohne Bild, Überschrift groß; darunter der Ballast der
 *   klassischen SPS (durchgestrichen) und was Kinetakt stattdessen tut
 * - schmale Förderleiste, darunter zwei große Einstiegskarten
 *   (Kinetakt dunkelgrün, Systemplaner weiß)
 * - Abschnitte abwechselnd hellgrau und weiß, Kopf links: Versalzeile + Überschrift
 * - Kontakt als dunkelgrüner Block am Ende
 * - Flächen über Tokens (bg-background, bg-card, bg-primary), keine Schatten
 *
 * Die Startseite ist die Firmenseite: Einstieg zu Kinetakt und Systemplaner,
 * Leistungen, Produkte, Kontakt. Was Kinetakt im Einzelnen kann (Anwendungs-
 * fälle, Kinematiken, Artikel und App Notes), steht auf /motiona und wird
 * hier bewusst nicht wiederholt. Die BSFZ steht in der Förderleiste, nicht
 * noch einmal als Vertrauensmerkmal im Aufmacher.
 */

import {
  Gauge,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Phone,
  Mail,
  MapPin,
  PlayCircle,
  CircuitBoard,
  ShieldCheck,
  Server,
  Network,
  Radio,
} from "lucide-react";
import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { getProductBySlug } from "@/lib/products";
import SeitenRahmen from "@/components/SeitenRahmen";
import {
  Abschnitt,
  Foerderleiste,
  KARTE,
  KNOPF,
  KNOPF_PRIMAER,
  KNOPF_SEKUNDAER,
  Kopf,
  Symbol,
  SystemplanerLinks,
} from "@/components/Bausteine";

export default function Home() {
  const { t } = useLanguage();
  useScrollAnimation();

  return (
    <SeitenRahmen>
      {/* ------------------------------------------------ Aufmacher */}
      <section className="border-b border-border bg-card">
        <div className="container py-10 md:py-16">
          {/* Ohne Bild: Die Überschrift trägt den Aufmacher allein, die
              Ballast-Leiste darunter ist der Blickfang. Das Herz-Motiv steht
              als Video auf /kinetakt und wird hier nicht wiederholt. */}
          <div className="flex max-w-4xl flex-col items-start gap-6">
            <p className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1.5 text-xs font-semibold text-accent-foreground">
              <span
                className="h-2 w-2 shrink-0 rounded-full bg-signal-deep"
                aria-hidden="true"
              />
              {t.hero.label}
            </p>

            <h1 className="text-[32px] leading-[38px] md:text-5xl md:leading-[54px]">
              {t.hero.title}
            </h1>

            <p className="max-w-2xl text-lg leading-7 text-muted-foreground md:text-xl md:leading-8">
              {t.hero.description}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link href="/kinetakt" className={KNOPF_PRIMAER}>
                {t.hero.motionaCta}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={t.systemplaner.url}
                target="_blank"
                rel="noopener noreferrer"
                className={KNOPF_SEKUNDAER}
              >
                {t.hero.systemplanerCta}
              </a>
              {/* Auf die Demos von /kinetakt, nicht auf die ganze Sammlung:
                  /videos steht nicht mehr im Menü und ist von den Demos aus
                  verlinkt. Schlichtes <a>, damit useAnker beim Laden zum
                  Anker springt. */}
              <a
                href="/kinetakt#demos"
                className="inline-flex min-h-11 items-center gap-1.5 px-2 text-sm font-semibold text-primary hover:underline"
              >
                <PlayCircle className="h-5 w-5" />
                {t.hero.watchDemo}
              </a>
            </div>
          </div>

          {/* Der Ballast der klassischen SPS, durchgestrichen, und was
              Kinetakt stattdessen tut */}
          <div className="mt-10 border-t border-border pt-8">
            <div className="section-label mb-4">{t.hero.ballastLabel}</div>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {t.hero.ballast.map(punkt => (
                <li key={punkt.titel} className="flex flex-col gap-1.5">
                  <span className="text-sm font-semibold text-muted-foreground line-through decoration-signal-deep decoration-2">
                    {punkt.titel}
                  </span>
                  <span className="text-[15px] leading-6">{punkt.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ CRA-Band
          Direkt unter dem Aufmacher: Die Fristen laufen, das Thema soll
          nicht erst unter "Leistungen" auftauchen. */}
      <section className="border-b border-border bg-accent">
        <div className="container flex flex-col items-start gap-4 py-6 md:flex-row md:items-center md:justify-between md:gap-8">
          <div className="flex items-start gap-4">
            <Symbol icon={ShieldCheck} />
            <div className="flex flex-col gap-1">
              <div className="section-label text-accent-foreground">
                {t.cra.title}
              </div>
              <p className="max-w-3xl text-[15px] leading-6 text-accent-foreground">
                {t.cra.bandText}
              </p>
            </div>
          </div>
          <Link
            href="/cyber-resilience-act"
            className={`${KNOPF_PRIMAER} shrink-0`}
          >
            {t.cra.bandKnopf}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* ------------------------------------------------ Förderer */}
      <Foerderleiste />

      {/* ------------------------------------------------ Einstiegskarten */}
      <section className="py-16">
        <div className="container grid items-stretch gap-6 md:grid-cols-2">
          <Link
            href="/kinetakt"
            className="group flex h-full flex-col justify-between gap-6 rounded-xl bg-primary p-6 text-primary-foreground transition-colors duration-150 hover:bg-primary/95 md:p-8"
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-4">
                <span className="rounded-full bg-primary-foreground/10 px-3 py-1 font-mono text-[13px] text-signal-soft">
                  {t.einstieg.motionaMarke}
                </span>
                <ArrowUpRight className="h-5 w-5 text-signal" />
              </div>
              <h2 className="text-[26px] leading-8 text-primary-foreground md:text-[34px] md:leading-[42px]">
                {t.einstieg.motionaTitel}
              </h2>
              <p className="text-[17px] font-medium leading-7 text-primary-foreground">
                {t.motiona.heroSatz}
              </p>
              <p className="text-[15px] leading-6 text-accent">
                {t.motiona.kernsatz}
              </p>
            </div>
            <div className="flex items-center justify-between border-t border-signal/30 pt-4 text-sm font-semibold text-signal-soft">
              {t.einstieg.motionaLink}
              <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
            </div>
          </Link>

          <a
            href={t.systemplaner.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-full flex-col justify-between gap-6 rounded-xl border border-border bg-card p-6 transition-colors duration-150 hover:border-primary md:p-8"
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-4">
                <span className="min-w-0 truncate rounded-full bg-accent px-3 py-1 font-mono text-[13px] text-primary">
                  systems.duebon-engineering.de
                </span>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-primary" />
              </div>
              <h2 className="text-[26px] leading-8 md:text-[34px] md:leading-[42px]">
                {t.einstieg.planerTitel}
              </h2>
              <p className="text-[15px] leading-6 text-muted-foreground">
                {t.hero.shopBadge} — {t.hero.shopSubtitle}
              </p>
            </div>
            <div className="flex items-center justify-between border-t border-border pt-4 text-sm font-semibold text-primary">
              {t.einstieg.planerLink}
              <ExternalLink className="h-4 w-4" />
            </div>
          </a>
          <SystemplanerLinks bereich="start" className="md:col-span-2" />
        </div>
      </section>

      {/* ------------------------------------------------ Leistungen */}
      <Abschnitt id="leistungen" weiss>
        <div className="scroll-animation">
          <Kopf
            label={t.expertise.label}
            title={t.expertise.title}
            description={t.expertise.description}
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[ShieldCheck, Server, CircuitBoard, Gauge, Network, Radio].map(
              (icon, index) => {
                const area = t.expertise.areas[index];
                return (
                  <article
                    key={index}
                    className={`${KARTE} flex h-full flex-col gap-2 bg-background p-6`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <Symbol icon={icon} />
                      {area.tag && (
                        <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-foreground">
                          {area.tag}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1 text-xl">{area.title}</h3>
                    <p className="text-[15px] leading-6 text-muted-foreground">
                      {area.description}
                    </p>
                    {/* Die CRA-Karte führt auf die eigene Seite */}
                    {index === 0 && (
                      <Link
                        href="/cyber-resilience-act"
                        className="mt-auto inline-flex items-center gap-2 pt-2 text-sm font-semibold text-primary hover:underline"
                      >
                        {t.cra.bandKnopf}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    )}
                  </article>
                );
              }
            )}
          </div>
        </div>
      </Abschnitt>

      {/* ------------------------------------------------ Produkte */}
      <Abschnitt id="products">
        <div className="scroll-animation">
          <Kopf
            label={t.productsHub.label}
            title={t.productsHub.title}
            description={t.productsHub.description}
          />
          <div className="grid gap-6 md:grid-cols-3">
            {t.productsHub.products.map(product => {
              // Nur lokal gehostete Bilder: products.ts nennt teils Squarespace-
              // Adressen, die würden ohne Einwilligung von einem fremden
              // Server laden.
              const bild = getProductBySlug(product.id)?.images.find(b =>
                b.url.startsWith("/")
              );
              return (
                /* Jedes Produkt im Hub hat eine eigene Seite. */
                <Link
                  key={product.id}
                  href={`/product/${product.id}`}
                  className={`${KARTE} group flex h-full flex-col overflow-hidden bg-card transition-colors duration-150 hover:border-primary`}
                >
                  {bild && (
                    <div className="border-b border-border bg-muted p-4">
                      <img
                        src={bild.url}
                        alt={bild.alt}
                        className="aspect-[4/3] w-full rounded-lg bg-white object-contain"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col gap-2 p-6">
                    <span className="self-start rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                      {product.category}
                    </span>
                    <h3 className="text-xl">{product.name}</h3>
                    <p className="text-[13px] leading-5 text-muted-foreground">
                      {product.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 border-t border-border px-6 py-4 text-sm font-semibold text-primary">
                    {t.productsHub.learnMore}
                    <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </Abschnitt>

      {/* ------------------------------------------------ Kontakt, dunkelgrün */}
      <section
        id="contact"
        className="scroll-mt-16 bg-primary py-16 text-primary-foreground"
      >
        <div className="container grid items-center gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-7">
            <div className="section-label text-signal-soft">{t.contact.label}</div>
            <h2 className="text-[26px] leading-8 text-primary-foreground md:text-[34px] md:leading-[42px]">
              {t.contact.title}
            </h2>
            <p className="max-w-prose text-[15px] leading-6 text-accent">
              {t.contact.description}
            </p>
          </div>

          <address className="flex flex-col gap-4 rounded-xl border border-primary-foreground/15 bg-black/15 p-6 not-italic md:p-8 lg:col-span-5">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-signal" />
              <div>
                <span className="block text-xs font-semibold text-primary-foreground/70">
                  {t.contact.address.title}
                </span>
                <span className="text-[15px] leading-6">
                  {t.contact.address.street}, {t.contact.address.city},{" "}
                  {t.contact.address.country}
                </span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-signal" />
              <div>
                <span className="block text-xs font-semibold text-primary-foreground/70">
                  {t.contact.phone.title}
                </span>
                <a
                  href="tel:+4970711384161"
                  className="font-mono text-[13px] hover:underline"
                >
                  {t.contact.phone.number}
                </a>
              </div>
            </div>
            <a
              href="mailto:mail@duebon-engineering.de"
              className={`${KNOPF} mt-2 w-full bg-signal text-accent-foreground hover:bg-accent`}
              aria-label={`${t.contact.email.title}: ${t.contact.email.address}`}
            >
              <Mail className="h-4 w-4 shrink-0" />
              <span className="min-w-0 break-all">
                {t.contact.email.address}
              </span>
            </a>
          </address>
        </div>
      </section>
    </SeitenRahmen>
  );
}

/**
 * MotionA Website - Home Page
 *
 * Gestaltung nach dem Stitch-Entwurf, derselbe wie die Startseite von
 * systems.duebon-engineering.de:
 * - Flächen hellgrau (bg-background), Karten und Bänder weiß (bg-card) mit
 *   feiner Linie (border-border), keine Schatten
 * - Dunkles Waldgrün als Primärfarbe, Signalgrün nur für Punkte und Marken
 * - Alatsi für Überschriften, Instrument Sans für Text, Red Hat Mono für Daten
 * - Abschnittskopf links: Versalzeile, Überschrift, Erläuterung rechts daneben
 * - Ein dunkles Band (bg-primary) als Ruhepunkt, wie der MotionA-Teaser dort
 * - Bewegung sparsam, Zustandswechsel 120–150 ms
 * - Zweisprachig: Texte in lib/translations.ts
 */

import type { ComponentType, ReactNode } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  CheckCircle2,
  Cpu,
  Layers,
  Zap,
  Monitor,
  Settings,
  Activity,
  Gauge,
  Sparkles,
  Search,
  ArrowRight,
  ExternalLink,
  Phone,
  Mail,
  MapPin,
  Play,
  ShoppingCart,
  CircuitBoard,
  Award,
  Building2,
  FlaskConical,
  ShieldCheck,
  Server,
  Network,
  Radio,
} from "lucide-react";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import SeitenRahmen, { ARTIKEL, PLAYLIST } from "@/components/SeitenRahmen";

/* Knöpfe wie im Entwurf: 48 px hoch, kleiner Radius, halbfette Beschriftung */
const KNOPF =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-6 text-sm font-semibold transition-colors duration-150";
const KNOPF_PRIMAER = `${KNOPF} bg-primary text-primary-foreground hover:bg-primary/90`;
const KNOPF_SEKUNDAER = `${KNOPF} border border-border bg-card text-primary hover:bg-accent/50`;

/* Weiße Karte mit feiner Linie; „interaktiv" färbt die Linie beim Überfahren */
const KARTE = "rounded-xl border border-border bg-card";
const KARTE_INTERAKTIV = `${KARTE} transition-colors duration-150 hover:border-primary`;

/* Quadratisches Symbolfeld in zartem Grün (Stitch: primary-container) */
function Symbol({ icon: Icon }: { icon: ComponentType<{ className?: string }> }) {
  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
      <Icon className="h-5 w-5" />
    </span>
  );
}

/** Abschnittskopf: Versalzeile und Überschrift links, Erläuterung rechts. */
function Kopf({
  label,
  title,
  description,
  hell,
}: {
  label: string;
  title: string;
  description?: string;
  hell?: boolean;
}) {
  return (
    <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-8">
      <div className="flex max-w-2xl flex-col gap-2">
        <div className={`section-label ${hell ? "text-signal" : ""}`}>
          {label}
        </div>
        <h2
          className={`text-[26px] leading-8 md:text-[34px] md:leading-[42px] ${hell ? "text-primary-foreground" : ""}`}
        >
          {title}
        </h2>
      </div>
      {description && (
        <p
          className={`max-w-md text-[15px] leading-6 md:text-right ${hell ? "text-primary-foreground/75" : "text-muted-foreground"}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

function Abschnitt({
  id,
  weiss,
  children,
}: {
  id?: string;
  weiss?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-16 py-16 ${weiss ? "border-y border-border bg-card" : ""}`}
    >
      <div className="container">{children}</div>
    </section>
  );
}

export default function Home() {
  const { t } = useLanguage();
  useScrollAnimation();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <SeitenRahmen>
      {/* Aufmacher: weiße Fläche, Text links, Bildkarte rechts */}
      <section className="border-b border-border bg-card">
        <div className="container py-10 md:py-16">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="flex flex-col items-start gap-6 lg:col-span-6">
              <p className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1.5 text-xs font-semibold text-accent-foreground">
                <span
                  className="h-2 w-2 shrink-0 rounded-full bg-signal-deep"
                  aria-hidden="true"
                />
                {t.hero.label}
              </p>

              <h1 className="text-[32px] leading-[38px] md:text-5xl md:leading-[54px]">
                {t.hero.title1} {t.hero.title2}{" "}
                <span className="text-primary">{t.hero.title3}</span>
              </h1>

              <p className="max-w-xl text-lg leading-7 text-muted-foreground">
                {t.hero.description}
              </p>

              <div className="flex flex-wrap gap-4">
                <a href="#products" className={KNOPF_PRIMAER}>
                  {t.hero.exploreSolutions}
                  <ArrowRight className="h-4 w-4" />
                </a>
                {/* Führte auf eine YouTube-Playlist. Der sichtbarste Knopf
                    der Seite schickte damit jeden Besucher zu Google, während
                    der Rest der Website genau das vermeidet — Videos laden
                    erst nach Klick, Schriften liegen lokal. Die eigene
                    Videoseite zeigt dasselbe mit Erläuterung. */}
                <Link href="/videos" className={KNOPF_SEKUNDAER}>
                  <Play className="h-4 w-4" />
                  {t.hero.watchDemo}
                </Link>
              </div>

              {/* Systemplaner-Shop als eigene Kachel, durch eine Linie von
                  den Knöpfen getrennt (Stitch: Kennzahlenzeile) */}
              <a
                href={t.systemplaner.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-full max-w-xl items-center gap-4 border-t border-border pt-6"
              >
                <Symbol icon={ShoppingCart} />
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                    {t.hero.shopBadge}
                  </span>
                  <span className="block font-semibold leading-tight">
                    {t.systemplaner.label}
                    <span className="font-normal text-muted-foreground">
                      {" "}
                      — {t.hero.shopSubtitle}
                    </span>
                  </span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-primary transition-transform duration-150 group-hover:translate-x-1" />
              </a>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-border bg-background">
                <div className="flex items-center justify-between gap-4 border-b border-border bg-muted px-6 py-3">
                  <span className="flex items-center gap-2 font-mono text-[13px] leading-5">
                    <span
                      className="h-2.5 w-2.5 rounded-full bg-signal"
                      aria-hidden="true"
                    />
                    MotionA
                  </span>
                  <span className="font-mono text-[13px] leading-5 text-muted-foreground">
                    Delta · SCARA · Gantry
                  </span>
                </div>
                <div className="p-4">
                  <img
                    src="/images/hero-robot-arm.png"
                    alt="Delta Robot Arm with Technical Diagram"
                    className="h-auto w-full rounded-lg"
                    fetchPriority="high"
                    decoding="async"
                  />
                </div>
                <div className="flex gap-6 border-t border-border bg-card px-6 py-3 font-mono text-[13px] leading-5">
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
                    {t.hero.realtime}
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-signal" aria-hidden="true" />
                    {t.hero.precise}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vertrauensleiste — Forschungszulage, GmbH, Entwicklungsaufwand */}
      <section className="py-10">
        <div className="container grid gap-4 md:grid-cols-3">
          <div className={`${KARTE} flex items-start gap-4 p-6`}>
            <Symbol icon={Award} />
            <div className="space-y-1">
              <h2 className="flex items-center gap-2 font-body text-base font-semibold">
                {t.trustStrip.research.title}
                <img
                  src="/images/bsfz-logo.png"
                  alt="BSFZ"
                  className="h-5 w-auto"
                  loading="lazy"
                />
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {t.trustStrip.research.description}
              </p>
            </div>
          </div>

          <div className={`${KARTE} flex items-start gap-4 p-6`}>
            <Symbol icon={Building2} />
            <div className="space-y-1">
              <h2 className="font-body text-base font-semibold">
                {t.trustStrip.company.title}
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {t.trustStrip.company.description}
              </p>
            </div>
          </div>

          <div className={`${KARTE} flex items-start gap-4 p-6`}>
            <Symbol icon={FlaskConical} />
            <div className="space-y-1">
              <h2 className="font-body text-base font-semibold">
                {t.trustStrip.investment.title}
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {t.trustStrip.investment.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Förderer */}
      <section className="border-y border-border bg-card">
        <div className="container py-12">
          <div className="section-label mb-6">{t.supporters.label}</div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {t.supporters.partners.map(partner => (
              <div
                key={partner.name}
                className="flex h-28 items-center justify-center rounded-xl border border-border bg-white px-8 py-6"
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="max-h-16 w-auto max-w-full object-contain"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Anwendungsfälle */}
      <Abschnitt id="features">
        <div className="scroll-animation">
          <Kopf
            label={t.useCases.label}
            title={t.useCases.title}
            description={t.useCases.description}
          />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {t.useCases.cases.map((useCase, index) => (
              <div key={index} className={`${KARTE_INTERAKTIV} space-y-3 p-6`}>
                <CheckCircle2 className="h-6 w-6 text-primary" />
                <h3 className="text-lg">{useCase.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {useCase.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Abschnitt>

      {/* Kernfunktionen — nummeriert wie die Ebenen im Entwurf */}
      <Abschnitt weiss>
        <div className="scroll-animation">
          <Kopf
            label={t.coreCapabilities.label}
            title={t.coreCapabilities.title}
            description={t.coreCapabilities.description}
          />
          <div className="rounded-2xl border border-border bg-background p-4 md:p-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
              {[Cpu, Layers, Zap, Monitor, Settings].map((icon, index) => {
                const capability = t.coreCapabilities.capabilities[index];
                const letzte = index === 4;
                return (
                  <div
                    key={index}
                    className={`flex flex-col gap-3 rounded-xl p-6 ${letzte ? "bg-primary text-primary-foreground" : "border border-border bg-card"}`}
                  >
                    <div className="flex items-center justify-between">
                      <Symbol icon={icon} />
                      <span
                        className={`font-mono text-[13px] ${letzte ? "text-signal" : "text-primary"}`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3
                      className={`text-lg ${letzte ? "text-primary-foreground" : ""}`}
                    >
                      {capability.title}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed ${letzte ? "text-primary-foreground/80" : "text-muted-foreground"}`}
                    >
                      {capability.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Abschnitt>

      {/* Erweiterte Funktionen mit Bildschirmfotos */}
      <Abschnitt>
        <div className="scroll-animation">
          <Kopf
            label={t.advancedCapabilities.label}
            title={t.advancedCapabilities.title}
            description={t.advancedCapabilities.description}
          />

          <div className={`${KARTE} mb-8 px-12 py-6 md:px-16`}>
            <Carousel className="mx-auto w-full" opts={{ loop: true }}>
              <CarouselContent className="-ml-4">
                {[
                  "/images/caroussel/Screenshot 2026-02-18 110631.webp",
                  "/images/caroussel/Screenshot 2026-02-18 110649.webp",
                  "/images/caroussel/Screenshot 2026-02-18 110808.webp",
                  "/images/caroussel/Screenshot 2026-02-18 110819.webp",
                  "/images/caroussel/Screenshot 2026-02-18 110911.webp",
                  "/images/caroussel/Screenshot 2026-02-18 110919.webp",
                ].map((imagePath, index) => (
                  <CarouselItem
                    key={index}
                    className="basis-full pl-4 md:basis-1/2 lg:basis-1/3"
                  >
                    <button
                      type="button"
                      className="relative block aspect-video w-full cursor-pointer overflow-hidden rounded-lg border border-border"
                      onClick={() => setSelectedImage(imagePath)}
                    >
                      <img
                        src={imagePath}
                        alt={`MotionA Interface Screenshot ${index + 1}`}
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                        loading="lazy"
                        decoding="async"
                      />
                    </button>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="-left-10 border-border bg-card hover:bg-primary hover:text-primary-foreground md:-left-12" />
              <CarouselNext className="-right-10 border-border bg-card hover:bg-primary hover:text-primary-foreground md:-right-12" />
            </Carousel>
          </div>

          <Dialog
            open={!!selectedImage}
            onOpenChange={open => !open && setSelectedImage(null)}
          >
            <DialogContent className="flex max-h-[95vh] w-fit max-w-[95vw] items-center justify-center gap-0 border-none bg-transparent p-0 shadow-none sm:max-w-[90vw]">
              <DialogTitle className="sr-only">Enlarged Image</DialogTitle>
              <DialogDescription className="sr-only">
                A larger view of the selected screenshot
              </DialogDescription>
              {selectedImage && (
                <div className="relative flex items-center justify-center">
                  <img
                    src={selectedImage}
                    alt="Enlarged view"
                    className="h-auto max-h-[90vh] w-auto max-w-[90vw] rounded-lg object-contain shadow-2xl ring-1 ring-white/10"
                    decoding="async"
                  />
                </div>
              )}
            </DialogContent>
          </Dialog>

          <div className="grid gap-4 md:grid-cols-2">
            {[Activity, Gauge, Sparkles, Search].map((icon, index) => {
              const feature = t.advancedCapabilities.features[index];
              return (
                <div key={index} className={`${KARTE} flex gap-4 p-6`}>
                  <Symbol icon={icon} />
                  <div className="space-y-2">
                    <h3 className="text-lg">{feature.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Abschnitt>

      {/* Vielseitigkeit: Kinematiken */}
      <Abschnitt weiss>
        <Kopf
          label={t.versatility.label}
          title={t.versatility.title}
          description={t.versatility.description}
        />
        <div className="mb-8 rounded-2xl border border-border bg-white p-4">
          <img
            src="/images/robot-types-illustration.webp"
            alt="Robot Types: SCARA, Delta, Gantry, Cobot, Custom"
            className="h-auto w-full"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
          {t.versatility.robots.map((robot, index) => (
            <div key={index} className="space-y-2 border-t border-border pt-4">
              <h3 className="text-base">{robot.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {robot.description}
              </p>
            </div>
          ))}
        </div>
      </Abschnitt>

      {/* Ingenieurkompetenz */}
      <Abschnitt>
        <div className="scroll-animation">
          <Kopf
            label={t.expertise.label}
            title={t.expertise.title}
            description={t.expertise.description}
          />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[ShieldCheck, Server, CircuitBoard, Gauge, Network, Radio].map(
              (icon, index) => {
                const area = t.expertise.areas[index];
                const featured = index < 2;
                return (
                  <div
                    key={index}
                    className={`flex h-full flex-col gap-3 p-6 ${featured ? "rounded-xl border-2 border-primary bg-card" : KARTE_INTERAKTIV}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <Symbol icon={icon} />
                      {area.tag && (
                        <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-foreground">
                          {area.tag}
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg">{area.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {area.description}
                    </p>
                  </div>
                );
              }
            )}
          </div>
        </div>
      </Abschnitt>

      {/* Ressourcen als dunkles Band — der Ruhepunkt der Seite, wie der
          MotionA-Teaser im Entwurf */}
      <section className="bg-primary py-16 text-primary-foreground">
        <div className="container scroll-animation">
          <Kopf
            hell
            label={t.resources.label}
            title={t.resources.title}
            description={t.resources.description}
          />
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { ...t.resources.items[0], url: ARTIKEL },
              { ...t.resources.items[1], url: PLAYLIST },
              { ...t.resources.items[2], url: t.rbtx.produkt },
            ].map((resource, index) => (
              <div
                key={index}
                className="flex flex-col gap-4 rounded-xl border border-primary-foreground/15 bg-primary-foreground/5 p-6"
              >
                <div>
                  <h3 className="mb-1 text-lg text-primary-foreground">
                    {resource.title}
                  </h3>
                  <p className="font-mono text-[13px] text-signal">
                    {resource.subtitle}
                  </p>
                </div>
                <p className="flex-1 text-sm leading-relaxed text-primary-foreground/80">
                  {resource.description}
                </p>
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${KNOPF} w-full border border-primary-foreground/25 text-primary-foreground hover:bg-primary-foreground/10`}
                >
                  {resource.cta}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </div>

          <div className="mt-8">
            {/* Führte auf eine Confluence-Seite hinter einer Zugriffssperre.
                Auf RBTX steht ein gepflegter Preis. */}
            <a
              href={t.rbtx.produkt}
              target="_blank"
              rel="noopener noreferrer"
              className={`${KNOPF} bg-signal text-accent-foreground hover:bg-accent`}
            >
              {t.resources.viewPricing}
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Produkte */}
      <Abschnitt id="products">
        <div className="scroll-animation">
          <Kopf
            label={t.productsHub.label}
            title={t.productsHub.title}
            description={t.productsHub.description}
          />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {t.productsHub.products.map(product => (
              /* Jedes Produkt im Hub hat eine eigene Seite. */
              <Link
                key={product.id}
                href={`/product/${product.id}`}
                className={`${KARTE_INTERAKTIV} group flex h-full flex-col`}
              >
                <div className="flex-1 space-y-3 p-6">
                  <span className="inline-block rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                    {product.category}
                  </span>
                  <h3 className="text-lg">{product.name}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {product.description}
                  </p>
                </div>
                <div className="flex items-center justify-between border-t border-border px-6 py-4 text-sm font-semibold text-primary">
                  {t.productsHub.learnMore}
                  <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Abschnitt>

      {/* Kontakt */}
      <Abschnitt id="contact" weiss>
        <div className="scroll-animation">
          <Kopf
            label={t.contact.label}
            title={t.contact.title}
            description={t.contact.description}
          />
          <div className="grid gap-4 md:grid-cols-3">
            <div className="flex gap-4 rounded-xl border border-border bg-background p-6">
              <Symbol icon={MapPin} />
              <div className="space-y-1">
                <h3 className="text-base">{t.contact.address.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {t.contact.address.street}
                  <br />
                  {t.contact.address.city}
                  <br />
                  {t.contact.address.country}
                </p>
              </div>
            </div>

            <div className="flex gap-4 rounded-xl border border-border bg-background p-6">
              <Symbol icon={Phone} />
              <div className="space-y-1">
                <h3 className="text-base">{t.contact.phone.title}</h3>
                <a
                  href="tel:+4970711384161"
                  className="block font-mono text-sm text-primary hover:underline"
                >
                  {t.contact.phone.number}
                </a>
              </div>
            </div>

            <div className="flex gap-4 rounded-xl border border-border bg-background p-6">
              <Symbol icon={Mail} />
              <div className="min-w-0 space-y-1">
                <h3 className="text-base">{t.contact.email.title}</h3>
                <a
                  href="mailto:mail@duebon-engineering.de"
                  className="block break-words font-mono text-sm text-primary hover:underline"
                >
                  {t.contact.email.address}
                </a>
              </div>
            </div>
          </div>
        </div>
      </Abschnitt>
    </SeitenRahmen>
  );
}

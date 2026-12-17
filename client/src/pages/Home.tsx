/**
 * MotionA Website - Home Page (Firmen-Startseite der Dübon Engineering GmbH)
 *
 * Aufbau und Gestaltung nach dem Stitch-Screen „Firmen-Startseite — Dübon
 * Engineering" (Projekt 6460301256328872172), im selben Design-System wie
 * systems.duebon-engineering.de:
 * - Aufmacher weiß, Text links mit Vertrauensmerkmalen, Bildkarte rechts
 * - schmale Förderleiste, darunter zwei große Einstiegskarten
 *   (MotionA dunkelgrün, Systemplaner weiß)
 * - Abschnitte abwechselnd hellgrau und weiß, Kopf links: Versalzeile + Überschrift
 * - Kontakt als dunkelgrüner Block am Ende
 * - Flächen über Tokens (bg-background, bg-card, bg-primary), keine Schatten
 *
 * Die Texte kommen unverändert aus lib/translations.ts. Kernfunktionen und
 * erweiterte Funktionen (mit den Bildschirmfotos) stehen im Stitch-Screen
 * nicht mehr auf der Startseite; sie bleiben hier, im selben Raster.
 */

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  ArrowLeftRight,
  Zap,
  Layers,
  TrendingDown,
  BrainCircuit,
  Cpu,
  Monitor,
  Settings,
  Activity,
  Gauge,
  Sparkles,
  Search,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Phone,
  Mail,
  MapPin,
  PlayCircle,
  BadgeCheck,
  Building2,
  Shield,
  CircuitBoard,
  ShieldCheck,
  Server,
  Network,
  Radio,
  FileText,
  ShoppingBag,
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
import { getProductBySlug } from "@/lib/products";
import SeitenRahmen, { ARTIKEL, PLAYLIST } from "@/components/SeitenRahmen";
import {
  Abschnitt,
  Foerderleiste,
  KARTE,
  KNOPF,
  KNOPF_PRIMAER,
  KNOPF_SEKUNDAER,
  Kopf,
  Symbol,
} from "@/components/Bausteine";

export default function Home() {
  const { t } = useLanguage();
  useScrollAnimation();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <SeitenRahmen>
      {/* ------------------------------------------------ Aufmacher */}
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
                {t.hero.title1} {t.hero.title2} {t.hero.title3}
              </h1>

              <p className="max-w-xl text-lg leading-7 text-muted-foreground">
                {t.hero.description}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link href="/motiona" className={KNOPF_PRIMAER}>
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
                {/* Führte früher auf eine YouTube-Playlist; die eigene
                    Videoseite zeigt dasselbe, ohne Besucher zu Google zu
                    schicken. */}
                <Link
                  href="/videos"
                  className="inline-flex min-h-11 items-center gap-1.5 px-2 text-sm font-semibold text-primary hover:underline"
                >
                  <PlayCircle className="h-5 w-5" />
                  {t.hero.watchDemo}
                </Link>
              </div>

              {/* Vertrauensmerkmale — Forschungszulage, GmbH, Entwicklung */}
              <div className="grid w-full gap-4 border-t border-border pt-6 sm:grid-cols-3">
                {[
                  { icon: BadgeCheck, ...t.trustStrip.research },
                  { icon: Building2, ...t.trustStrip.company },
                  { icon: Shield, ...t.trustStrip.investment },
                ].map(({ icon: Icon, title, description }) => (
                  <div key={title} className="flex flex-col gap-1">
                    <span className="flex items-center gap-1.5 text-sm font-semibold">
                      <Icon className="h-5 w-5 shrink-0 text-signal-deep" />
                      {title}
                    </span>
                    <span className="text-[13px] leading-5 text-muted-foreground">
                      {description}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-border bg-background">
                <div className="flex items-center justify-between gap-4 border-b border-border bg-muted px-6 py-3">
                  <span className="flex items-center gap-2 font-mono text-[13px] leading-5">
                    <span
                      className="h-2.5 w-2.5 rounded-full bg-signal"
                      aria-hidden="true"
                    />
                    {t.hero.realtime} · {t.hero.precise}
                  </span>
                  <span className="font-mono text-[13px] leading-5 text-muted-foreground">
                    MotionA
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
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ Förderer */}
      <Foerderleiste />

      {/* ------------------------------------------------ Einstiegskarten */}
      <section className="py-16">
        <div className="container grid items-stretch gap-6 md:grid-cols-2">
          <Link
            href="/motiona"
            className="group flex h-full flex-col justify-between gap-6 rounded-xl bg-primary p-6 text-primary-foreground transition-colors duration-150 hover:bg-primary/95 md:p-8"
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-4">
                <span className="rounded-full bg-primary-foreground/10 px-3 py-1 font-mono text-[13px] text-signal">
                  {t.einstieg.motionaMarke}
                </span>
                <ArrowUpRight className="h-5 w-5 text-signal" />
              </div>
              <h2 className="text-[26px] leading-8 text-primary-foreground md:text-[34px] md:leading-[42px]">
                {t.einstieg.motionaTitel}
              </h2>
              <p className="text-[15px] leading-6 text-accent">
                {t.motiona.kernsatz}
              </p>
            </div>
            <div className="flex items-center justify-between border-t border-signal/30 pt-4 text-sm font-semibold text-signal">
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
        </div>
      </section>

      {/* ------------------------------------------------ Einsatzkriterien */}
      <Abschnitt id="features" weiss>
        <div className="scroll-animation">
          <Kopf
            label={t.useCases.label}
            title={t.useCases.title}
            description={t.useCases.description}
          />
          <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-5">
            {[ArrowLeftRight, Zap, Layers, TrendingDown, BrainCircuit].map(
              (icon, index) => {
                const useCase = t.useCases.cases[index];
                if (!useCase) return null;
                return (
                  <article
                    key={index}
                    className={`${KARTE} flex h-full flex-col gap-2 bg-background p-6`}
                  >
                    <Symbol icon={icon} />
                    <h3 className="mt-1 text-base">{useCase.title}</h3>
                    <p className="text-[13px] leading-5 text-muted-foreground">
                      {useCase.description}
                    </p>
                  </article>
                );
              }
            )}
          </div>
        </div>
      </Abschnitt>

      {/* ------------------------------------------------ Kernfunktionen */}
      <Abschnitt>
        <div className="scroll-animation">
          <Kopf
            label={t.coreCapabilities.label}
            title={t.coreCapabilities.title}
            description={t.coreCapabilities.description}
          />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {[Cpu, Layers, Zap, Monitor, Settings].map((icon, index) => {
              const capability = t.coreCapabilities.capabilities[index];
              const letzte = index === 4;
              return (
                <div
                  key={index}
                  className={`flex flex-col gap-3 rounded-xl p-6 ${letzte ? "bg-primary text-primary-foreground" : `${KARTE} bg-card`}`}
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
      </Abschnitt>

      {/* ------------------------------------------------ Erweiterte Funktionen */}
      <Abschnitt weiss>
        <div className="scroll-animation">
          <Kopf
            label={t.advancedCapabilities.label}
            title={t.advancedCapabilities.title}
            description={t.advancedCapabilities.description}
          />

          <div
            className={`${KARTE} mb-8 bg-background px-12 py-6 md:px-16`}
          >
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
                <div
                  key={index}
                  className={`${KARTE} flex gap-4 bg-background p-6`}
                >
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

      {/* ------------------------------------------------ Kinematiken */}
      <Abschnitt>
        <Kopf
          label={t.versatility.label}
          title={t.versatility.title}
          description={t.versatility.description}
        />
        <div className={`${KARTE} mb-4 bg-white p-4`}>
          <img
            src="/images/robot-types-illustration.webp"
            alt="Robot Types: SCARA, Delta, Gantry, Cobot, Custom"
            className="h-auto w-full"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {t.versatility.robots.map((robot, index) => (
            <div
              key={index}
              className={`${KARTE} flex h-full flex-col gap-1 bg-card p-4`}
            >
              <h3 className="text-base">{robot.title}</h3>
              <p className="text-[13px] leading-5 text-muted-foreground">
                {robot.description}
              </p>
            </div>
          ))}
        </div>
      </Abschnitt>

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

      {/* ------------------------------------------------ Ressourcen */}
      <Abschnitt weiss>
        <div className="scroll-animation">
          <Kopf
            label={t.resources.label}
            title={t.resources.title}
            description={t.resources.description}
          />
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { ...t.resources.items[0], url: ARTIKEL, icon: FileText },
              { ...t.resources.items[1], url: PLAYLIST, icon: PlayCircle },
              { ...t.resources.items[2], url: t.rbtx.produkt, icon: ShoppingBag },
            ].map(resource => (
              <a
                key={resource.title}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${KARTE} flex h-full flex-col gap-3 bg-background p-6 transition-colors duration-150 hover:border-primary`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <Symbol icon={resource.icon} />
                    <div>
                      <h3 className="text-base">{resource.title}</h3>
                      <span className="font-mono text-[13px] text-muted-foreground">
                        {resource.subtitle}
                      </span>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-primary" />
                </div>
                <p className="flex-1 text-[13px] leading-5 text-muted-foreground">
                  {resource.description}
                </p>
                <span className="text-sm font-semibold text-primary">
                  {resource.cta}
                </span>
              </a>
            ))}
          </div>
          {/* Führte auf eine Confluence-Seite hinter einer Zugriffssperre.
              Auf RBTX steht ein gepflegter Preis. */}
          <a
            href={t.rbtx.produkt}
            target="_blank"
            rel="noopener noreferrer"
            className={`${KNOPF_PRIMAER} mt-8`}
          >
            {t.resources.viewPricing}
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </Abschnitt>

      {/* ------------------------------------------------ Kontakt, dunkelgrün */}
      <section
        id="contact"
        className="scroll-mt-16 bg-primary py-16 text-primary-foreground"
      >
        <div className="container grid items-center gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-7">
            <div className="section-label text-signal">{t.contact.label}</div>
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

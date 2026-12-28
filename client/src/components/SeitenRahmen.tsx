/**
 * Kopf und Fuß aller öffentlichen Seiten, nach dem Stitch-Entwurf (derselbe
 * wie die Startseite von systems.duebon-engineering.de): weiße, klebende
 * Kopfzeile mit Firmenlogo, Hauptmenü, Systemplaner als
 * umrandeter Knopf; weiße Fußzeile mit Rechtslinks.
 *
 * Früher hatte die Startseite ihren eigenen Kopf mit reinen Ankern, die
 * Unterseiten einen schlanken ohne Menü, Impressum und Datenschutz gar keinen.
 * Jetzt führt jede Seite überallhin.
 *
 * Der Kinetik-Bereich nutzt das bewusst nicht: Er darf von keiner Seite aus
 * verlinkt sein und hat seinen eigenen Rahmen (pages/kinetik/KinetikLayout).
 */

import { useRef, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { ExternalLink, Menu } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { DOKU } from "@/lib/playground";
import { KinetaktZeichen } from "@/components/KinetaktLeiste";

/**
 * Anker der Startseite. Auf der Startseite selbst ein reiner Sprung; von
 * einer Unterseite aus ein Seitenwechsel, der die Sprache in der Adresse
 * mitnimmt — sonst stünde nach dem Neuladen wieder Deutsch da.
 */
function useStartAnker() {
  const [ort] = useLocation();
  const { language } = useLanguage();
  return (anker: string) =>
    ort === "/" ? `#${anker}` : `/?lang=${language}#${anker}`;
}

/** Firmenlogo. Breite aus dem Seitenverhältnis der Datei (2048 × 587). */
function Logo({ className }: { className: string }) {
  return (
    <img
      src="/images/dubon-logo.png"
      alt="Dübon Engineering"
      width={2048}
      height={587}
      className={`w-auto ${className}`}
    />
  );
}

function SeitenKopf() {
  const { language, setLanguage, t } = useLanguage();
  const [ort] = useLocation();
  const startAnker = useStartAnker();
  const menue = useRef<HTMLDetailsElement>(null);

  // Reihenfolge wie im Stitch-Screen „Firmen-Startseite"
  const eintraege: {
    href: string;
    label: string;
    anker?: boolean;
    extern?: boolean;
  }[] = [
    { href: "/kinetakt", label: t.motiona.title },
    { href: t.systemplaner.url, label: t.systemplaner.label, extern: true },
    { href: startAnker("leistungen"), label: t.header.services, anker: true },
    { href: "/cyber-resilience-act", label: t.cra.nav },
    { href: startAnker("products"), label: t.header.products, anker: true },
    { href: "/about", label: t.about.title },
    { href: startAnker("contact"), label: t.header.contact, anker: true },
  ];

  const linkKlasse =
    "flex min-h-11 items-center border-b-2 text-sm font-semibold transition-colors duration-150";
  const eintrag = (e: (typeof eintraege)[number], imMenue = false) => {
    // Auch auf Unterseiten aktiv: /kinetakt/cnc markiert „Kinetakt"
    const aktiv =
      !e.anker && !e.extern && (ort === e.href || ort.startsWith(`${e.href}/`));
    const klasse = imMenue
      ? `flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold ${aktiv ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-secondary hover:text-primary"}`
      : `${linkKlasse} ${aktiv ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-primary"}`;
    const schliessen = () => menue.current?.removeAttribute("open");
    if (e.extern)
      return (
        <a
          key={e.label}
          href={e.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`${klasse} gap-1`}
        >
          {e.label}
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      );
    return e.anker ? (
      <a key={e.label} href={e.href} className={klasse} onClick={schliessen}>
        {e.label}
      </a>
    ) : (
      <Link
        key={e.label}
        href={e.href}
        className={klasse}
        aria-current={aktiv ? "page" : undefined}
        onClick={schliessen}
      >
        {e.label}
      </Link>
    );
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex shrink-0 items-center">
          <Logo className="h-9 md:h-10" />
        </Link>

        <nav
          aria-label={language === "de" ? "Hauptmenü" : "Main menu"}
          className="hidden items-center gap-6 xl:flex"
        >
          {eintraege.map(e => eintrag(e))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          {/* Sprachumschalter als Segment wie im Entwurf: beide Sprachen
              sichtbar, die aktive gefüllt */}
          <div
            role="group"
            aria-label={language === "de" ? "Sprache wählen" : "Choose language"}
            className="inline-flex items-center rounded-lg border border-border bg-muted p-0.5"
          >
            {(["de", "en"] as const).map(sprache => (
              <button
                key={sprache}
                type="button"
                onClick={() => setLanguage(sprache)}
                aria-pressed={language === sprache}
                className={`min-h-9 min-w-10 rounded-md px-2.5 text-xs font-semibold uppercase transition-colors duration-150 ${language === sprache ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
              >
                {sprache}
              </button>
            ))}
          </div>

          {/* Unterhalb von 1280 px: Menü zum Aufklappen. details statt
              Zustand, damit es auch ohne JavaScript funktioniert. */}
          <details ref={menue} className="relative xl:hidden">
            <summary
              className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-lg border border-border text-foreground hover:bg-secondary [&::-webkit-details-marker]:hidden"
              aria-label={language === "de" ? "Menü" : "Menu"}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </summary>
            <nav
              aria-label={language === "de" ? "Hauptmenü" : "Main menu"}
              className="absolute right-0 top-12 flex w-64 flex-col gap-1 rounded-xl border border-border bg-card p-2 shadow-lg"
            >
              {eintraege.map(e => eintrag(e, true))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}

/**
 * Fußzeile nach dem Stitch-Screen: Firma mit Anschrift über zwei Spalten,
 * dann Kinetakt, Ressourcen, Unternehmen; darunter Copyright und Rechtliches.
 * Inhalte wie in der früheren Fußzeile der Startseite.
 */
function SeitenFuss() {
  const { language, t } = useLanguage();
  const startAnker = useStartAnker();
  const link = "text-muted-foreground transition-colors hover:text-primary";
  const kopf = "mb-3 font-body text-sm font-semibold text-foreground";
  const extern = { target: "_blank", rel: "noopener noreferrer" } as const;

  return (
    <footer className="border-t border-border bg-card text-sm">
      <div className="container py-12 md:py-16">
        <div className="grid gap-8 border-b border-border pb-8 sm:grid-cols-2 lg:grid-cols-5">
          <div className="space-y-3 lg:col-span-2">
            <Logo className="h-10" />
            <p className="max-w-xs text-muted-foreground">
              {t.footer.tagline}
            </p>
            <address className="not-italic text-muted-foreground">
              {t.contact.address.street}, {t.contact.address.city}
              <br />
              <a href="tel:+4970711384161" className={link}>
                {t.contact.phone.number}
              </a>
              {" · "}
              <a href="mailto:mail@duebon-engineering.de" className={link}>
                {t.contact.email.address}
              </a>
            </address>
          </div>

          <div>
            <h2 className={`${kopf} flex items-center gap-2`}>
              <KinetaktZeichen className="h-4 w-4" />
              {t.motiona.title}
            </h2>
            <ul className="space-y-2">
              <li>
                <Link href="/kinetakt" className={link}>
                  {t.motiona.uebersicht}
                </Link>
              </li>
              <li>
                <Link href="/kinetakt/automation" className={link}>
                  {t.automation.title}
                </Link>
              </li>
              <li>
                <Link href="/kinetakt/beispiele" className={link}>
                  {t.beispiele.kurz}
                </Link>
              </li>
              <li>
                <Link href="/kinetakt/cnc" className={link}>
                  {t.cnc.title}
                </Link>
              </li>
              <li>
                <Link href="/kinetakt/cnc/anleitung" className={link}>
                  {t.cncAnleitung.kurz}
                </Link>
              </li>
              <li>
                <Link href="/kinetakt/playground" className={link}>
                  {t.playground.title}
                </Link>
              </li>
              <li>
                <a href={DOKU} {...extern} className={link}>
                  {t.motiona.dokumentation.titel}
                </a>
              </li>
              <li>
                <Link href="/videos" className={link}>
                  {t.videos.title}
                </Link>
              </li>
              <li>
                <a href={t.rbtx.produkt} {...extern} className={link}>
                  {t.footer.productLinks.spark}
                </a>
              </li>
              <li>
                <a href={t.systemplaner.url} {...extern} className={link}>
                  {t.systemplaner.hinweis}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className={kopf}>{t.footer.resources}</h2>
            <ul className="space-y-2">
              <li>
                <a href={PLAYLIST} {...extern} className={link}>
                  {t.footer.resourceLinks.youtube}
                </a>
              </li>
              <li>
                <a href={ARTIKEL} {...extern} className={link}>
                  {t.footer.resourceLinks.article}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className={kopf}>{t.footer.company}</h2>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className={link}>
                  {t.about.title}
                </Link>
              </li>
              <li>
                <Link href="/cyber-resilience-act" className={link}>
                  {t.cra.title}
                </Link>
              </li>
              <li>
                <a href={startAnker("leistungen")} className={link}>
                  {t.header.services}
                </a>
              </li>
              <li>
                <a href={startAnker("contact")} className={link}>
                  {t.header.contact}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-6 text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>{t.footer.copyright}</p>
          <nav
            aria-label={language === "de" ? "Rechtliches" : "Legal"}
            className="flex flex-wrap gap-x-6 gap-y-2"
          >
            <Link href="/imprint" className={link}>
              {t.footer.imprint}
            </Link>
            {/* Es gibt keinen footer.privacy-Schlüssel. */}
            <Link href="/privacy" className={link}>
              {language === "de" ? "Datenschutz" : "Privacy Policy"}
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

/**
 * App-Notes-Playlist auf YouTube. Die frühere Liste („Practical Demos &
 * Applications") ist nicht mehr zeitgemäß und wird nirgends mehr verlinkt.
 */
export const PLAYLIST =
  "https://www.youtube.com/playlist?list=PLPF6p6uYmPg4";
export const ARTIKEL =
  "https://www.industrielle-automation.net/motion-control-neu-gedacht/";

export default function SeitenRahmen({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <a
        href="#inhalt"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-[60] focus:rounded-lg focus:bg-card focus:px-3 focus:py-2"
      >
        {/* Sprungmarke für Tastatur und Screenreader */}
        Zum Inhalt springen
      </a>
      <SeitenKopf />
      <main id="inhalt" className="flex-1">
        {children}
      </main>
      <SeitenFuss />
    </div>
  );
}

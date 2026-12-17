/**
 * Kopf und Fuß aller öffentlichen Seiten, nach dem Stitch-Entwurf (derselbe
 * wie die Startseite von systems.duebon-engineering.de): weiße, klebende
 * Kopfzeile mit Zeichen und Wortmarke, Hauptmenü, Systemplaner als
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

/** Zeichen aus dem Stitch-Entwurf: Winkel und Diagonale, Endpunkt in Signalgrün. */
function Marke() {
  return (
    <span
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground"
      aria-hidden="true"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path
          d="M4 18V6H16"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="square"
        />
        <path
          d="M9 18L20 7"
          stroke="var(--signal)"
          strokeWidth="2.2"
          strokeLinecap="square"
        />
        <circle cx="20" cy="7" r="2.2" fill="var(--signal)" />
      </svg>
    </span>
  );
}

function SeitenKopf() {
  const { language, setLanguage, t } = useLanguage();
  const [ort] = useLocation();
  const startAnker = useStartAnker();
  const menue = useRef<HTMLDetailsElement>(null);

  const eintraege: { href: string; label: string; anker?: boolean }[] = [
    { href: startAnker("features"), label: t.header.features, anker: true },
    { href: startAnker("products"), label: t.header.products, anker: true },
    { href: "/motiona", label: t.motiona.title },
    { href: "/videos", label: t.videos.title },
    { href: "/playground", label: t.playground.title },
    { href: "/about", label: t.about.title },
    { href: startAnker("contact"), label: t.header.contact, anker: true },
  ];

  const linkKlasse =
    "flex min-h-11 items-center border-b-2 text-sm font-semibold transition-colors duration-150";
  const eintrag = (e: (typeof eintraege)[number], imMenue = false) => {
    const aktiv = !e.anker && ort === e.href;
    const klasse = imMenue
      ? `flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold ${aktiv ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-secondary hover:text-primary"}`
      : `${linkKlasse} ${aktiv ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-primary"}`;
    const schliessen = () => menue.current?.removeAttribute("open");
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
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <Marke />
          <span className="flex flex-col leading-tight">
            <span className="text-base font-semibold tracking-tight text-foreground">
              MotionA
            </span>
            <span className="text-[11px] font-medium text-muted-foreground">
              Dübon Engineering GmbH
            </span>
          </span>
        </Link>

        <nav
          aria-label={language === "de" ? "Hauptmenü" : "Main menu"}
          className="hidden items-center gap-6 xl:flex"
        >
          {eintraege.map(e => eintrag(e))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={t.systemplaner.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-10 items-center gap-1.5 rounded-lg border border-border bg-card px-4 text-sm font-semibold text-primary transition-colors duration-150 hover:bg-accent/50 sm:inline-flex"
          >
            {t.systemplaner.label}
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setLanguage(language === "en" ? "de" : "en")}
            className="min-h-10 rounded-lg px-3 text-sm font-semibold text-muted-foreground transition-colors duration-150 hover:bg-secondary hover:text-primary"
            aria-label={
              language === "en" ? "Auf Deutsch umschalten" : "Switch to English"
            }
          >
            {language === "en" ? "DE" : "EN"}
          </button>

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
              <a
                href={t.systemplaner.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 flex min-h-11 items-center justify-between rounded-lg border-t border-border px-3 text-sm font-semibold text-primary hover:bg-secondary sm:hidden"
              >
                {t.systemplaner.label}
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}

/**
 * Inhalte wie in der früheren Fußzeile der Startseite; nur die Gestaltung
 * folgt jetzt Stitch (weiß statt grün, Spalten oben, Rechtliches unten).
 */
function SeitenFuss() {
  const { language, t } = useLanguage();
  const startAnker = useStartAnker();
  const link = "text-muted-foreground transition-colors hover:text-primary";

  return (
    <footer className="border-t border-border bg-card text-sm">
      <div className="container grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Marke />
            <span className="text-base font-semibold text-foreground">
              Dübon Engineering GmbH
            </span>
          </div>
          <p className="text-muted-foreground">{t.footer.tagline}</p>
        </div>

        <div>
          <h2 className="section-label mb-3 font-label">
            {t.footer.products}
          </h2>
          <ul className="space-y-2">
            <li>
              <Link href="/videos" className={link}>
                {t.footer.productLinks.software}
              </Link>
            </li>
            <li>
              <a
                href={t.rbtx.produkt}
                target="_blank"
                rel="noopener noreferrer"
                className={link}
              >
                {t.footer.productLinks.spark}
              </a>
            </li>
            <li>
              <a
                href={t.rbtx.produkt}
                target="_blank"
                rel="noopener noreferrer"
                className={link}
              >
                {t.footer.productLinks.pricing}
              </a>
            </li>
            <li>
              <a
                href={t.systemplaner.url}
                target="_blank"
                rel="noopener noreferrer"
                className={link}
              >
                {t.systemplaner.hinweis}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="section-label mb-3 font-label">
            {t.footer.resources}
          </h2>
          <ul className="space-y-2">
            <li>
              <Link href="/motiona" className={link}>
                {t.motiona.title}
              </Link>
            </li>
            <li>
              <Link href="/playground" className={link}>
                {t.playground.title}
              </Link>
            </li>
            <li>
              <a
                href={PLAYLIST}
                target="_blank"
                rel="noopener noreferrer"
                className={link}
              >
                {t.footer.resourceLinks.youtube}
              </a>
            </li>
            <li>
              <a
                href={ARTIKEL}
                target="_blank"
                rel="noopener noreferrer"
                className={link}
              >
                {t.footer.resourceLinks.article}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="section-label mb-3 font-label">{t.contact.label}</h2>
          <address className="space-y-2 not-italic text-muted-foreground">
            <p>
              {t.contact.address.street}
              <br />
              {t.contact.address.city}
              <br />
              {t.contact.address.country}
            </p>
            <p>
              <a href="tel:+4970711384161" className={link}>
                {t.contact.phone.number}
              </a>
              <br />
              <a href="mailto:mail@duebon-engineering.de" className={link}>
                {t.contact.email.address}
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container flex flex-col gap-3 py-6 text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>{t.footer.copyright}</p>
          <nav
            aria-label={language === "de" ? "Rechtliches" : "Legal"}
            className="flex flex-wrap gap-x-6 gap-y-2"
          >
            <Link href="/about" className={link}>
              {t.about.title}
            </Link>
            <a href={startAnker("contact")} className={link}>
              {t.header.contact}
            </a>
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

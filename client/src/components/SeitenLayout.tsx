/**
 * Gerüst für öffentliche Unterseiten (Über uns, Videos).
 *
 * Warum überhaupt: Die Startseite ist eine lange Seite mit klebendem Kopf,
 * ihre Navigation besteht aus Ankern (#features, #products). Auf einer eigenen
 * Route greifen die nicht. Impressum und Datenschutz haben deshalb bis heute
 * gar keinen Kopf — wer dort landet, kommt nur über den Zurück-Knopf des
 * Browsers weiter. Diese beiden neuen Seiten bekommen stattdessen einen
 * schlanken Kopf mit Logo und Sprachumschalter.
 *
 * Farben über die Tokens, nicht über slate/teal wie auf den älteren
 * Unterseiten — so steht es in CLAUDE.md.
 */

import type { ReactNode } from "react";
import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";

/** Textspalte. rem und nicht ch, damit die Breite nicht mit der Schriftgröße springt. */
export const SPALTE = "max-w-[34rem]";

export default function SeitenLayout({
  titel,
  kernsatz,
  einleitung,
  children,
}: {
  titel: string;
  /** Steht groß und fett direkt unter der Überschrift. Die Hauptaussage. */
  kernsatz?: string;
  einleitung?: string;
  children: ReactNode;
}) {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="w-full border-b border-border">
        <div className="container flex h-16 items-center justify-between gap-6">
          <Link href="/">
            <img
              src="/images/dubon-logo.png"
              alt="Dübon Engineering"
              className="h-10 cursor-pointer"
            />
          </Link>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setLanguage(language === "en" ? "de" : "en")}
          >
            {language === "en" ? "DE" : "EN"}
          </Button>
        </div>
      </header>

      <main className="container flex-1 py-16 md:py-24">
        <h1
          className={`${SPALTE} font-display text-4xl font-bold tracking-tight md:text-5xl`}
        >
          {titel}
        </h1>
        {/*
          Der Kernsatz steht auf eigener Fläche, nicht nur in größerer Schrift.
          Als Fließtext unter der Überschrift wird er überlesen; mit Akzentlinie
          und abgesetztem Grund ist er eine andere Oberfläche, und das Auge
          landet dort. Dieselbe Behandlung wie die Rollenklärung im
          Kinetik-Bereich — deshalb border-l und kein Kasten mit Rahmen.
        */}
        {kernsatz && (
          <div className="mt-8 max-w-4xl border-l-4 border-primary bg-secondary px-6 py-6 md:px-8 md:py-8">
            <p className="max-w-[46rem] text-xl font-medium leading-snug md:text-2xl">
              {kernsatz}
            </p>
          </div>
        )}
        {einleitung && (
          <p
            className={`mt-4 ${SPALTE} text-sm leading-relaxed text-muted-foreground`}
          >
            {einleitung}
          </p>
        )}
        {children}
      </main>

      <footer className="border-t border-border py-8">
        <div className="container flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <span>Dübon Engineering GmbH</span>
          <Link href="/about" className="hover:text-foreground">
            {t.about.title}
          </Link>
          <Link href="/motiona" className="hover:text-foreground">
            {t.motiona.title}
          </Link>
          <Link href="/videos" className="hover:text-foreground">
            {t.videos.title}
          </Link>
          <Link href="/playground" className="hover:text-foreground">
            {t.playground.title}
          </Link>
          <a
            href={t.systemplaner.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground"
          >
            {t.systemplaner.hinweis}
          </a>
          <Link href="/imprint" className="hover:text-foreground">
            {t.footer.imprint}
          </Link>
          {/* Es gibt keinen footer.privacy-Schlüssel; die Startseite löst das
              an ihrer Fußzeile genauso auf. */}
          <Link href="/privacy" className="hover:text-foreground">
            {language === "de" ? "Datenschutz" : "Privacy Policy"}
          </Link>
        </div>
      </footer>
    </div>
  );
}

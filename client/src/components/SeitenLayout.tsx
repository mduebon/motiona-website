/**
 * Gerüst für öffentliche Unterseiten (Über uns, Videos, Kinetakt, Playground).
 *
 * Warum überhaupt: Die Startseite ist eine lange Seite mit klebendem Kopf,
 * ihre Navigation besteht aus Ankern (#features, #products). Auf einer eigenen
 * Route greifen die nicht. Impressum und Datenschutz haben deshalb bis heute
 * gar keinen Kopf — wer dort landet, kommt nur über den Zurück-Knopf des
 * Browsers weiter. Diese beiden neuen Seiten bekommen stattdessen einen
 * schlanken Kopf mit Logo und Sprachumschalter.
 *
 * Kopf und Fuß kommen inzwischen aus SeitenRahmen, für alle öffentlichen
 * Seiten gleich. Hier bleibt der Seitenkopf nach dem Stitch-Entwurf: weißes
 * Band mit Überschrift, darunter der Inhalt auf der hellgrauen Fläche.
 *
 * Farben über die Tokens, nicht als Hex-Werte — so steht es in CLAUDE.md.
 */

import type { ReactNode } from "react";
import SeitenRahmen from "@/components/SeitenRahmen";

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
  return (
    <SeitenRahmen>
      <section className="border-b border-border bg-card">
        <div className="container py-12 md:py-16">
          <h1
            className={`${SPALTE} text-[32px] leading-[38px] md:text-5xl md:leading-[54px]`}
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
            <div className="mt-8 max-w-4xl rounded-r-xl border-l-4 border-primary bg-accent/60 px-6 py-6 md:px-8 md:py-8">
              <p className="max-w-[46rem] text-xl font-medium leading-snug md:text-2xl">
                {kernsatz}
              </p>
            </div>
          )}
          {einleitung && (
            <p
              className={`mt-4 ${SPALTE} text-[15px] leading-6 text-muted-foreground`}
            >
              {einleitung}
            </p>
          )}
        </div>
      </section>
      <div className="container pb-16 md:pb-24">{children}</div>
    </SeitenRahmen>
  );
}

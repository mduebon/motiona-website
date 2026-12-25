/**
 * Unterleiste des Kinetakt-Bereichs: steht direkt unter dem Kopf auf jeder
 * Seite unter /kinetakt und verbindet Übersicht, Automation, CNC und
 * Playground. Die Quickstarts gehören zu ihrem Produkt: Auf ihnen bleibt
 * dessen Eintrag hervorgehoben.
 *
 * Die Dokumentation liegt auf dem Playground-Host (DOKU) und steht als
 * externer Link am Ende, mit Pfeil wie der Systemplaner im Hauptmenü.
 *
 * Nicht klebend: Die Kinetakt-Seite springt auf Anker (#demos), eine zweite
 * klebende Leiste würde die Überschriften dort verdecken.
 */

import { ExternalLink } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import { DOKU } from "@/lib/playground";

/**
 * Kinetakt-Zeichen in den Farben der Marke: weißes Zeichen auf blauer Kachel
 * (#185FA5). Quelle:
 * MotionA/marketing_material/brand/kinetakt/kinetakt_icon_small.svg, die
 * Fassung mit kräftigen Strichen für kleine Größen. Das Blau gehört zur
 * Produktmarke und steht deshalb in der Datei, nicht als Token: Die
 * einfarbige Fassung in Petrol war zu schwach zu sehen.
 */
export function KinetaktZeichen({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <img
      src="/images/kinetakt-icon.svg"
      alt=""
      aria-hidden="true"
      className={`inline-block shrink-0 ${className}`}
    />
  );
}

export const KINETAKT_SEITEN = [
  "/kinetakt",
  "/kinetakt/automation",
  "/kinetakt/cnc",
  "/kinetakt/playground",
] as const;

/** Unterseiten ohne eigenen Eintrag und der Eintrag, zu dem sie gehören. */
const GEHOERT_ZU: Record<string, string> = {
  "/kinetakt/beispiele": "/kinetakt/automation",
  "/kinetakt/cnc/anleitung": "/kinetakt/cnc",
};

export default function KinetaktLeiste() {
  const { t } = useLanguage();
  const [ort] = useLocation();
  const namen = [
    t.motiona.uebersicht,
    t.automation.kurz,
    t.cnc.kurz,
    t.playground.title,
  ];

  return (
    <nav
      aria-label={t.motiona.bereich}
      className="border-b border-border bg-card"
    >
      <div className="container flex items-center gap-6 overflow-x-auto">
        <span className="section-label flex shrink-0 items-center gap-2">
          <KinetaktZeichen />
          {t.motiona.title}
        </span>
        {KINETAKT_SEITEN.map((href, i) => {
          const aktiv = (GEHOERT_ZU[ort] ?? ort) === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={ort === href ? "page" : aktiv ? "true" : undefined}
              className={`flex min-h-11 shrink-0 items-center border-b-2 text-sm font-semibold transition-colors duration-150 ${aktiv ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-primary"}`}
            >
              {namen[i]}
            </Link>
          );
        })}
        <a
          href={DOKU}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-11 shrink-0 items-center gap-1 border-b-2 border-transparent text-sm font-semibold text-muted-foreground transition-colors duration-150 hover:text-primary"
        >
          {t.motiona.dokumentation.titel}
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </nav>
  );
}

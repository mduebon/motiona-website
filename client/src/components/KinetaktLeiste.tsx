/**
 * Unterleiste des Kinetakt-Bereichs: steht direkt unter dem Kopf auf jeder
 * Seite unter /kinetakt und verbindet Übersicht, Playground und CNC.
 *
 * Die Dokumentation kommt als Eintrag dazu, sobald es sie gibt (intern unter
 * /kinetakt/dokumentation oder als externer Link, noch offen).
 *
 * Nicht klebend: Die Kinetakt-Seite springt auf Anker (#demos), eine zweite
 * klebende Leiste würde die Überschriften dort verdecken.
 */

import { Link, useLocation } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";

export const KINETAKT_SEITEN = [
  "/kinetakt",
  "/kinetakt/playground",
  "/kinetakt/cnc",
] as const;

export default function KinetaktLeiste() {
  const { t } = useLanguage();
  const [ort] = useLocation();
  const namen = [t.motiona.uebersicht, t.playground.title, t.cnc.kurz];

  return (
    <nav
      aria-label={t.motiona.bereich}
      className="border-b border-border bg-card"
    >
      <div className="container flex items-center gap-6 overflow-x-auto">
        <span className="section-label shrink-0">{t.motiona.title}</span>
        {KINETAKT_SEITEN.map((href, i) => {
          const aktiv = ort === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={aktiv ? "page" : undefined}
              className={`flex min-h-11 shrink-0 items-center border-b-2 text-sm font-semibold transition-colors duration-150 ${aktiv ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-primary"}`}
            >
              {namen[i]}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

/**
 * Bausteine nach dem Stitch-Entwurf, gemeinsam für Startseite und
 * Kinetakt-Seite: Knöpfe, Karte, Symbolfeld, Abschnitt mit Kopf, Förderleiste.
 */

import type { ComponentType, ReactNode } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

/* Knöpfe wie im Entwurf: 48 px hoch, kleiner Radius, halbfette Beschriftung */
export const KNOPF =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-6 text-sm font-semibold transition-colors duration-150";
export const KNOPF_PRIMAER = `${KNOPF} bg-primary text-primary-foreground hover:bg-primary/90`;
export const KNOPF_SEKUNDAER = `${KNOPF} border border-border bg-card text-primary hover:bg-accent/50`;

/* Karte mit feiner Linie; auf weißem Grund hellgrau (bg-background), sonst weiß */
export const KARTE = "rounded-xl border border-border";

/* Quadratisches Symbolfeld in zartem Grün (Stitch: primary-container) */
export function Symbol({
  icon: Icon,
}: {
  icon: ComponentType<{ className?: string }>;
}) {
  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
      <Icon className="h-5 w-5" />
    </span>
  );
}

/** Abschnittskopf: Versalzeile und Überschrift links, Erläuterung darunter. */
export function Kopf({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-8 flex max-w-2xl flex-col gap-2">
      <div className="section-label">{label}</div>
      <h2 className="text-[26px] leading-8 md:text-[34px] md:leading-[42px]">
        {title}
      </h2>
      {description && (
        <p className="mt-1 text-[15px] leading-6 text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  );
}

export function Abschnitt({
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

/**
 * Textlinks auf einzelne Seiten des Systemplaners. Ohne nofollow, damit
 * Google die Unterseiten von hier aus findet.
 */
export function SystemplanerLinks({
  bereich,
  className = "",
}: {
  bereich: "start" | "bauformen" | "cnc" | "beispiele";
  className?: string;
}) {
  const { t } = useLanguage();
  const { text, ziele } = t.systemplaner.links[bereich];
  return (
    <p
      className={`flex flex-wrap items-baseline gap-x-4 text-[15px] leading-6 text-muted-foreground ${className}`}
    >
      <span>{text}</span>
      {ziele.map(ziel => (
        <a
          key={ziel.pfad}
          href={t.systemplaner.url + ziel.pfad}
          target="_blank"
          rel="noopener noreferrer"
          className="py-1 font-semibold text-primary underline underline-offset-4 hover:no-underline"
        >
          {ziel.label}
        </a>
      ))}
    </p>
  );
}

/** Logos der Förderer, schmale Leiste wie im Entwurf. */
export function Foerderleiste() {
  const { t } = useLanguage();
  return (
    <section className="border-b border-border bg-muted">
      <div className="container flex flex-col items-start gap-4 py-6 md:flex-row md:items-center md:justify-between">
        <div className="section-label text-muted-foreground">
          {t.supporters.label}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {t.supporters.partners.map(partner => (
            <div
              key={partner.name}
              className="flex h-16 w-40 items-center justify-center rounded-lg border border-border bg-white px-3"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="max-h-12 w-auto max-w-full object-contain"
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


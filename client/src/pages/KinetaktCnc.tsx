/**
 * Kinetakt CNC — Grundpaket für einfache CNC-Maschinen mit Bedienseite.
 *
 * Aufbau in der Sprache der Kinetakt-Seite: Aufmacher mit Bildkarte (bis der
 * Screenshot da ist, eine gestrichelte Platzhalterkarte), „G-Code und
 * Kinetakt" mit vier Karten (Programm, Nullpunkte und
 * Antasten, Werkstückmodell, Diagnose), Simulator mit dem Formular für den
 * Zugangslink (product=cnc, siehe ZugangFormular), Förderleiste, Kontakt.
 *
 * Die Aussagen in translations.ts (t.cnc) stützen sich auf den Plan der
 * Bedienseite im MotionA-Repo (siehe Kommentar dort).
 */

import {
  Activity,
  ArrowRight,
  Box,
  Crosshair,
  FileCode,
  Mail,
} from "lucide-react";
import { Link } from "wouter";
import SeitenRahmen from "@/components/SeitenRahmen";
import KinetaktLeiste from "@/components/KinetaktLeiste";
import ZugangFormular from "@/components/ZugangFormular";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  Abschnitt,
  Foerderleiste,
  KARTE,
  Kopf,
  KNOPF_PRIMAER,
  KNOPF_SEKUNDAER,
  Symbol,
} from "@/components/Bausteine";

export default function KinetaktCnc() {
  const { t } = useLanguage();
  const s = t.cnc;

  return (
    <SeitenRahmen>
      <KinetaktLeiste />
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
                {s.tagline}
              </p>
              <h1 className="text-[32px] leading-[38px] md:text-5xl md:leading-[54px]">
                {s.title}
              </h1>
              <p className="text-lg font-medium leading-7 md:text-xl">
                {s.heroSatz}
              </p>
              <p className="max-w-xl text-[15px] leading-6 text-muted-foreground">
                {s.intro}
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#ausprobieren" className={KNOPF_PRIMAER}>
                  {s.ausprobierenKnopf}
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link href="/about" className={KNOPF_SEKUNDAER}>
                  <Mail className="h-4 w-4" />
                  {s.kontaktKnopf}
                </Link>
              </div>
            </div>

            {/* Bildkarte für die Oberfläche. Wenn der Screenshot da ist:
                <img> nach /images/kinetakt-cnc/ statt des Platzhalters. */}
            <div className="lg:col-span-6">
              <figure className="overflow-hidden rounded-2xl border border-foreground bg-foreground">
                <div className="flex items-center gap-2 border-b border-background/10 bg-background/5 px-6 py-3 font-mono text-[13px] leading-5 text-background">
                  <span
                    className="h-2.5 w-2.5 rounded-full bg-signal"
                    aria-hidden="true"
                  />
                  {s.gui}
                </div>
                <div className="p-4">
                  <div className="flex aspect-video items-center justify-center rounded-lg border border-dashed border-background/30 text-[13px] text-background/70">
                    {s.guiFolgt}
                  </div>
                </div>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ G-Code und Kinetakt */}
      <Abschnitt weiss>
        <Kopf label={s.gcodeLabel} title={s.gcodeH} description={s.gcodeText} />
        {/* Kein Kernsatz hier: Bei G-Code ist der Weg fest programmiert, der
            Satz träfe nicht zu. Er steht auf /kinetakt. */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[FileCode, Crosshair, Box, Activity].map((icon, i) => {
            const punkt = s.was[i];
            if (!punkt) return null;
            return (
              <article
                key={punkt.titel}
                className={`${KARTE} flex h-full flex-col gap-2 bg-background p-6`}
              >
                <Symbol icon={icon} />
                <h3 className="mt-1 text-lg">{punkt.titel}</h3>
                <p className="text-[15px] leading-6 text-muted-foreground">
                  {punkt.text}
                </p>
              </article>
            );
          })}
        </div>
        <Link
          href="/kinetakt/cnc/anleitung"
          className={`${KNOPF_SEKUNDAER} mt-6`}
        >
          {t.cncAnleitung.verweis}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </Abschnitt>

      {/* ------------------------------------------------ Simulator, Zugang */}
      <Abschnitt id="ausprobieren">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="flex flex-col items-start lg:col-span-6">
            <Kopf
              label={s.grundlageLabel}
              title={s.grundlageH}
              description={s.grundlageText}
            />
            <Link href="/kinetakt/playground" className={KNOPF_SEKUNDAER}>
              {s.playgroundLink}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <ZugangFormular
            produkt="cnc"
            titel={s.zugangH}
            text={s.zugang}
            className="lg:col-span-6"
          />
        </div>
      </Abschnitt>

      {/* ------------------------------------------------ Förderung */}
      <Foerderleiste />

      {/* ------------------------------------------------ Kontakt */}
      <section className="py-16">
        <div className="container">
          <div
            className={`${KARTE} flex flex-col items-start gap-6 bg-card p-6 md:flex-row md:items-center md:justify-between md:p-8`}
          >
            <h2 className="font-body text-2xl font-semibold">{s.kontakt}</h2>
            <Link href="/about" className={KNOPF_PRIMAER}>
              <Mail className="h-4 w-4" />
              {s.kontaktLink}
            </Link>
          </div>
        </div>
      </section>
    </SeitenRahmen>
  );
}

/**
 * Kinetakt CNC, Anleitung — für Benutzer, die ein G-Code-Programm haben und es
 * auf ihrer Anlage fahren wollen. Keine Python-API, keine Produktwerbung.
 *
 * Aufbau: Aufmacher mit der Bedienseite, drei Anlagen (Portal,
 * Zwillingsportal, Portal mit Förderband), fünf Schritte mit Bildern,
 * G-Code-Zeilen erklärt, eine Bedienseite für alle Anlagen, Ausprobieren.
 *
 * Die Bilder liegen unter /images/kinetakt-cnc/ und zeigen die Bedienseite und
 * die Maschinen aus dem Simulator; jede Maschine trägt die Marke „Simulation".
 */

import { ArrowRight, Download } from "lucide-react";
import { Link } from "wouter";
import SeitenRahmen from "@/components/SeitenRahmen";
import KinetaktLeiste from "@/components/KinetaktLeiste";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  Abschnitt,
  KARTE,
  Kopf,
  KNOPF_PRIMAER,
  KNOPF_SEKUNDAER,
} from "@/components/Bausteine";

const BILDER = "/images/kinetakt-cnc";

/* Beispieldatei zu Schritt 1. Ohne Spindel, Werkzeug und Nullpunktwahl, weil
   die Online-Demo diese Befehle noch ablehnt; in der Demo getestet. */
const BEISPIELDATEI = "/beispiele/beispiel-rahmen.nc";

/* Bilder der Anlagen, in der Reihenfolge von s.maschinen */
const MASCHINEN_BILDER = ["portal.webp", "zwillingsportal.webp", "klebeportal.webp"];

function Bild({
  datei,
  text,
  sofort = false,
}: {
  datei: string;
  text: string;
  sofort?: boolean;
}) {
  return (
    <figure className={`${KARTE} overflow-hidden bg-card`}>
      <img
        src={`${BILDER}/${datei}`}
        alt={text}
        width={1600}
        height={1000}
        loading={sofort ? "eager" : "lazy"}
        decoding="async"
        className="block h-auto w-full"
      />
      <figcaption className="px-4 py-3 text-[13px] leading-5 text-muted-foreground">
        {text}
      </figcaption>
    </figure>
  );
}

export default function KinetaktCncAnleitung() {
  const { t } = useLanguage();
  const s = t.cncAnleitung;

  return (
    <SeitenRahmen>
      <KinetaktLeiste />

      {/* ------------------------------------------------ Aufmacher */}
      <section className="border-b border-border bg-card">
        <div className="container py-10 md:py-16">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="flex flex-col items-start gap-6 lg:col-span-5">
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
                <a href="#anlagen" className={KNOPF_PRIMAER}>
                  {s.maschinenKnopf}
                </a>
                <a href="#schritte" className={KNOPF_SEKUNDAER}>
                  {s.schritteKnopf}
                </a>
              </div>
            </div>
            <div className="lg:col-span-7">
              <Bild datei="programm.webp" text={s.bildProgramm} sofort />
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ Anlagen */}
      <Abschnitt id="anlagen">
        <Kopf
          label={s.maschinenLabel}
          title={s.maschinenH}
          description={s.maschinenText}
        />
        <div className="grid gap-4 lg:grid-cols-3">
          {s.maschinen.map((maschine, i) => {
            const datei = MASCHINEN_BILDER[i];
            return (
              <article
                key={maschine.titel}
                className={`${KARTE} flex h-full flex-col overflow-hidden bg-card`}
              >
                <div className="relative">
                  <img
                    src={`${BILDER}/${datei}`}
                    alt={maschine.bild}
                    width={1600}
                    height={1000}
                    loading="lazy"
                    decoding="async"
                    className="block h-auto w-full"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-card px-3 py-1 text-xs font-semibold text-primary">
                    {s.simulation}
                  </span>
                </div>
                <div className="flex flex-col gap-2 p-6">
                  <h3 className="text-xl">{maschine.titel}</h3>
                  <p className="text-[15px] font-semibold leading-6">
                    {maschine.wann}
                  </p>
                  <p className="text-[15px] leading-6 text-muted-foreground">
                    {maschine.text}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </Abschnitt>

      {/* ------------------------------------------------ Fünf Schritte */}
      <Abschnitt id="schritte" weiss>
        <Kopf
          label={s.schritteLabel}
          title={s.schritteH}
          description={s.schritteText}
        />
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <ol className="flex flex-col gap-8 lg:col-span-6">
            {s.schritte.map((schritt, i) => (
              <li key={schritt.titel} className="flex items-start gap-4">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent font-mono text-lg text-accent-foreground"
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="text-lg">{schritt.titel}</h3>
                  <p className="text-[15px] leading-6 text-muted-foreground">
                    {schritt.text}
                  </p>
                  {i === 0 && (
                    <p className="mt-1 text-[15px] leading-6 text-muted-foreground">
                      {s.beispielFrage}{" "}
                      <a
                        href={BEISPIELDATEI}
                        download
                        className="font-semibold text-primary hover:underline"
                      >
                        <Download
                          className="mr-1.5 inline h-4 w-4 align-[-3px]"
                          aria-hidden="true"
                        />
                        {s.beispielLink}
                      </a>
                      <br />
                      {s.beispielInfo}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
          <div className="flex flex-col gap-4 lg:col-span-6">
            <Bild datei="nullpunkte.webp" text={s.bildNullpunkte} />
            <Bild datei="antasten.webp" text={s.bildAntasten} />
          </div>
        </div>
      </Abschnitt>

      {/* ------------------------------------------------ G-Code erklärt */}
      <Abschnitt>
        <Kopf
          label={s.gcodeLabel}
          title={s.gcodeH}
          description={s.gcodeText}
        />
        <dl className={`${KARTE} max-w-3xl divide-y divide-border bg-card`}>
          {s.gcode.map(([zeile, bedeutung]) => (
            <div
              key={zeile}
              className="grid gap-1 px-6 py-4 sm:grid-cols-[13rem_1fr] sm:gap-6"
            >
              <dt className="font-mono text-[15px] leading-6 text-primary">
                {zeile}
              </dt>
              <dd className="text-[15px] leading-6 text-muted-foreground">
                {bedeutung}
              </dd>
            </div>
          ))}
        </dl>
      </Abschnitt>

      {/* ------------------------------------------------ Eine Bedienseite */}
      <Abschnitt weiss>
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Kopf
              label={s.seiteLabel}
              title={s.seiteH}
              description={s.seiteText}
            />
          </div>
          <div className="lg:col-span-7">
            <Bild datei="zwilling-bedienseite.webp" text={s.bildZwilling} />
          </div>
        </div>
      </Abschnitt>

      {/* ------------------------------------------------ Ausprobieren */}
      <section className="py-16">
        <div className="container">
          <div
            className={`${KARTE} flex flex-col items-start gap-6 bg-card p-6 md:flex-row md:items-center md:justify-between md:p-8`}
          >
            <div className="flex max-w-xl flex-col gap-2">
              <h2 className="font-body text-2xl font-semibold">
                {s.probierenH}
              </h2>
              <p className="text-[15px] leading-6 text-muted-foreground">
                {s.probierenText}
              </p>
            </div>
            {/* Einfache Links statt <Link>: Der Sprung auf #ausprobieren
                braucht das Laden der Seite (use-anker.ts). */}
            <div className="flex flex-wrap gap-4">
              <a href="/kinetakt/cnc#ausprobieren" className={KNOPF_PRIMAER}>
                {s.probierenKnopf}
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link href="/kinetakt/cnc" className={KNOPF_SEKUNDAER}>
                {s.cncLink}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SeitenRahmen>
  );
}

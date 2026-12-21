/**
 * Playground — Kinetakt im Browser ausprobieren. Teil des Kinetakt-Bereichs
 * unter /kinetakt/playground; /playground leitet per 301 hierher.
 *
 * Aufbau in der Sprache der Kinetakt-Seite: Aufmacher mit dem Formular für den
 * Zugangslink als Karte daneben, „Was Sie bekommen" als vier Karten, Dauer
 * einer Sitzung.
 *
 * Das Formular ist ein schlichtes HTML-POST an den Playground-Server
 * (PLAYGROUND_ORIGIN/link), kein fetch: Es funktioniert so auch ohne
 * JavaScript, und vor dem Absenden geht kein Request an den Playground-Host.
 * Das leere Feld h ist die Übergabe-Kennung aus dem Konfigurator; von dieser
 * Seite aus gibt es keine.
 */

import { Code, FileCode, MonitorSmartphone, Timer, View } from "lucide-react";
import KinetaktLeiste from "@/components/KinetaktLeiste";
import SeitenRahmen from "@/components/SeitenRahmen";
import { useLanguage } from "@/contexts/LanguageContext";
import { DOKU, PLAYGROUND_ORIGIN } from "@/lib/playground";
import {
  Abschnitt,
  KARTE,
  Kopf,
  KNOPF_PRIMAER,
  Symbol,
} from "@/components/Bausteine";

export default function Playground() {
  const { t } = useLanguage();
  const s = t.playground;

  return (
    <SeitenRahmen>
      <KinetaktLeiste />

      {/* ------------------------------------------------ Aufmacher, Zugang */}
      <section className="border-b border-border bg-card">
        <div className="container py-10 md:py-16">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="flex flex-col items-start gap-6 lg:col-span-6">
              <h1 className="text-[32px] leading-[38px] md:text-5xl md:leading-[54px]">
                {t.motiona.title} {s.title}
              </h1>
              <p className="text-lg font-medium leading-7 md:text-xl">
                {s.kernsatz}
              </p>
              <p className="max-w-xl text-[15px] leading-6 text-muted-foreground">
                {s.intro}
              </p>
            </div>

            <div className={`${KARTE} bg-background p-6 lg:col-span-6 md:p-8`}>
              <h2 className="font-body text-2xl font-semibold">{s.zugangH}</h2>
              <p className="mt-2 text-[15px] leading-6 text-muted-foreground">
                {s.zugang}
              </p>
              <form
                method="post"
                action={`${PLAYGROUND_ORIGIN}/link`}
                className="mt-6 flex flex-col gap-5"
              >
                <input type="hidden" name="h" value="" />
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-semibold">{s.emailLabel}</span>
                  <input
                    type="email"
                    name="email"
                    required
                    autoComplete="email"
                    className="min-h-12 rounded-lg border border-input bg-card px-3 text-base outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30"
                  />
                </label>
                <label className="flex items-start gap-3 text-[13px] leading-5 text-muted-foreground">
                  <input
                    type="checkbox"
                    name="consent"
                    value="1"
                    required
                    className="mt-0.5 h-4 w-4 shrink-0 accent-primary"
                  />
                  <span>
                    {s.consent}{" "}
                    <a
                      href={`${PLAYGROUND_ORIGIN}/datenschutz`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      {s.datenschutzLink}
                    </a>
                  </span>
                </label>
                <div>
                  <button type="submit" className={KNOPF_PRIMAER}>
                    {s.senden}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ Was Sie bekommen */}
      <Abschnitt>
        <Kopf label={s.title} title={s.wasH} />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[Code, FileCode, View, MonitorSmartphone].map((icon, i) => {
            const punkt = s.was[i];
            if (!punkt) return null;
            return (
              <article
                key={i}
                className={`${KARTE} flex h-full flex-col gap-3 bg-card p-6`}
              >
                <Symbol icon={icon} />
                <p className="text-[15px] leading-6 text-muted-foreground">
                  {punkt}
                </p>
              </article>
            );
          })}
        </div>
        <p className="mt-6 text-[15px] leading-6 text-muted-foreground">
          {s.doku}{" "}
          <a
            href={DOKU}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-primary hover:underline"
          >
            {s.dokuLink}
          </a>
          .
        </p>
      </Abschnitt>

      {/* ------------------------------------------------ Dauer */}
      <Abschnitt weiss>
        <div className="flex max-w-2xl items-start gap-4">
          <Symbol icon={Timer} />
          <div className="flex flex-col gap-2">
            <h2 className="font-body text-2xl font-semibold">{s.dauerH}</h2>
            <p className="text-[15px] leading-6 text-muted-foreground">
              {s.dauer}
            </p>
          </div>
        </div>
      </Abschnitt>
    </SeitenRahmen>
  );
}

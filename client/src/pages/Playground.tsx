/**
 * Playground — Kinetakt im Browser ausprobieren. Teil des Kinetakt-Bereichs
 * unter /kinetakt/playground; /playground leitet per 301 hierher.
 *
 * Aufbau in der Sprache der Kinetakt-Seite: Aufmacher mit dem Formular für den
 * Zugangslink als Karte daneben, „Was Sie bekommen" als vier Karten, Dauer
 * einer Sitzung. Das Formular steht in ZugangFormular.
 */

import { Code, FileCode, MonitorSmartphone, Timer, View } from "lucide-react";
import KinetaktLeiste from "@/components/KinetaktLeiste";
import SeitenRahmen from "@/components/SeitenRahmen";
import ZugangFormular from "@/components/ZugangFormular";
import { useLanguage } from "@/contexts/LanguageContext";
import { DOKU } from "@/lib/playground";
import { Abschnitt, KARTE, Kopf, Symbol } from "@/components/Bausteine";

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

            <ZugangFormular
              produkt="playground"
              titel={s.zugangH}
              text={s.zugang}
              className="lg:col-span-6"
            />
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

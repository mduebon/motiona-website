/**
 * MotionA — Landingpage des Produkts.
 *
 * Bündelt, was zu MotionA gehört: Kernsatz und Rollenklärung, Demos,
 * Playground, Doku, API, Bezug, Förderung. Die bisherige Doku-Seite
 * motiona.duebon-engineering.de soll hier aufgehen und später hierher
 * weiterleiten.
 *
 * Doku und API sind vorerst Platzhalter ohne Links, deutlich als solche
 * gekennzeichnet: Die Doku kommt als Release-Paket aus dem ActionGraph-Repo,
 * die API-Referenz erst mit der neuen API-Version. Jeder Platzhalter sagt,
 * was dort hinkommt und woher.
 *
 * Die Demos sind die drei Einstiegsvideos aus /videos (`kategorie:
 * "einstieg"` in translations.ts), damit Titel und Reihenfolge nur an einer
 * Stelle gepflegt werden.
 */

import { ArrowRight, Play } from "lucide-react";
import { Link } from "wouter";
import SeitenLayout, { SPALTE } from "@/components/SeitenLayout";
import VideoEmbed from "@/components/VideoEmbed";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { DAUER } from "@/lib/video-dauer";

const H2 = "font-display text-2xl font-bold tracking-tight md:text-3xl";

function Platzhalter({
  marke,
  titel,
  text,
}: {
  marke: string;
  titel: string;
  text: string;
}) {
  return (
    <div className="rounded-sm border-2 border-dashed border-border p-6">
      <div className="section-label text-muted-foreground">{marke}</div>
      <h3 className="mt-2 font-display text-lg font-bold tracking-tight">
        {titel}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {text}
      </p>
    </div>
  );
}

export default function Motiona() {
  const { t } = useLanguage();
  const s = t.motiona;
  const demos = t.videos.eintraege.filter(e => e.kategorie === "einstieg");

  return (
    <SeitenLayout titel={s.title} kernsatz={s.kernsatz} einleitung={s.intro}>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link href="/playground">
          <Button size="lg">
            {s.playgroundKnopf}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
        <a href="#demos">
          <Button size="lg" variant="outline">
            <Play className="mr-2 h-4 w-4" />
            {s.demosKnopf}
          </Button>
        </a>
      </div>

      {/* ------------------------------------------------ Was MotionA macht */}
      <section className={`mt-20 ${SPALTE}`}>
        <h2 className={H2}>{s.wasH}</h2>
        <ul className="mt-6 space-y-3 leading-relaxed text-foreground/90">
          {s.was.map((punkt, i) => (
            <li key={i} className="border-l-2 border-primary pl-4">
              {punkt}
            </li>
          ))}
        </ul>
      </section>

      {/* ------------------------------------------------ Demos */}
      <section id="demos" className="mt-20 scroll-mt-8">
        <h2 className={H2}>{s.demosH}</h2>
        <p className={`mt-4 ${SPALTE} leading-relaxed text-foreground/90`}>
          {s.demosIntro}
        </p>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {demos.map(e => {
            const id = e.varianten[0].id;
            return (
              <div key={id}>
                <VideoEmbed
                  id={id}
                  titel={e.titel}
                  dauer={DAUER[id]}
                  titelImFeld={false}
                  bildunterschrift={false}
                />
                <h3 className="mt-3 font-display text-base font-bold tracking-tight">
                  {e.titel}
                </h3>
              </div>
            );
          })}
        </div>
        <Link
          href="/videos"
          className="mt-6 inline-block font-medium text-primary hover:underline"
        >
          {s.alleVideos}
        </Link>
      </section>

      {/* ------------------------------------------------ Playground */}
      <section className={`mt-20 ${SPALTE}`}>
        <h2 className={H2}>{s.playgroundH}</h2>
        <p className="mt-6 leading-relaxed text-foreground/90">
          {s.playgroundText}
        </p>
        <Link href="/playground">
          <Button className="mt-6">
            {s.playgroundKnopf}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </section>

      {/* ------------------------------------------------ Doku */}
      <section className="mt-20">
        <h2 className={H2}>{s.dokuH}</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {s.doku.map(d => (
            <Platzhalter
              key={d.titel}
              marke={s.platzhalter}
              titel={d.titel}
              text={d.text}
            />
          ))}
        </div>
      </section>

      {/* ------------------------------------------------ API */}
      <section className="mt-20">
        <h2 className={H2}>{s.apiH}</h2>
        <div className={`mt-8 ${SPALTE}`}>
          <Platzhalter
            marke={s.platzhalter}
            titel={s.api.titel}
            text={s.api.text}
          />
        </div>
      </section>

      {/* ------------------------------------------------ Bezug */}
      <section className={`mt-20 ${SPALTE}`}>
        <h2 className={H2}>{s.bezugH}</h2>
        <p className="mt-6 leading-relaxed text-foreground/90">{s.bezugText}</p>
        <div className="mt-4 flex flex-col gap-2">
          <a
            href={t.rbtx.produkt}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary hover:underline"
          >
            {s.bezugRbtx}
          </a>
          <a
            href={t.systemplaner.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary hover:underline"
          >
            {t.systemplaner.hinweis}
          </a>
        </div>
      </section>

      {/* ------------------------------------------------ Förderung */}
      <section className="mt-20 border-t border-border pt-12">
        <h2 className={H2}>{s.foerderH}</h2>
        {/* Dieselben Logos und Kästen wie auf /about. */}
        <div className="mt-6 flex flex-wrap items-center gap-4">
          {t.supporters.partners.map(p => (
            <div
              key={p.name}
              className="flex h-16 w-36 items-center justify-center rounded-sm border border-border bg-white px-4"
            >
              <img
                src={p.logo}
                alt={p.name}
                className="max-h-10 w-auto max-w-full object-contain"
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}
        </div>
        <p className={`mt-8 ${SPALTE} leading-relaxed text-foreground/90`}>
          {s.kontakt}{" "}
          <Link href="/about" className="font-medium text-primary hover:underline">
            {s.kontaktLink}
          </Link>
        </p>
      </section>
    </SeitenLayout>
  );
}

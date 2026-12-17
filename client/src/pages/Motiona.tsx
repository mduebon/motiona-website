/**
 * MotionA — Landingpage des Produkts.
 *
 * Bündelt, was zu MotionA gehört: Kernsatz und Rollenklärung, Demos,
 * Playground, Doku, API, Bezug, Förderung. Die bisherige Doku-Seite
 * motiona.duebon-engineering.de soll hier aufgehen und später hierher
 * weiterleiten.
 *
 * Aufbau nach dem Stitch-Screen „MotionA — Produktseite" (Projekt
 * 6460301256328872172): Aufmacher mit dunkler Bildkarte, „Was MotionA macht"
 * als vier Karten, Demos als Videokarten, Playground als dunkelgrünes Band,
 * Bezug als zwei Karten, Doku und API kompakt, Förderleiste, Kontaktkarte.
 * Der Ablauf in drei Schritten aus dem Entwurf fehlt bewusst: Dafür gibt es
 * noch keinen abgestimmten Text.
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

import {
  ArrowRight,
  Boxes,
  ExternalLink,
  Mail,
  Network,
  Play,
  ShieldCheck,
  SlidersHorizontal,
  View,
  Cpu,
} from "lucide-react";
import { Link } from "wouter";
import SeitenRahmen from "@/components/SeitenRahmen";
import VideoEmbed from "@/components/VideoEmbed";
import { useLanguage } from "@/contexts/LanguageContext";
import { DAUER } from "@/lib/video-dauer";
import {
  Abschnitt,
  Foerderleiste,
  KARTE,
  Kopf,
  KNOPF,
  KNOPF_PRIMAER,
  KNOPF_SEKUNDAER,
  Symbol,
} from "@/components/Bausteine";

export default function Motiona() {
  const { t } = useLanguage();
  const s = t.motiona;
  const demos = t.videos.eintraege.filter(e => e.kategorie === "einstieg");

  return (
    <SeitenRahmen>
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
                MotionA · ActionGraph · Simulator
              </p>
              <h1 className="text-[32px] leading-[38px] md:text-5xl md:leading-[54px]">
                {s.title}
              </h1>
              {/*
                Der Kernsatz steht auf eigener Fläche, nicht nur in größerer
                Schrift: Er ist die Hauptaussage und darf nie verschwinden.
              */}
              <p className="rounded-r-xl border-l-4 border-primary bg-accent/60 px-5 py-4 text-xl font-medium leading-snug md:text-2xl">
                {s.kernsatz}
              </p>
              <p className="max-w-xl text-[15px] leading-6 text-muted-foreground">
                {s.intro}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/playground" className={KNOPF_PRIMAER}>
                  {s.playgroundKnopf}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a href="#demos" className={KNOPF_SEKUNDAER}>
                  <Play className="h-4 w-4" />
                  {s.demosKnopf}
                </a>
              </div>
            </div>

            {/* Dunkle Bildkarte wie im Entwurf: Bildschirmfoto der Steuerung */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-foreground bg-foreground">
                <div className="flex items-center justify-between gap-4 border-b border-background/10 bg-background/5 px-6 py-3 font-mono text-[13px] leading-5">
                  <span className="flex items-center gap-2 text-background">
                    <span
                      className="h-2.5 w-2.5 rounded-full bg-signal"
                      aria-hidden="true"
                    />
                    MotionA
                  </span>
                  <span className="text-signal">ActionGraph</span>
                </div>
                <div className="p-4">
                  <img
                    src="/images/caroussel/Screenshot 2026-02-18 110631.webp"
                    alt="MotionA Interface Screenshot"
                    className="aspect-video w-full rounded-lg object-cover"
                    fetchPriority="high"
                    decoding="async"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ Was MotionA macht */}
      <Abschnitt>
        <Kopf label="MotionA" title={s.wasH} />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[Boxes, Network, View, ShieldCheck].map((icon, i) => {
            const punkt = s.was[i];
            if (!punkt) return null;
            return (
              <article
                key={i}
                className={`${KARTE} flex h-full flex-col gap-3 bg-card p-6`}
              >
                <Symbol icon={icon} />
                <p className="text-[15px] leading-6">{punkt}</p>
              </article>
            );
          })}
        </div>
      </Abschnitt>

      {/* ------------------------------------------------ Demos */}
      <Abschnitt id="demos" weiss>
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex max-w-2xl flex-col gap-2">
            <div className="section-label">{t.videos.title}</div>
            <h2 className="text-[26px] leading-8 md:text-[34px] md:leading-[42px]">
              {s.demosH}
            </h2>
            <p className="mt-1 text-[15px] leading-6 text-muted-foreground">
              {s.demosIntro}
            </p>
          </div>
          <Link
            href="/videos"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            {s.alleVideos}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {demos.map(e => {
            const id = e.varianten[0].id;
            return (
              <div
                key={id}
                className={`${KARTE} flex flex-col overflow-hidden bg-background`}
              >
                <div className="border-b border-border p-2">
                  <VideoEmbed
                    id={id}
                    titel={e.titel}
                    dauer={DAUER[id]}
                    titelImFeld={false}
                    bildunterschrift={false}
                  />
                </div>
                <h3 className="p-6 text-base">{e.titel}</h3>
              </div>
            );
          })}
        </div>
      </Abschnitt>

      {/* ------------------------------------------------ Playground */}
      <section
        id="playground"
        className="bg-primary py-16 text-primary-foreground"
      >
        <div className="container grid items-center gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-7">
            <div className="section-label text-signal">
              MotionA {s.playgroundH}
            </div>
            <h2 className="text-[26px] leading-8 text-primary-foreground md:text-[34px] md:leading-[42px]">
              {s.playgroundText}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <Link
              href="/playground"
              className={`${KNOPF} w-full bg-signal text-accent-foreground hover:bg-accent`}
            >
              {s.playgroundKnopf}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ Bezug */}
      <Abschnitt>
        <Kopf label="MotionA-Spark" title={s.bezugH} description={s.bezugText} />
        <div className="grid gap-6 md:grid-cols-2">
          <a
            href={t.rbtx.produkt}
            target="_blank"
            rel="noopener noreferrer"
            className={`${KARTE} flex items-center justify-between gap-4 bg-card p-6 transition-colors duration-150 hover:border-primary`}
          >
            <span className="flex items-center gap-4">
              <Symbol icon={Cpu} />
              <span className="text-base font-semibold">{s.bezugRbtx}</span>
            </span>
            <ExternalLink className="h-4 w-4 shrink-0 text-primary" />
          </a>
          <a
            href={t.systemplaner.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`${KARTE} flex items-center justify-between gap-4 bg-card p-6 transition-colors duration-150 hover:border-primary`}
          >
            <span className="flex items-center gap-4">
              <Symbol icon={SlidersHorizontal} />
              <span className="text-base font-semibold">
                {t.systemplaner.hinweis}
              </span>
            </span>
            <ExternalLink className="h-4 w-4 shrink-0 text-primary" />
          </a>
        </div>
      </Abschnitt>

      {/* ------------------------------------------------ Doku und API */}
      <Abschnitt weiss>
        <Kopf label={s.platzhalter} title={`${s.dokuH} · ${s.apiH}`} />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[...s.doku, s.api].map(d => (
            <div
              key={d.titel}
              className="flex flex-col gap-2 rounded-xl border-2 border-dashed border-border bg-background p-6"
            >
              <div className="section-label text-muted-foreground">
                {s.platzhalter}
              </div>
              <h3 className="text-base">{d.titel}</h3>
              <p className="text-[13px] leading-5 text-muted-foreground">
                {d.text}
              </p>
            </div>
          ))}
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

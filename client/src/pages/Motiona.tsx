/**
 * Kinetakt — Landingpage des Produkts.
 *
 * Bündelt, was zu Kinetakt gehört: Kernsatz und Rollenklärung, der Einstieg
 * in Kinetakt CNC oder Kinetakt Automation (zwei Kacheln), Demos,
 * Playground, Doku, API, Bezug, Förderung. Die bisherige Doku-Seite
 * motiona.duebon-engineering.de soll hier aufgehen und später hierher
 * weiterleiten.
 *
 * Aufbau nach dem Stitch-Screen „Kinetakt — Produktseite" (Projekt
 * 6460301256328872172): Aufmacher mit dunkler Bildkarte, „Was Kinetakt macht"
 * als vier Karten, „Wann Kinetakt passt" und die Kinematiken (beides früher
 * auf der Startseite), Artikel und App Notes nach den Demos, Demos als Videokarten, Playground als dunkelgrünes Band,
 * Bezug als zwei Karten, Doku und API kompakt, Förderleiste, Kontaktkarte.
 * Der Ablauf in drei Schritten aus dem Entwurf fehlt bewusst: Dafür gibt es
 * noch keinen abgestimmten Text.
 *
 * Doku und API sind ausgeblendet, bis es Inhalte gibt: Die Doku kommt als
 * Release-Paket aus dem ActionGraph-Repo, die API-Referenz erst mit der neuen
 * API-Version. Was dort hinkommt, steht in translations.ts (s.doku, s.api).
 *
 * Die Demos sind die drei Einstiegsvideos aus /videos (`kategorie:
 * "einstieg"` in translations.ts), damit Titel und Reihenfolge nur an einer
 * Stelle gepflegt werden.
 */

import {
  ArrowLeftRight,
  ArrowRight,
  BookOpen,
  ClipboardList,
  History,
  RotateCcw,
  Boxes,
  FileText,
  Layers,
  PlayCircle,
  ExternalLink,
  Mail,
  Network,
  Play,
  ShieldCheck,
  SlidersHorizontal,
  View,
  Cpu,
  Timer,
} from "lucide-react";
import { Link } from "wouter";
import SeitenRahmen, { ARTIKEL, PLAYLIST } from "@/components/SeitenRahmen";
import { DOKU } from "@/lib/playground";
import KinetaktLeiste from "@/components/KinetaktLeiste";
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
  SystemplanerLinks,
} from "@/components/Bausteine";

/** Video zum Beispiel im Aufmacher: ein Prompt, drei Maschinen. */
const BEISPIEL = "RgzSc_ilglc";

export default function Motiona() {
  const { t } = useLanguage();
  const s = t.motiona;
  const demos = t.videos.eintraege.filter(e => e.kategorie === "einstieg");
  const beispielTitel =
    t.videos.eintraege.find(e => e.varianten.some(v => v.id === BEISPIEL))
      ?.titel ?? s.beispielLabel;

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
                <Link href="/kinetakt/playground" className={KNOPF_PRIMAER}>
                  {s.playgroundKnopf}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a href="#demos" className={KNOPF_SEKUNDAER}>
                  <Play className="h-4 w-4" />
                  {s.demosKnopf}
                </a>
              </div>
            </div>

            {/* Dunkle Karte wie im Entwurf, mit dem Beispiel zum Kernsatz:
                Video erst nach Klick (VideoEmbed), darunter die Erklärung */}
            <div className="lg:col-span-6">
              <figure className="overflow-hidden rounded-2xl border border-foreground bg-foreground">
                <div className="flex items-center justify-between gap-4 border-b border-background/10 bg-background/5 px-6 py-3 font-mono text-[13px] leading-5">
                  <span className="flex items-center gap-2 text-background">
                    <span
                      className="h-2.5 w-2.5 rounded-full bg-signal"
                      aria-hidden="true"
                    />
                    {s.beispielLabel}
                  </span>
                  <span className="text-signal">{s.beispielMaschinen}</span>
                </div>
                <div className="p-4">
                  <VideoEmbed
                    id={BEISPIEL}
                    titel={beispielTitel}
                    dauer={DAUER[BEISPIEL]}
                    titelImFeld={false}
                    bildunterschrift={false}
                  />
                </div>
                <figcaption className="px-6 pb-5 text-[13px] leading-5 text-background/80">
                  {s.beispiel}
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ Einstieg: CNC oder Automation */}
      <Abschnitt id="einstieg">
        <Kopf label={s.wahlLabel} title={s.wahlH} description={s.wahlText} />
        <div className="grid gap-6 md:grid-cols-2">
          {[
            {
              ...s.wahlCnc,
              bild: "/images/kinetakt-cnc/bedienseite.webp",
              titel: t.cnc.title,
              mehr: "/kinetakt/cnc",
              quickstart: "/kinetakt/cnc/anleitung",
              quickstartName: t.cncAnleitung.kurz,
            },
            {
              ...s.wahlAutomation,
              bild: "/images/kinetakt-beispiele/maschine-beladen.webp",
              titel: t.automation.title,
              mehr: "/kinetakt/automation",
              quickstart: "/kinetakt/beispiele",
              quickstartName: t.beispiele.kurz,
            },
          ].map(wahl => (
            <article
              key={wahl.mehr}
              className={`${KARTE} flex flex-col overflow-hidden bg-card`}
            >
              <img
                src={wahl.bild}
                alt={wahl.alt}
                className="aspect-[16/10] w-full border-b border-border object-cover"
                loading="lazy"
                decoding="async"
              />
              <div className="flex grow flex-col items-start gap-3 p-6">
                <h3 className="text-2xl">{wahl.titel}</h3>
                <p className="text-lg font-medium leading-7">{wahl.satz}</p>
                <p className="text-[15px] leading-6 text-muted-foreground">
                  {wahl.text}
                </p>
                <div className="mt-auto flex flex-wrap gap-4 pt-3">
                  <Link href={wahl.mehr} className={KNOPF_PRIMAER}>
                    {wahl.link}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link href={wahl.quickstart} className={KNOPF_SEKUNDAER}>
                    {wahl.quickstartName}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Abschnitt>

      {/* ------------------------------------------------ So sieht ein Programm aus */}
      <Abschnitt weiss>
        <Kopf
          label={s.programmLabel}
          title={s.programmH}
          description={s.programmIntro}
        />
        <pre className="overflow-x-auto rounded-2xl border border-foreground bg-foreground p-6 font-mono text-[13px] leading-6 text-background">
          <code>{s.programmCode}</code>
        </pre>
        <p className="mt-4 max-w-2xl text-[15px] leading-6 text-muted-foreground">
          {s.programmNachsatz}
        </p>
      </Abschnitt>

      {/* ------------------------------------------------ So funktioniert Kinetakt */}
      <Abschnitt>
        <Kopf label="Kinetakt" title={s.wasH} />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[Timer, Boxes, Network, ShieldCheck, View].map((icon, i) => {
            const punkt = s.was[i];
            if (!punkt) return null;
            return (
              <article
                key={punkt.titel}
                className={`${KARTE} flex h-full flex-col gap-2 bg-card p-6`}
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
      </Abschnitt>

      {/* ------------------------------------------------ Replay */}
      <Abschnitt weiss>
        <Kopf
          label={s.replayLabel}
          title={s.replayH}
          description={s.replayText}
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[History, RotateCcw, View, ClipboardList].map((icon, i) => {
            const punkt = s.replay[i];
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
      </Abschnitt>

      {/* ------------------------------------------------ Wann Kinetakt passt */}
      <Abschnitt>
        <Kopf label={s.passtLabel} title={s.passtH} />
        <div className="grid gap-4 md:grid-cols-3">
          {[ArrowLeftRight, Cpu, Layers].map((icon, i) => {
            const punkt = s.passt[i];
            if (!punkt) return null;
            return (
              <article
                key={punkt.titel}
                className={`${KARTE} flex h-full flex-col gap-2 bg-card p-6`}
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
      </Abschnitt>

      {/* ------------------------------------------------ Kinematiken */}
      <Abschnitt weiss>
        <Kopf
          label={t.versatility.label}
          title={t.versatility.title}
          description={t.versatility.description}
        />
        <div className={`${KARTE} mb-4 bg-white p-4`}>
          <img
            src="/images/robot-types-illustration.webp"
            alt="Robot Types: SCARA, Delta, Gantry, Cobot, Custom"
            className="h-auto w-full"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {t.versatility.robots.map(robot => (
            <div
              key={robot.title}
              className={`${KARTE} flex h-full flex-col gap-1 bg-background p-4`}
            >
              <h3 className="text-base">{robot.title}</h3>
              <p className="text-[13px] leading-5 text-muted-foreground">
                {robot.description}
              </p>
            </div>
          ))}
        </div>
        <SystemplanerLinks bereich="bauformen" className="mt-6" />
      </Abschnitt>

      {/* ------------------------------------------------ Demos */}
      <Abschnitt id="demos">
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
                className={`${KARTE} flex flex-col overflow-hidden bg-card`}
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

      {/* ------------------------------------------------ Artikel, App Notes */}
      <Abschnitt id="weiterlesen" weiss>
        <Kopf label={s.weiterlesenLabel} title={s.weiterlesenH} />
        <div className="grid gap-6 md:grid-cols-2">
          {/* Die App Note ist Platzhalter (url null): Karte ohne Link mit
              dem Vermerk „folgt", bis sie online ist. */}
          {[
            { ...s.artikel, url: ARTIKEL, icon: FileText },
            { ...s.appNote, url: null, icon: FileText },
            { ...s.dokumentation, url: DOKU, icon: BookOpen },
            { ...s.appNotes, url: PLAYLIST, icon: PlayCircle },
          ].map(eintrag => {
            const inhalt = (
              <span className="flex items-start gap-4">
                <Symbol icon={eintrag.icon} />
                <span className="flex flex-col gap-1">
                  <span className="text-base font-semibold">
                    {eintrag.titel}
                  </span>
                  <span className="font-mono text-[13px] text-muted-foreground">
                    {eintrag.untertitel}
                  </span>
                  <span className="mt-1 text-[13px] leading-5 text-muted-foreground">
                    {eintrag.text}
                  </span>
                </span>
              </span>
            );
            return eintrag.url ? (
              <a
                key={eintrag.titel}
                href={eintrag.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${KARTE} flex h-full items-start justify-between gap-4 bg-background p-6 transition-colors duration-150 hover:border-primary`}
              >
                {inhalt}
                <ExternalLink className="h-4 w-4 shrink-0 text-primary" />
              </a>
            ) : (
              <div
                key={eintrag.titel}
                className={`${KARTE} flex h-full items-start justify-between gap-4 border-dashed bg-background p-6`}
              >
                {inhalt}
                <span className="shrink-0 rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-accent-foreground">
                  {s.folgt}
                </span>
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
            <div className="section-label text-signal-soft">
              Kinetakt {s.playgroundH}
            </div>
            <h2 className="text-[26px] leading-8 text-primary-foreground md:text-[34px] md:leading-[42px]">
              {s.playgroundText}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <Link
              href="/kinetakt/playground"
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

      {/* Doku und API: ausgeblendet, bis es Inhalte gibt. Interne
          Platzhalter gehören nicht auf eine öffentliche Seite. Die Texte
          (s.dokuH, s.doku, s.apiH, s.api) bleiben in translations.ts und
          beschreiben, was dort hinkommt. */}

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

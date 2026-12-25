/**
 * Kinetakt Automation — Einstieg für Anlagen, die Teile bewegen, ohne G-Code.
 *
 * Gegenstück zu Kinetakt CNC und gleich aufgebaut: Aufmacher mit Bild, vier
 * Anlagen (die Beispiele des Quickstarts), „So arbeitet Kinetakt
 * Automation" mit vier Karten, dunkles Band zur Kombination mit CNC, Videos,
 * Förderleiste, Kontakt. Titel, Sätze und Bilder der Anlagen kommen aus
 * t.beispiele, damit sie nur an einer Stelle gepflegt werden.
 */

import {
  ArrowRight,
  Mail,
  Network,
  Radio,
  ShieldCheck,
  View,
} from "lucide-react";
import { Link } from "wouter";
import SeitenRahmen from "@/components/SeitenRahmen";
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

export default function KinetaktAutomation() {
  const { t } = useLanguage();
  const s = t.automation;
  const anlagen = t.beispiele.liste;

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
                <Link href="/kinetakt/beispiele" className={KNOPF_PRIMAER}>
                  {t.beispiele.kurz}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/about" className={KNOPF_SEKUNDAER}>
                  <Mail className="h-4 w-4" />
                  {s.kontaktKnopf}
                </Link>
              </div>
            </div>
            <figure className="overflow-hidden rounded-2xl border border-foreground bg-foreground lg:col-span-6">
              <img
                src={`/images/kinetakt-beispiele/${anlagen[0].id}.webp`}
                alt={anlagen[0].alt}
                width={1200}
                height={900}
                className="block h-auto w-full"
              />
              <figcaption className="px-6 py-3 text-[13px] leading-5 text-background/80">
                {t.beispiele.bildtext}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ Anlagen */}
      <Abschnitt id="anlagen" weiss>
        <Kopf
          label={s.anlagenLabel}
          title={s.anlagenH}
          description={s.anlagenText}
        />
        <div className="grid gap-6 md:grid-cols-2">
          {anlagen.map(a => (
            <Link
              key={a.id}
              href={`/kinetakt/beispiele#${a.id}`}
              className={`${KARTE} flex flex-col overflow-hidden bg-background transition-colors duration-150 hover:border-primary`}
            >
              <img
                src={`/images/kinetakt-beispiele/${a.id}.webp`}
                alt={a.alt}
                width={1200}
                height={900}
                className="h-auto w-full border-b border-border"
                loading="lazy"
                decoding="async"
              />
              <span className="flex flex-col gap-2 p-6">
                <h3 className="text-lg">{a.titel}</h3>
                <span className="text-[15px] leading-6 text-muted-foreground">
                  {a.satz}
                </span>
              </span>
            </Link>
          ))}
        </div>
        <SystemplanerLinks bereich="beispiele" className="mt-6" />
      </Abschnitt>

      {/* ------------------------------------------------ Arbeitsweise */}
      <Abschnitt>
        <Kopf label={s.wieLabel} title={s.wieH} description={s.wieText} />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[Network, Radio, ShieldCheck, View].map((icon, i) => {
            const punkt = s.wie[i];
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

      {/* ------------------------------------------------ Mit CNC kombinieren */}
      <section className="bg-primary py-16 text-primary-foreground">
        <div className="container grid items-center gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-8">
            <h2 className="text-[26px] leading-8 md:text-[34px] md:leading-[42px]">
              {s.kombiH}
            </h2>
            <p className="max-w-2xl text-[15px] leading-6 text-primary-foreground/80">
              {s.kombiText}
            </p>
          </div>
          <Link
            href="/kinetakt/cnc"
            className={`${KNOPF} bg-signal text-accent-foreground hover:bg-accent lg:col-span-4`}
          >
            {s.kombiLink}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* ------------------------------------------------ Videos */}
      <Abschnitt id="videos" weiss>
        <Kopf
          label={t.videos.title}
          title={s.videosH}
          description={s.videosText}
        />
        <div className="grid gap-x-8 gap-y-10 md:grid-cols-3">
          {s.videos.map(video => (
            <article key={video.id} className="flex flex-col gap-2">
              <VideoEmbed
                id={video.id}
                titel={video.titel}
                dauer={DAUER[video.id]}
                titelImFeld={false}
                bildunterschrift={false}
              />
              <h3 className="mt-2 text-lg">{video.titel}</h3>
              <p className="text-[15px] leading-6 text-muted-foreground">
                {video.text}
              </p>
            </article>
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

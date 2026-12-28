/**
 * Cyber Resilience Act — eigene Seite unter /cyber-resilience-act.
 *
 * Aufbau: Aufmacher mit Fristen-Satz, Fristen als Zeitleiste, Pflichten der
 * Hersteller, unser Beitrag (eigenes Produkt / Kinetakt), Rollenklärung,
 * Kontakt. Die Fristen sind fest im Text, nicht aus dem Datum berechnet:
 * Sonst liefern Server und Browser um Mitternacht verschiedenes HTML.
 */
import {
  ArrowRight,
  Boxes,
  ExternalLink,
  FileCheck,
  ListTree,
  Mail,
  Phone,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import SeitenRahmen from "@/components/SeitenRahmen";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  Abschnitt,
  KARTE,
  KNOPF,
  KNOPF_PRIMAER,
  KNOPF_SEKUNDAER,
  Kopf,
  Symbol,
} from "@/components/Bausteine";

export default function Cra() {
  const { t } = useLanguage();
  const s = t.cra;

  return (
    <SeitenRahmen>
      {/* ------------------------------------------------ Aufmacher */}
      <section className="border-b border-border bg-card">
        <div className="container py-10 md:py-16">
          <div className="flex max-w-4xl flex-col items-start gap-6">
            <p className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1.5 text-xs font-semibold text-accent-foreground">
              <span
                className="h-2 w-2 shrink-0 rounded-full bg-signal-deep"
                aria-hidden="true"
              />
              {s.label}
            </p>
            <h1 className="text-[32px] leading-[38px] md:text-5xl md:leading-[54px]">
              {s.title}
            </h1>
            <p className="max-w-2xl text-lg leading-7 text-muted-foreground md:text-xl md:leading-8">
              {s.intro}
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#kontakt" className={KNOPF_PRIMAER}>
                {s.kontaktKnopf}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#angebot" className={KNOPF_SEKUNDAER}>
                {s.angebotKnopf}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ Fristen */}
      <Abschnitt>
        <Kopf label={s.fristenLabel} title={s.fristenH} />
        <ol className="grid gap-4 md:grid-cols-3">
          {s.fristen.map((f, i) => (
            <li
              key={f.datum}
              className={`${KARTE} flex flex-col gap-3 p-6 ${
                i === s.fristen.length - 1
                  ? "border-primary bg-primary text-primary-foreground"
                  : "bg-card"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[15px]">{f.datum}</span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    i === s.fristen.length - 1
                      ? "bg-signal text-accent-foreground"
                      : "bg-accent text-accent-foreground"
                  }`}
                >
                  {f.status}
                </span>
              </div>
              <p
                className={`text-[15px] leading-6 ${
                  i === s.fristen.length - 1
                    ? "text-accent"
                    : "text-muted-foreground"
                }`}
              >
                {f.text}
              </p>
            </li>
          ))}
        </ol>
      </Abschnitt>

      {/* ------------------------------------------------ Pflichten */}
      <Abschnitt weiss>
        <Kopf label={s.pflichtenLabel} title={s.pflichtenH} />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[ShieldCheck, ListTree, RefreshCw, FileCheck].map((icon, i) => {
            const p = s.pflichten[i];
            return (
              <article
                key={p.titel}
                className={`${KARTE} flex flex-col gap-3 bg-background p-6`}
              >
                <Symbol icon={icon} />
                <h3 className="text-xl">{p.titel}</h3>
                <p className="text-[15px] leading-6 text-muted-foreground">
                  {p.text}
                </p>
              </article>
            );
          })}
        </div>
      </Abschnitt>

      {/* ------------------------------------------------ Unser Beitrag */}
      <Abschnitt id="angebot">
        <Kopf label={s.angebotLabel} title={s.angebotH} />
        <div className="grid gap-6 md:grid-cols-2">
          <article
            className={`${KARTE} flex flex-col gap-4 bg-card p-6 md:p-8`}
          >
            <Symbol icon={ShieldCheck} />
            <h3 className="text-2xl">{s.produktH}</h3>
            <p className="text-[15px] leading-6 text-muted-foreground">
              {s.produktText}
            </p>
            <ul className="flex flex-col gap-2">
              {s.produkt.map(punkt => (
                <li
                  key={punkt}
                  className="border-l-2 border-signal pl-4 text-[15px] leading-6"
                >
                  {punkt}
                </li>
              ))}
            </ul>
          </article>

          <article
            className={`${KARTE} flex flex-col gap-4 bg-card p-6 md:p-8`}
          >
            <Symbol icon={Boxes} />
            <h3 className="text-2xl">{s.kinetaktH}</h3>
            <p className="text-[15px] leading-6 text-muted-foreground">
              {s.kinetaktText}
            </p>
            <ul className="flex flex-col gap-2">
              {s.kinetakt.map(punkt => (
                <li
                  key={punkt}
                  className="border-l-2 border-signal pl-4 text-[15px] leading-6"
                >
                  {punkt}
                </li>
              ))}
            </ul>
            <a
              href={t.systemplaner.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-flex items-center gap-2 pt-2 text-sm font-semibold text-primary hover:underline"
            >
              {s.kinetaktLink}
              <ExternalLink className="h-4 w-4" />
            </a>
          </article>
        </div>

        {/* Rollenklärung wie bei Kinetakt: früh und unmissverständlich */}
        <p className="mt-6 max-w-3xl rounded-r-xl border-l-4 border-primary bg-accent/60 px-5 py-4 text-[15px] leading-6">
          {s.rolle}
        </p>
      </Abschnitt>

      {/* ------------------------------------------------ Kontakt */}
      <section
        id="kontakt"
        className="scroll-mt-16 bg-primary py-16 text-primary-foreground"
      >
        <div className="container flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex max-w-2xl flex-col gap-4">
            <div className="section-label text-signal-soft">{s.kontaktLabel}</div>
            <h2 className="text-[26px] leading-8 text-primary-foreground md:text-[34px] md:leading-[42px]">
              {s.kontaktH}
            </h2>
            <p className="text-[15px] leading-6 text-accent">{s.kontaktText}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="mailto:mail@duebon-engineering.de?subject=Cyber%20Resilience%20Act"
              className={`${KNOPF} bg-signal text-accent-foreground hover:bg-accent`}
            >
              <Mail className="h-4 w-4 shrink-0" />
              mail@duebon-engineering.de
            </a>
            <a
              href="tel:+4970711384161"
              className={`${KNOPF} border border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10`}
            >
              <Phone className="h-4 w-4 shrink-0" />
              {t.contact.phone.number}
            </a>
          </div>
        </div>
      </section>
    </SeitenRahmen>
  );
}

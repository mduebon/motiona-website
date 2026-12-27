/**
 * Kinetakt-Beispiele für Programmierer.
 *
 * Jedes Beispiel gleich aufgebaut: gerendertes Bild der Anlage, ein Satz, was die
 * Maschine tut, der Ablauf in Python, „Was passiert hier?", „Ändern Sie das".
 * Texte und Code stehen in translations.ts (t.beispiele), die Bilder unter
 * /images/kinetakt-beispiele/<id>.webp.
 */

import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import SeitenRahmen from "@/components/SeitenRahmen";
import KinetaktLeiste from "@/components/KinetaktLeiste";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  Abschnitt,
  KARTE,
  Kopf,
  KNOPF_PRIMAER,
  SystemplanerLinks,
} from "@/components/Bausteine";

const CODE =
  "overflow-x-auto rounded-2xl border border-foreground bg-foreground p-6 font-mono text-[13px] leading-6 text-background";

export default function KinetaktBeispiele() {
  const { t } = useLanguage();
  const s = t.beispiele;

  return (
    <SeitenRahmen>
      <KinetaktLeiste />
      <section className="border-b border-border bg-card">
        <div className="container flex flex-col items-start gap-6 py-10 md:py-16">
          <p className="section-label">{s.tagline}</p>
          <h1 className="text-[32px] leading-[38px] md:text-5xl md:leading-[54px]">
            {s.title}
          </h1>
          <p className="max-w-2xl text-lg font-medium leading-7">{s.intro}</p>
          <p className="max-w-2xl text-[15px] leading-6 text-muted-foreground">
            {s.gekuerzt}
          </p>
          <p className="max-w-2xl rounded-lg border border-border bg-accent px-4 py-3 text-[15px] leading-6 text-accent-foreground">
            {s.meter}
          </p>
        </div>
      </section>

      {s.liste.map((b, i) => (
        <Abschnitt key={b.id} id={b.id} weiss={i % 2 === 1}>
          <Kopf
            label={`${s.beispiel} ${i + 1}`}
            title={b.titel}
            description={b.satz}
          />
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <figure className="overflow-hidden rounded-2xl border border-foreground bg-foreground lg:col-span-5">
              <img
                src={`/images/kinetakt-beispiele/${b.id}.webp`}
                alt={b.alt}
                width={1200}
                height={900}
                className="h-auto w-full"
                loading={i === 0 ? "eager" : "lazy"}
                decoding="async"
              />
              <figcaption className="px-6 py-3 text-[13px] leading-5 text-background/80">
                {s.bildtext}
              </figcaption>
            </figure>
            <pre className={`${CODE} lg:col-span-7`}>
              <code>{b.code}</code>
            </pre>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className={`${KARTE} bg-background p-6`}>
              <h3 className="text-lg">{s.passiert}</h3>
              <p className="mt-2 text-[15px] leading-6 text-muted-foreground">
                {b.passiert}
              </p>
            </div>
            <div className={`${KARTE} min-w-0 bg-background p-6`}>
              <h3 className="text-lg">{s.aendern}</h3>
              <p className="mt-2 text-[15px] leading-6 text-muted-foreground">
                {b.aendern}
              </p>
              <pre className="mt-4 overflow-x-auto rounded-lg bg-muted p-4 font-mono text-[13px] leading-6">
                <code>{b.aendernCode}</code>
              </pre>
            </div>
          </div>
        </Abschnitt>
      ))}

      <section className="py-16">
        <div className="container">
          <div
            className={`${KARTE} flex flex-col items-start gap-6 bg-card p-6 md:flex-row md:items-center md:justify-between md:p-8`}
          >
            <div className="max-w-2xl">
              <h2 className="font-body text-2xl font-semibold">{s.schlussH}</h2>
              <p className="mt-2 text-[15px] leading-6 text-muted-foreground">
                {s.schluss}
              </p>
              <SystemplanerLinks bereich="beispiele" className="mt-4" />
            </div>
            <Link
              href="/kinetakt/playground"
              className={`${KNOPF_PRIMAER} shrink-0`}
            >
              {s.playgroundKnopf}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </SeitenRahmen>
  );
}

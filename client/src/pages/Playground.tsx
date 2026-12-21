/**
 * Playground — Kinetakt im Browser ausprobieren.
 *
 * Die Seite erklärt kurz, was man bekommt, und trägt das Formular für den
 * Zugangslink. Das Formular ist ein schlichtes HTML-POST an den
 * Playground-Server (PLAYGROUND_ORIGIN/link), kein fetch: Es funktioniert so
 * auch ohne JavaScript, und vor dem Absenden geht kein Request an den
 * Playground-Host. Das leere Feld h ist die Übergabe-Kennung aus dem
 * Konfigurator; von dieser Seite aus gibt es keine.
 */

import SeitenLayout, { SPALTE } from "@/components/SeitenLayout";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { DOKU, PLAYGROUND_ORIGIN } from "@/lib/playground";

export default function Playground() {
  const { t } = useLanguage();
  const s = t.playground;

  return (
    <SeitenLayout titel={s.title} kernsatz={s.kernsatz} einleitung={s.intro}>
      {/* ------------------------------------------------ Was Sie bekommen */}
      <section className={`mt-20 ${SPALTE}`}>
        <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
          {s.wasH}
        </h2>
        <ul className="mt-6 space-y-3 leading-relaxed text-foreground/90">
          {s.was.map((punkt, i) => (
            <li key={i} className="border-l-2 border-primary pl-4">
              {punkt}
            </li>
          ))}
        </ul>
        <p className="mt-6 leading-relaxed text-foreground/90">
          {s.doku}{" "}
          <a
            href={DOKU}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            {s.dokuLink}
          </a>
          .
        </p>
      </section>

      {/* ------------------------------------------------ Dauer */}
      <section className={`mt-20 ${SPALTE}`}>
        <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
          {s.dauerH}
        </h2>
        <p className="mt-6 leading-relaxed text-foreground/90">{s.dauer}</p>
      </section>

      {/* ------------------------------------------------ Zugang */}
      <section className={`mt-20 ${SPALTE} border-t border-border pt-12`}>
        <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
          {s.zugangH}
        </h2>
        <p className="mt-6 leading-relaxed text-foreground/90">{s.zugang}</p>

        <form
          method="post"
          action={`${PLAYGROUND_ORIGIN}/link`}
          className="mt-8 flex flex-col gap-6"
        >
          <input type="hidden" name="h" value="" />
          <label className="flex flex-col gap-2">
            <span className="text-sm font-medium">{s.emailLabel}</span>
            <input
              type="email"
              name="email"
              required
              autoComplete="email"
              className="h-10 rounded-sm border border-input bg-background px-3 text-base outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30"
            />
          </label>
          <label className="flex items-start gap-3 text-sm leading-relaxed text-foreground/90">
            <input
              type="checkbox"
              name="consent"
              value="1"
              required
              className="mt-1 h-4 w-4 shrink-0 accent-primary"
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
            <Button type="submit">{s.senden}</Button>
          </div>
        </form>
      </section>
    </SeitenLayout>
  );
}

/**
 * Formular für den Zugangslink zum Online-Playground, als Karte. Benutzt vom
 * Playground (/kinetakt/playground) und von Kinetakt CNC (/kinetakt/cnc).
 *
 * Ein schlichtes HTML-POST an den Playground-Server (PLAYGROUND_ORIGIN/link),
 * kein fetch: Es funktioniert so auch ohne JavaScript, und vor dem Absenden
 * geht kein Request an den Playground-Host. Das leere Feld h ist die
 * Übergabe-Kennung aus dem Konfigurator; von der Website aus gibt es keine.
 * product wählt, was die Sitzung startet: playground oder cnc. Der Server
 * weist andere Werte mit 400 ab.
 */

import { useLanguage } from "@/contexts/LanguageContext";
import { PLAYGROUND_ORIGIN } from "@/lib/playground";
import { KARTE, KNOPF_PRIMAER } from "@/components/Bausteine";

export default function ZugangFormular({
  produkt,
  titel,
  text,
  hinweis,
  className = "",
}: {
  produkt: "playground" | "cnc";
  titel: string;
  text: string;
  /** Einschränkung, die man vor dem Anfordern kennen sollte */
  hinweis?: string;
  className?: string;
}) {
  const { t } = useLanguage();
  const s = t.playground;

  return (
    <div className={`${KARTE} bg-background p-6 md:p-8 ${className}`}>
      <h2 className="font-body text-2xl font-semibold">{titel}</h2>
      <p className="mt-2 text-[15px] leading-6 text-muted-foreground">{text}</p>
      {hinweis && (
        <p className="mt-4 rounded-lg border border-border bg-accent px-4 py-3 text-[15px] leading-6 text-accent-foreground">
          {hinweis}
        </p>
      )}
      <form
        method="post"
        action={`${PLAYGROUND_ORIGIN}/link`}
        className="mt-6 flex flex-col gap-5"
      >
        <input type="hidden" name="h" value="" />
        <input type="hidden" name="product" value={produkt} />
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
  );
}

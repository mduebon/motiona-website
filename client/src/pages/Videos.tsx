/**
 * Videos — Sammlung nach Kategorien.
 *
 * Die Einträge stehen als Liste in `lib/translations.ts` unter
 * `videos.eintraege`: `kategorie`, `titel`, `text` und `varianten`. Ein neues
 * Video ist ein Listeneintrag in beiden Sprachen, ein Standbild unter
 * `public/images/video/<id>.webp` und eine Zeile in `lib/video-dauer.ts` —
 * sonst nichts. Ausnahme: Die Gruppe „cnc“ kommt aus `cnc.videos`, derselben
 * Liste wie auf /kinetakt/cnc.
 *
 * Warum jeder Eintrag `varianten` hat, auch wenn es nur eine ist: Damit alle
 * Einträge dieselbe Form haben. Bei gemischten Formen wäre der Typ eine
 * Vereinigung, und jeder Zugriff müsste erst prüfen, welche Sorte vorliegt.
 *
 * Die Reihenfolge der Kategorien steht hier, weil sie eine Gestaltungsfrage
 * ist und keine Textfrage. Leere Kategorien werden übersprungen, damit keine
 * Überschrift ohne Inhalt dasteht.
 *
 * Layout: Standbild links, Text rechts. Untereinander war ein Eintrag 900
 * Pixel hoch, man sah nie mehr als ein Video, und rechts blieben 384 Pixel
 * ungenutzt.
 */

import { useState } from "react";
import VideoEmbed from "@/components/VideoEmbed";
import SeitenLayout, { SPALTE } from "@/components/SeitenLayout";
import { useLanguage } from "@/contexts/LanguageContext";
import { DAUER } from "@/lib/video-dauer";

/**
 * Reihenfolge der Abschnitte. Der Einstieg zuerst: Der Knopf „Kinetakt in
 * 4 Minuten" auf der Startseite führt hierher, und die drei Videos darin
 * sind als Folge gedacht — was Kinetakt ist, wie man über den Systemplaner
 * dazu kommt, wie man damit arbeitet. Danach Kinetakt CNC und Produkte, freie
 * Arbeiten zuletzt.
 */
const REIHENFOLGE = ["einstieg", "cnc", "produkt", "anwendung", "art"] as const;

/** "2:05" -> 125. Für die Gesamtdauer im Index. */
function sekunden(mmss: string) {
  const [m, s] = mmss.split(":").map(Number);
  return m * 60 + s;
}

/** 377 -> "6:17". */
function alsDauer(sek: number) {
  return `${Math.floor(sek / 60)}:${String(sek % 60).padStart(2, "0")}`;
}

/**
 * Ein Eintrag. Bei mehreren Varianten steht über dem Standbild eine Reihe
 * Schalter; der Wechsel tauscht Video und Standbild an Ort und Stelle.
 *
 * Das ist der Grund für den Umschalter: Delta, SCARA und Cobot waren drei
 * Einträge mit zu 91 Prozent gleichem Text. Untereinander gelesen wirkte das
 * wie Streckung — dabei ist genau das der Beleg: dieselben dreißig Zeilen auf
 * drei Kinematiken. Als ein Eintrag zum Durchschalten kann man es ausprobieren
 * statt es dreimal zu lesen.
 */
function Eintrag({
  titel,
  text,
  varianten,
}: {
  titel: string;
  text: string[];
  varianten: { id: string; label: string }[];
}) {
  const [aktiv, setAktiv] = useState(0);
  const v = varianten[aktiv];
  const mehrere = varianten.length > 1;

  return (
    <article className="grid items-start gap-8 md:grid-cols-2 md:gap-10">
      <div>
        {mehrere && (
          <div
            role="group"
            aria-label={titel}
            className="mb-3 flex flex-wrap gap-2"
          >
            {varianten.map((w, i) => (
              <button
                key={w.id}
                type="button"
                onClick={() => setAktiv(i)}
                aria-pressed={i === aktiv}
                className={
                  i === aktiv
                    ? "section-label rounded-sm bg-primary px-3 py-1.5 text-primary-foreground"
                    : "section-label rounded-sm border border-border px-3 py-1.5 text-muted-foreground transition-colors hover:text-foreground"
                }
              >
                {w.label}
              </button>
            ))}
          </div>
        )}
        {/* key: Beim Wechsel soll die Komponente neu aufgebaut werden, sonst
            bliebe ein bereits geladener Player des vorigen Videos stehen. */}
        <VideoEmbed
          key={v.id}
          id={v.id}
          titel={titel}
          dauer={DAUER[v.id]}
          titelImFeld={false}
          bildunterschrift={false}
        />
      </div>

      <div>
        <h3 className="font-display text-xl font-bold tracking-tight">
          {titel}
        </h3>
        {text.map((absatz, i) => (
          <p
            key={i}
            className={`mt-4 ${SPALTE} leading-relaxed text-foreground/90`}
          >
            {absatz}
          </p>
        ))}
      </div>
    </article>
  );
}

export default function Videos() {
  const { t } = useLanguage();
  const s = t.videos;
  const alle = [
    ...s.eintraege,
    ...t.cnc.videos.map(v => ({
      kategorie: "cnc",
      titel: v.titel,
      text: [v.text],
      varianten: [{ id: v.id, label: "" }],
    })),
  ];

  // Gezaehlt wird, was auf dieser Seite steht, nicht was in DAUER steht: Die
  // Tabelle gilt fuer die ganze Website und fuehrt auch die Videos des
  // Kinetik-Bereichs. Ueber Object.keys(DAUER) haette der Index die
  // mitgezaehlt.
  const ids = alle.flatMap(e => e.varianten.map(v => v.id));
  const gesamtSekunden = ids.reduce(
    (summe, id) => summe + (DAUER[id] ? sekunden(DAUER[id]) : 0),
    0
  );
  const anzahlVideos = ids.length;

  return (
    <SeitenLayout titel={s.title} kernsatz={s.kernsatz} einleitung={s.intro}>
      {/*
        Index: Was liegt hier, und wie lange dauert es? Ohne ihn beginnt die
        Seite mit 5000 Pixeln Scrollen ins Ungewisse. Die Gesamtdauer wird aus
        DAUER gerechnet und nicht gepflegt, damit sie nicht veraltet.
      */}
      <nav
        aria-label={s.title}
        className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-border pt-6 text-sm"
      >
        {/* Die Dauer braucht eine Beschriftung. Als blosse Zahl neben der
            Videoanzahl las sie sich wie eine Uhrzeit oder Versionsnummer —
            beim ersten Leser genau so passiert. */}
        <span className="text-muted-foreground">
          {anzahlVideos} Videos · {s.gesamt} {alsDauer(gesamtSekunden)}
        </span>
        {REIHENFOLGE.map(schluessel => {
          const anzahl = alle.filter(
            e => e.kategorie === schluessel
          ).length;
          if (anzahl === 0) return null;
          return (
            <a
              key={schluessel}
              href={`#${schluessel}`}
              className="rounded-sm border border-border px-3 py-1 transition-colors hover:border-primary hover:text-primary"
            >
              {s.kategorien[schluessel]}{" "}
              <span className="text-muted-foreground">{anzahl}</span>
            </a>
          );
        })}
      </nav>

      {REIHENFOLGE.map(schluessel => {
        const eintraege = alle.filter(e => e.kategorie === schluessel);
        if (eintraege.length === 0) return null;

        return (
          <section
            key={schluessel}
            id={schluessel}
            className="mt-20 scroll-mt-8"
          >
            <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
              {s.kategorien[schluessel]}
            </h2>

            <div className="mt-10 space-y-14">
              {eintraege.map(e => (
                <Eintrag
                  key={e.varianten[0].id}
                  titel={e.titel}
                  text={e.text}
                  varianten={e.varianten}
                />
              ))}
            </div>
          </section>
        );
      })}
    </SeitenLayout>
  );
}

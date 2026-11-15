/*
 * EtherCAT-Topologie — Linie vom MotionA-Master zu den Geräten.
 *
 * Bewusst in HTML/CSS statt SVG: ab lg waagerecht, darunter senkrecht
 * gestapelt, ohne dass Schrift auf dem Telefon mitskaliert. Zwei Striche je
 * Verbindung: durchgezogen der Hinweg des Telegramms, gestrichelt der
 * Rückweg — das letzte Gerät schließt die Schleife intern.
 *
 * Inhaltlich nur, was an anderer Stelle der Website schon steht: native
 * EtherCAT-Unterstützung, EtherCAT-Konfiguration aus der Beschreibung,
 * Simulator als Steuerung mit anderer Hardware-Anbindung. Keine Zyklus-
 * zeiten, keine Gerätezahlen, keine Redundanzaussage.
 */
import { useLanguage } from "@/contexts/LanguageContext";

function Verbindung() {
  return (
    <div
      aria-hidden="true"
      className="flex shrink-0 items-center justify-center gap-1.5 h-8 lg:h-auto lg:w-8 lg:flex-col"
    >
      <span className="block w-0 h-full border-l-2 border-primary lg:h-0 lg:w-full lg:border-l-0 lg:border-t-2" />
      <span className="block w-0 h-full border-l-2 border-dashed border-muted-foreground/60 lg:h-0 lg:w-full lg:border-l-0 lg:border-t-2" />
    </div>
  );
}

export default function EthercatTopologie() {
  const { t } = useLanguage();
  const topo = t.topologie;

  return (
    <div className="max-w-5xl mx-auto mt-16">
      <div className="text-center mb-10 space-y-3">
        <div className="section-label text-primary">{topo.label}</div>
        <h3 className="text-2xl md:text-3xl font-bold">{topo.title}</h3>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          {topo.description}
        </p>
      </div>

      <figure className="m-0">
        <ol
          className="flex flex-col items-stretch lg:flex-row lg:items-stretch list-none p-0 m-0 max-w-xs mx-auto lg:max-w-none"
          aria-label={topo.title}
        >
          <li className="rounded border-2 border-primary bg-primary text-primary-foreground p-4 lg:flex-1 lg:min-w-0">
            <div className="section-label opacity-80">{topo.master.rolle}</div>
            <div className="font-bold mt-1">{topo.master.name}</div>
          </li>
          {topo.geraete.map((geraet, i) => (
            <li key={i} className="contents">
              <Verbindung />
              <div className="rounded border border-border bg-card p-4 lg:flex-1 lg:min-w-0">
                <div className="section-label text-muted-foreground">
                  {geraet.rolle}
                </div>
                <div className="font-semibold mt-1">{geraet.name}</div>
                {i === topo.geraete.length - 1 && (
                  <div className="text-xs text-muted-foreground mt-2">
                    {topo.schleife}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>

        <figcaption className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-6 text-xs text-muted-foreground">
          <span className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-block w-6 border-t-2 border-primary"
            />
            {topo.legende.hinweg}
          </span>
          <span className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-block w-6 border-t-2 border-dashed border-muted-foreground/60"
            />
            {topo.legende.rueckweg}
          </span>
        </figcaption>
      </figure>

      <div className="grid md:grid-cols-3 gap-6 mt-10">
        {topo.punkte.map((punkt, i) => (
          <div key={i} className="border-t-2 border-primary pt-4">
            <div className="font-semibold mb-2">{punkt.titel}</div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {punkt.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

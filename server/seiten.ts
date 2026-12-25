/**
 * Welche Pfade es gibt, was im <head> jeder öffentlichen Seite steht und wohin
 * alte Adressen weiterleiten.
 *
 * Hintergrund: Die Anwendung rendert im Browser. Ohne diese Tabelle lieferte
 * der Server für jeden Pfad dieselbe index.html mit Status 200 — Google meldete
 * das als Soft-404, und jede Seite trug denselben Titel ohne Canonical.
 *
 * Muss zu den Routen in client/src/App.tsx passen. Produkte und Kinetik-Seiten
 * kommen direkt aus ihren Quellen, damit dort nichts doppelt gepflegt wird.
 */
import { products } from "../client/src/lib/products";
import { SEITEN, pfad } from "../client/src/pages/kinetik/seiten";

export const SITE = "https://www.duebon-engineering.de";

const FIRMA = "Dübon Engineering GmbH";

export interface Meta {
  title: string;
  description: string;
}

/**
 * Öffentliche Seiten. Reihenfolge = Reihenfolge in der sitemap.xml.
 * Die Startseite behält Titel und Beschreibung aus client/index.html.
 */
const OEFFENTLICH: Record<string, Meta | null> = {
  "/": null,
  "/about": {
    title: `Über uns — ${FIRMA}`,
    description:
      "Die Dübon Engineering GmbH entwickelt eingebettete Echtzeit- und KI-Systeme in Kusterdingen bei Tübingen. Inhabergeführt, seit 2017 eine GmbH.",
  },
  "/videos": {
    title: `Videos zu Kinetakt — ${FIRMA}`,
    description:
      "Aufnahmen der Bewegungssteuerung Kinetakt aus industriellen Anwendungen. Die Steuerungslogik darin ist dieselbe, die auf der realen Anlage läuft.",
  },
  "/kinetakt": {
    title: `Kinetakt — Bewegungssteuerung — ${FIRMA}`,
    description:
      "Kinetakt beschreibt Bewegung als Beziehung zwischen Objekten. Demos, Playground im Browser, Dokumentation und Bezug der Steuerung.",
  },
  "/kinetakt/automation": {
    title: `Kinetakt Automation — Teile greifen, bestücken, Maschinen beladen — ${FIRMA}`,
    description:
      "Kinetakt Automation bewegt Teile ohne G-Code: greifen und ablegen, vom Förderband nehmen, Maschinen beladen, montieren. Mit Quickstart in Python, Simulator und Videos.",
  },
  "/kinetakt/beispiele": {
    title: `Quickstart Automation — Kinetakt-Beispiele in Python — ${FIRMA}`,
    description:
      "Kurze Kinetakt-Programme in Python: Greifen und Ablegen, Förderband mit Kamera, Maschine beladen, Nagelbrett mit Fehlererkennung. Mit Code, Erklärung und Bildern der Anlage.",
  },
  "/kinetakt/cnc": {
    title: `Kinetakt CNC — G-Code mit Kinetakt — ${FIRMA}`,
    description:
      "Kinetakt CNC: Grundpaket für einfache CNC-Maschinen mit G-Code auf drei Achsen oder einem Portal. Bedienseite mit Programm, Nullpunkten, Antasten, Diagnose und Simulator.",
  },
  "/kinetakt/cnc/anleitung": {
    title: `Quickstart CNC — Ihr G-Code auf Ihrer Anlage — ${FIRMA}`,
    description:
      "Von der G-Code-Datei zum fertigen Teil: welche Anlagen es gibt (Portal, Zwillingsportal, Portal mit Förderband) und wie Sie Ihr Programm in fünf Schritten fahren.",
  },
  "/kinetakt/playground": {
    title: `Kinetakt Playground — ${FIRMA}`,
    description:
      "Kinetakt im Browser ausprobieren: VS Code mit Kinetakt-Beispielen in Python und dem Simulator mit 3D-Ansicht, ohne Installation. Zugangslink per E-Mail.",
  },
  "/cyber-resilience-act": {
    title: `Cyber Resilience Act (CRA) — ${FIRMA}`,
    description:
      "Was der Cyber Resilience Act von Herstellern verlangt, welche Fristen gelten und was wir liefern: SBOM, Secure Boot, signierte Updates, Dokumentation, auch für Kinetakt-Steuerungen.",
  },
  "/imprint": {
    title: `Impressum — ${FIRMA}`,
    description: `Impressum der ${FIRMA}, Kusterdingen.`,
  },
  "/privacy": {
    title: `Datenschutzerklärung — ${FIRMA}`,
    description: `Datenschutzerklärung der ${FIRMA}.`,
  },
};

for (const p of Object.values(products)) {
  OEFFENTLICH[`/product/${p.slug}`] = {
    title: `${p.nameDE ?? p.name} — ${FIRMA}`,
    description: p.descriptionDE,
  };
}

/** Pfade, die die Sitemap nennt. */
export const SITEMAP_PFADE = Object.keys(OEFFENTLICH);

const KINETIK_PFADE = new Set(SEITEN.map(pfad));

export type Treffer =
  | { art: "oeffentlich"; meta: Meta | null }
  | { art: "unverlinkt" }
  | { art: "unbekannt" };

export function finde(pfadname: string): Treffer {
  if (pfadname in OEFFENTLICH) {
    return { art: "oeffentlich", meta: OEFFENTLICH[pfadname] };
  }
  if (KINETIK_PFADE.has(pfadname)) return { art: "unverlinkt" };
  return { art: "unbekannt" };
}

/**
 * Adressen der früheren Website, die Google noch kennt (Search Console,
 * Dezember 2026). Ziel ist jeweils die inhaltlich nächste heutige Seite.
 */
const ALT: Record<string, string> = {
  "/index.html": "/",
  "/privacy-policy": "/privacy",
  "/lorawan-gateway": "/product/lorawan-gateway",
  "/motionc": "/product/motionc-flex",
  "/motioncontroller": "/product/motionc-flex",
  "/hardware-2": "/",
  // Das Produkt hieß bis Dezember 2026 MotionA.
  "/motiona": "/kinetakt",
  // Der Playground ist seit Dezember 2026 Teil des Kinetakt-Bereichs.
  "/playground": "/kinetakt/playground",
};

/** Sprachpräfixe der früheren Website: /nl/home, /fr/software, /en/home … */
const ALTE_SPRACHE = /^\/(?:de|en|fr|nl)(?=\/|$)/;

/** Ziel einer 301-Weiterleitung, oder null wenn der Pfad keine alte Adresse ist. */
export function weiterleitung(pfadname: string): string | null {
  if (pfadname in ALT) return ALT[pfadname];
  if (!ALTE_SPRACHE.test(pfadname)) return null;

  const rest = pfadname.replace(ALTE_SPRACHE, "") || "/";
  if (rest in ALT) return ALT[rest];
  // Kinetik bewusst ausgenommen: eine Weiterleitung dorthin verriete den Pfad.
  if (finde(rest).art === "oeffentlich") return rest;
  return "/";
}

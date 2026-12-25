/**
 * Hält Routen, Sitemap, Kopfdaten und den Kinetik-Schutz im Gleichlauf.
 *
 * Läuft in `pnpm check` und vor jedem `pnpm build`. Schlägt er fehl, wird
 * nicht gebaut — eine neue Seite ohne Eintrag in server/seiten.ts (oder ein
 * Eintrag ohne Route) kann so nicht ausgeliefert werden.
 */
import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { render } from "../client/src/entry-server";
import { products } from "../client/src/lib/products";
import { KINETIK_BASIS, SEITEN, pfad } from "../client/src/pages/kinetik/seiten";
import { SITEMAP_PFADE, finde } from "./seiten";

const lies = (datei: string) =>
  fs.readFileSync(new URL(datei, import.meta.url), "utf8");

/** Alle Pfade aus <Route path={…}> in App.tsx, Platzhalter aufgelöst. */
function routenAusApp(): string[] {
  const quelle = lies("../client/src/App.tsx");
  const ausdruecke = [
    ...quelle.matchAll(/path=(?:\{("[^"]*"|`[^`]*`|\w+)\}|("[^"]*"))/g),
  ].map(m => m[1] ?? m[2]);
  // Jede <Route mit path muss oben erfasst sein, sonst entginge sie dem Test
  const mitPfad = (quelle.match(/<Route\s[^>]*?path=/g) ?? []).length;
  if (mitPfad !== ausdruecke.length) {
    throw new Error(
      `App.tsx: ${mitPfad} Routen mit path, aber ${ausdruecke.length} erkannt — Test anpassen`
    );
  }
  return ausdruecke.map(a => {
    if (a.startsWith('"')) return JSON.parse(a) as string;
    const pfadname = a
      .replace(/^`|`$/g, "")
      .replace(/^KINETIK_BASIS$/, KINETIK_BASIS)
      .replace("${KINETIK_BASIS}", KINETIK_BASIS);
    if (pfadname.includes("${") || /^\w+$/.test(pfadname)) {
      throw new Error(`Routenform in App.tsx unbekannt, Test anpassen: ${a}`);
    }
    return pfadname;
  });
}

const ROUTEN = routenAusApp();
const PRODUKTE = Object.values(products).map(p => `/product/${p.slug}`);
const KINETIK = SEITEN.map(pfad);

/** Konkrete Pfade, die App.tsx abdeckt. */
const ABGEDECKT = new Set(
  ROUTEN.flatMap(r => (r === "/product/:slug" ? PRODUKTE : [r]))
);

describe("Gleichlauf Routen ↔ server/seiten.ts", () => {
  it("findet Routen in App.tsx", () => {
    expect(ROUTEN.length).toBeGreaterThan(5);
  });

  it("jede Route aus App.tsx ist in server/seiten.ts bekannt", () => {
    for (const r of ABGEDECKT) {
      if (r === "/404") continue;
      expect(r, `Pfadparameter nur bei /product/:slug vorgesehen`).not.toContain(
        ":"
      );
      expect(finde(r).art, `${r} fehlt in server/seiten.ts`).not.toBe(
        "unbekannt"
      );
    }
  });

  it("jeder Sitemap-Eintrag und jede Kinetik-Seite hat eine Route", () => {
    for (const p of [...SITEMAP_PFADE, ...KINETIK]) {
      expect(ABGEDECKT.has(p), `${p} hat keine Route in App.tsx`).toBe(true);
    }
  });

  it("Kinetik steht nicht in der Sitemap", () => {
    for (const p of SITEMAP_PFADE) expect(p.startsWith(KINETIK_BASIS)).toBe(false);
  });
});

describe("Rendern auf dem Server", () => {
  it.each([...SITEMAP_PFADE, ...KINETIK])("%s → 200 mit Inhalt", p => {
    const { status, html } = render(p);
    expect(status).toBe(200);
    expect(html).toMatch(/<h1[\s>]/);
  });

  it.each(["/gibt-es-nicht", "/product/gibt-es-nicht", `${KINETIK_BASIS}/x`])(
    "%s → 404",
    p => expect(render(p).status).toBe(404)
  );

  it("Startseite verlinkt den Systemplaner im HTML", () => {
    expect(render("/").html).toContain(
      'href="https://systems.duebon-engineering.de/"'
    );
  });

  it.each([
    ["/", "konfigurator"],
    ["/kinetakt", "anwendungen/linienportal"],
    ["/kinetakt/cnc", "steuerungssoftware"],
    ["/kinetakt/beispiele", "anwendungen/pick-and-place-portal"],
  ])("%s verlinkt im Systemplaner auf %s", (seite, ziel) => {
    expect(render(seite).html).toContain(
      `href="https://systems.duebon-engineering.de/${ziel}"`
    );
  });

  it("?lang=en rendert englisch", () => {
    expect(render("/about?lang=en").html).toContain(">About<");
  });
});

describe("Kinetik-Pfad geschützt", () => {
  it("noindex-Präfix in server/index.ts passt zu KINETIK_BASIS", () => {
    expect(lies("./index.ts")).toContain(`"${KINETIK_BASIS}"`);
  });

  it("robots.txt verrät den Pfad nicht", () => {
    expect(lies("../client/public/robots.txt")).not.toContain(KINETIK_BASIS);
  });
});

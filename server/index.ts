import express from "express";
import fs from "fs";
import { createServer } from "http";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";
import { SITE, SITEMAP_PFADE, finde, weiterleitung, type Meta } from "./seiten";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Pfad-Präfixe, die nicht in Suchmaschinen auftauchen sollen.
 *
 * Der Kinetik-Bereich ist unverlinkt und wird nur per Direktlink an ausgewählte
 * Empfänger geschickt. Der Header wirkt zuverlässiger als ein Meta-Tag, weil
 * dieses bei einer clientseitig gerenderten Seite erst nach dem JavaScript
 * existiert.
 *
 * Bewusst NICHT zusätzlich in robots.txt eintragen — die Datei ist öffentlich
 * abrufbar und würde den Pfad gerade verraten.
 *
 * Absichtlich ein Präfix und kein exakter Pfad: der Bereich hat mehrere
 * Unterseiten, und bei einem exakten Vergleich wäre jede neue davon
 * indexierbar, bis jemand daran denkt, sie hier nachzutragen.
 *
 * Muss mit KINETIK_BASIS in client/src/pages/kinetik/seiten.ts übereinstimmen.
 */
const NOINDEX_PREFIXE = ["/kinetik-7f3c9a2e41"];

/** Hosts, die auf SITE umgeleitet werden (sonst Duplikat ohne www). */
const UMLEITEN_HOSTS = ["duebon-engineering.de"];

/**
 * Hosts, die vorläufig auf die Startseite zeigen. Die Links auf
 * motionashow.duebon-engineering.de und kinetaktshow.duebon-engineering.de
 * sind schon verteilt, eine eigene Seite dafür gibt es noch nicht. Bewusst 302 und nicht 301: Ein 301 merken sich
 * Browser dauerhaft, wer den Link einmal geöffnet hat, käme sonst auch nach
 * einer Änderung weiter hier an. Der Pfad wird nicht mitgenommen, weil es
 * unter dieser Adresse noch keine Unterseiten gibt.
 */
const VORLAEUFIG_HOSTS = [
  "motionashow.duebon-engineering.de",
  "kinetaktshow.duebon-engineering.de",
];

function escapeHtml(text: string) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Setzt Titel, Beschreibung und Canonical der Seite in die index.html ein —
 * serverseitig, damit sie auch ohne JavaScript im Dokument stehen.
 */
function mitKopf(html: string, pfadname: string, meta: Meta | null) {
  let out = html;
  if (meta) {
    const title = escapeHtml(meta.title);
    const description = escapeHtml(meta.description);
    out = out
      .replace(/<title>[^<]*<\/title>/, () => `<title>${title}</title>`)
      .replace(
        /(<meta name="description" content=")[^"]*(")/,
        (_, a, b) => a + description + b
      )
      .replace(
        /(<meta property="og:title" content=")[^"]*(")/,
        (_, a, b) => a + title + b
      )
      .replace(
        /(<meta property="og:description" content=")[^"]*(")/,
        (_, a, b) => a + description + b
      );
  }
  const url = escapeHtml(`${SITE}${pfadname}`);
  return out.replace(
    "</head>",
    () => `  <link rel="canonical" href="${url}" />\n  <meta property="og:url" content="${url}" />\n</head>`
  );
}

async function startServer() {
  const app = express();
  const server = createServer(app);

  // Serve static files from dist/public in production
  const staticPath =
    process.env.NODE_ENV === "production"
      ? path.resolve(__dirname, "public")
      : path.resolve(__dirname, "..", "dist", "public");

  // Ohne www → mit www. nginx reicht beide Hosts an diesen Prozess durch.
  app.use((req, res, next) => {
    const host = (req.get("x-forwarded-host") ?? req.get("host") ?? "")
      .split(":")[0]
      .toLowerCase();
    if (UMLEITEN_HOSTS.includes(host)) {
      return res.redirect(301, `${SITE}${req.originalUrl}`);
    }
    if (VORLAEUFIG_HOSTS.includes(host)) {
      return res.redirect(302, `${SITE}/`);
    }
    next();
  });

  // Unverlinkte Bereiche aus dem Index halten
  app.use((req, res, next) => {
    if (
      NOINDEX_PREFIXE.some(p => req.path === p || req.path.startsWith(`${p}/`))
    ) {
      res.set("X-Robots-Tag", "noindex, nofollow, noarchive");
    }
    next();
  });

  // Abschließender Schrägstrich und Adressen der früheren Website: 301
  app.use((req, res, next) => {
    if (req.method !== "GET" && req.method !== "HEAD") return next();
    const ohneSchraegstrich =
      req.path.length > 1 ? req.path.replace(/\/+$/, "") || "/" : req.path;
    // wouter vergleicht ohne Groß-/Kleinschreibung; /About wäre sonst ein
    // Duplikat von /about mit Status 200
    const klein = ohneSchraegstrich.toLowerCase();
    const ziel =
      weiterleitung(ohneSchraegstrich) ??
      (klein !== ohneSchraegstrich && finde(klein).art !== "unbekannt"
        ? klein
        : null) ??
      (ohneSchraegstrich !== req.path ? ohneSchraegstrich : null);
    // "//host" wäre im Location-Header eine Weiterleitung auf fremde Domains
    if (ziel === null || ziel.startsWith("//")) return next();
    const i = req.originalUrl.indexOf("?");
    res.redirect(301, i === -1 ? ziel : ziel + req.originalUrl.slice(i));
  });

  // index: false — auch "/" soll über den Handler unten laufen (Kopfdaten)
  app.use(express.static(staticPath, { index: false }));

  app.get("/sitemap.xml", (_req, res) => {
    const eintraege = SITEMAP_PFADE.map(
      p => `  <url><loc>${escapeHtml(`${SITE}${p}`)}</loc></url>`
    );
    res
      .type("application/xml")
      .send(
        [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...eintraege,
          "</urlset>",
          "",
        ].join("\n")
      );
  });

  // Einmal beim Start lesen; deploy.sh baut neu und lädt den Prozess neu.
  const indexHtml = fs.readFileSync(path.join(staticPath, "index.html"), "utf8");

  // Die App, gebaut für den Server (client/src/entry-server.tsx). Fehlt das
  // Bundle, läuft die Seite weiter wie früher: leeres #root, der Browser
  // rendert selbst, den Status bestimmt dann server/seiten.ts.
  type Render = (url: string) => { html: string; status: number };
  let render: Render = () => {
    throw new Error("SSR-Bundle nicht geladen");
  };
  try {
    ({ render } = (await import(
      pathToFileURL(path.resolve(staticPath, "..", "server", "entry-server.js"))
        .href
    )) as { render: Render });
  } catch (fehler) {
    console.error("SSR-Bundle fehlt, Seiten werden ohne Server-HTML ausgeliefert", fehler);
  }

  // Jede Seite wird auf dem Server gerendert, damit Inhalt und Links ohne
  // JavaScript im HTML stehen. Den Status bestimmt die App: Zeigt sie
  // NotFound, antwortet der Server mit 404.
  app.get("*", (req, res) => {
    const treffer = finde(req.path);
    let inhalt = "";
    let status = treffer.art === "unbekannt" ? 404 : 200;
    try {
      ({ html: inhalt, status } = render(req.originalUrl));
    } catch (fehler) {
      // Ohne Server-HTML rendert der Browser wie früher selbst (main.tsx).
      console.error(`SSR fehlgeschlagen für ${req.originalUrl}`, fehler);
    }

    let html = indexHtml.replace(
      '<div id="root"></div>',
      () => `<div id="root">${inhalt}</div>`
    );
    if (status === 200 && treffer.art === "oeffentlich") {
      html = mitKopf(html, req.path, treffer.meta);
    }
    res.status(status).type("html").send(html);
  });

  const port = process.env.PORT || 3000;

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}

startServer().catch(console.error);

import express from "express";
import fs from "fs";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";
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
      .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
      .replace(
        /(<meta name="description" content=")[^"]*(")/,
        `$1${description}$2`
      )
      .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${title}$2`)
      .replace(
        /(<meta property="og:description" content=")[^"]*(")/,
        `$1${description}$2`
      );
  }
  const url = escapeHtml(`${SITE}${pfadname}`);
  return out.replace(
    "</head>",
    `  <link rel="canonical" href="${url}" />\n  <meta property="og:url" content="${url}" />\n</head>`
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
    const ziel = weiterleitung(ohneSchraegstrich) ??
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

  // Clientseitiges Routing: bekannte Pfade bekommen index.html mit 200,
  // unbekannte dieselbe Seite (die App zeigt NotFound) mit echtem 404.
  app.get("*", (req, res) => {
    const treffer = finde(req.path);
    res.type("html");
    if (treffer.art === "oeffentlich") {
      return res.send(mitKopf(indexHtml, req.path, treffer.meta));
    }
    if (treffer.art === "unverlinkt") return res.send(indexHtml);
    res.status(404).send(indexHtml);
  });

  const port = process.env.PORT || 3000;

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}

startServer().catch(console.error);

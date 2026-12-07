/**
 * Einstieg für das Rendern auf dem Server (server/index.ts).
 *
 * Dieselbe App wie im Browser, nur mit festem Pfad. Dadurch steht der Inhalt
 * jeder Seite samt Links schon im ausgelieferten HTML — für Suchmaschinen und
 * KI-Crawler, die kein JavaScript ausführen. Im Browser übernimmt main.tsx
 * dieses HTML per hydrateRoot.
 */
import { renderToString } from "react-dom/server";
import { Router } from "wouter";
import App from "./App";
import { HttpStatusContext } from "./lib/http-status";

export function render(url: string) {
  const ergebnis = { status: 200 };
  const html = renderToString(
    <HttpStatusContext.Provider value={ergebnis}>
      <Router ssrPath={url}>
        <App />
      </Router>
    </HttpStatusContext.Provider>
  );
  return { html, status: ergebnis.status };
}

import { createRoot, hydrateRoot } from "react-dom/client";
import { Router } from "wouter";
import App from "./App";
import "./index.css";

// ssrSearch: Während der Hydration liest wouter die Query aus seinem
// „Server-Snapshot". Ohne diesen Wert wäre ?lang=en dort leer, der Browser
// hydrierte deutsch, was der Server englisch geliefert hat.
const app = (
  <Router ssrSearch={window.location.search}>
    <App />
  </Router>
);

// Der Server liefert die Seite bereits gerendert aus (entry-server.tsx).
// Leer ist #root nur, wenn das Rendern dort fehlgeschlagen ist.
const root = document.getElementById("root")!;
if (root.hasChildNodes()) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}

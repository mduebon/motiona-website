import { createContext, useContext } from "react";

/**
 * HTTP-Status beim Rendern auf dem Server.
 *
 * Eine Seite, die „nicht gefunden" anzeigt, meldet hier 404 — der Server
 * (server/index.ts) antwortet dann mit diesem Status statt 200. So entscheidet
 * die App selbst, welche Pfade es gibt, und der Server muss keine zweite
 * Routenliste pflegen. Im Browser gibt es keinen Provider; dort tut der Hook
 * nichts.
 */
export const HttpStatusContext = createContext<{ status: number } | null>(null);

export function useHttpStatus(status: number | null) {
  const ziel = useContext(HttpStatusContext);
  if (ziel && status !== null) ziel.status = status;
}

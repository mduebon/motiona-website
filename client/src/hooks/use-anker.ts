/**
 * Springt beim Laden der Seite zum Anker aus der Adresse (`/videos#art`).
 *
 * Nötig, weil der Browser seinen eigenen Sprungversuch längst hinter sich hat,
 * wenn React den Inhalt aufbaut: Beim Aufruf ist das Dokument leer, das
 * Zielelement entsteht erst danach, und ein zweites Mal versucht es niemand.
 * Innerhalb der Seite funktionieren Ankerlinks ohne Zutun — dort steht der
 * Inhalt schon. Nur der von aussen verschickte Link lief ins Leere.
 *
 * Der Aufruf gehört nach App, nicht in die einzelne Seite: Effekte der Kinder
 * laufen vor denen der Eltern, das Ziel ist also sicher da. Und so gilt es für
 * jede Seite, auch für später hinzukommende.
 *
 * Beim Seitenwechsel innerhalb der SPA beginnt die neue Seite außerdem oben,
 * sonst bliebe die Scrollposition der alten stehen. Ausgenommen sind Zurück und
 * Vor: Dort stellt der Browser die frühere Position selbst wieder her.
 */

import { useEffect, useRef } from "react";
import { useLocation } from "wouter";

export default function useAnker() {
  const [pfad] = useLocation();
  // Wahr nach dem Klick auf einen Link, falsch beim ersten Aufruf und nach
  // Zurück/Vor.
  const neueSeite = useRef(false);

  // Das Ereignis "pushState" löst wouter aus. capture: Der Vermerk muss stehen,
  // bevor wouter auf dasselbe Ereignis hin neu rendert.
  useEffect(() => {
    const merken = (e: Event) => {
      neueSeite.current = e.type === "pushState";
    };
    window.addEventListener("pushState", merken, true);
    window.addEventListener("popstate", merken, true);
    return () => {
      window.removeEventListener("pushState", merken, true);
      window.removeEventListener("popstate", merken, true);
    };
  }, []);

  useEffect(() => {
    // decodeURIComponent, weil ein Anker mit Umlaut in der Adresse
    // prozentkodiert ankommt, die id im Markup aber nicht.
    const ziel = decodeURIComponent(window.location.hash.slice(1));
    if (!ziel) {
      if (neueSeite.current) window.scrollTo(0, 0);
      return;
    }

    const element = document.getElementById(ziel);
    if (!element) return;

    // Ohne Bildlauf-Animation: Der Besucher hat die Seite gerade erst
    // aufgerufen, ein Flug über 1200 Pixel wäre eine Bewegung ohne Anlass.
    element.scrollIntoView({ behavior: "auto", block: "start" });
  }, [pfad]);
}

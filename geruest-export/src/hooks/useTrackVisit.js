import { useEffect } from "react";
import { api } from "../lib/api.js";

const SESSION_KEY = "gw_visit_counted";

/**
 * Zählt den Besuch pro Browser-Sitzung genau einmal (sessionStorage-Guard).
 * Reines „fire-and-forget" — die Zahlen sieht nur der Betreiber im Admin-Bereich,
 * hier wird nichts angezeigt. Keine Cookies Dritter, kein externes Tracking.
 */
export function useTrackVisit() {
  useEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY) === "1") return;
    api
      .recordVisit()
      .then(() => sessionStorage.setItem(SESSION_KEY, "1"))
      .catch(() => {
        /* Zähler ist nicht kritisch — Fehler ignorieren. */
      });
  }, []);
}

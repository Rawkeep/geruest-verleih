/**
 * Preis- und Zeitraumberechnung — eine Quelle der Wahrheit für den Server.
 * Dieselbe Logik liegt (bewusst dupliziert, da Frontend kein Server-Modul lädt)
 * in src/lib/pricing.js für die Live-Schätzung im Mietkorb. Beide müssen
 * synchron gehalten werden; der Server rechnet bei der Buchung verbindlich nach.
 */
export const DAY_MS = 24 * 60 * 60 * 1000;

/** Inklusive Miettage zwischen zwei ISO-Daten (YYYY-MM-DD). Min. 1 Tag. */
export function rentalDays(startISO, endISO) {
  const start = Date.parse(startISO + "T00:00:00Z");
  const end = Date.parse(endISO + "T00:00:00Z");
  if (Number.isNaN(start) || Number.isNaN(end) || end < start) return 0;
  return Math.floor((end - start) / DAY_MS) + 1;
}

/**
 * Nettopreis einer Position. Wochenpreis greift ab 7 Tagen; eine angebrochene
 * Restwoche wird tageweise berechnet, aber nie teurer als eine volle Woche.
 */
export function linePrice({ qty, priceDay, priceWeek, days }) {
  const weeks = Math.floor(days / 7);
  const rem = days - weeks * 7;
  const remCost = Math.min(rem * priceDay, priceWeek);
  const perUnit = weeks * priceWeek + remCost;
  return Math.round(qty * perUnit * 100) / 100;
}

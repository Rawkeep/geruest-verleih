// Live-Schätzung im Mietkorb. Logik gespiegelt aus server/pricing.js — der
// Server rechnet bei der Buchung verbindlich nach. Beide synchron halten.
export const DAY_MS = 24 * 60 * 60 * 1000;

export function rentalDays(startISO, endISO) {
  const start = Date.parse(startISO + "T00:00:00Z");
  const end = Date.parse(endISO + "T00:00:00Z");
  if (Number.isNaN(start) || Number.isNaN(end) || end < start) return 0;
  return Math.floor((end - start) / DAY_MS) + 1;
}

export function linePrice({ qty, priceDay, priceWeek, days }) {
  const weeks = Math.floor(days / 7);
  const rem = days - weeks * 7;
  const remCost = Math.min(rem * priceDay, priceWeek);
  const perUnit = weeks * priceWeek + remCost;
  return Math.round(qty * perUnit * 100) / 100;
}

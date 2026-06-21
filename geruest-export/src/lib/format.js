export const eur = (n) =>
  new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" }).format(Number(n) || 0);

export const unitLabel = (unit) => (unit === "m2" ? "m²" : "Stk");

export const perUnit = (unit) => (unit === "m2" ? "je m²" : "je Stück");

export function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(iso.length <= 10 ? iso + "T00:00:00" : iso);
  return d.toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" });
}

export const todayISO = () => new Date().toISOString().slice(0, 10);

export function addDaysISO(iso, days) {
  const d = new Date(iso + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export const STATUS_LABELS = {
  angefragt: "Angefragt",
  bestaetigt: "Bestätigt",
  abgeschlossen: "Abgeschlossen",
  storniert: "Storniert",
};

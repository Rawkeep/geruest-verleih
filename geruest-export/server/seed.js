/**
 * Befüllt den Gerüst-Katalog. Idempotent: per slug upsert, vorhandene Anfragen
 * bleiben unberührt. Aufruf:  npm run seed   (oder automatisch beim Serverstart,
 * wenn der Katalog leer ist — siehe server/index.js).
 */
import { upsertProduct, countProducts } from "./db.js";

export const CATEGORIES = [
  { key: "fassadengeruest", label: "Fassadengerüste" },
  { key: "fahrgeruest", label: "Fahr- & Rollgerüste" },
  { key: "treppenturm", label: "Treppentürme" },
  { key: "schutzgeruest", label: "Schutz- & Dachfanggerüste" },
  { key: "zubehoer", label: "Zubehör & Bauteile" },
];

export const PRODUCTS = [
  {
    slug: "fassadengeruest-stahl-070",
    name: "Stahl-Fassadengerüst — Feldbreite 0,73 m",
    category: "fassadengeruest",
    summary: "Robustes Rahmengerüst nach DIN EN 12811, Lastklasse 3. Ideal für Maler-, Putz- und Klinkerarbeiten.",
    description:
      "Unser meistgenutztes Stahl-Fassadengerüst für Wohn- und Gewerbebauten. Gerüstgruppe 3 (200 kg/m²), Breitenklasse W06, Stahlböden mit Aufstiegsluke. Geprüft, gewartet und mit aktuellem Prüfprotokoll. Abrechnung je m² Gerüstfläche.",
    unit: "m2",
    price_day: 0.45,
    price_week: 1.9,
    deposit: 6,
    stock: 4200,
    sort: 10,
    specs: [
      { label: "Norm", value: "DIN EN 12811-1" },
      { label: "Lastklasse", value: "Gruppe 3 (200 kg/m²)" },
      { label: "Breitenklasse", value: "W06 (0,73 m)" },
      { label: "Feldlänge", value: "2,57 / 3,07 m" },
      { label: "Belag", value: "Stahl mit Luke" },
    ],
  },
  {
    slug: "fassadengeruest-alu-leicht",
    name: "Alu-Fassadengerüst — Leichtbau",
    category: "fassadengeruest",
    summary: "Leichtes Aluminium-Rahmengerüst — schneller Auf-/Abbau, schonend bei sensiblen Untergründen.",
    description:
      "Aluminium-Fassadengerüst für kleinere Fassaden, Dachrandarbeiten und Sanierungen, bei denen Gewicht und Tempo zählen. Gerüstgruppe 3, korrosionsfrei, mit Alu-Belägen. Abrechnung je m².",
    unit: "m2",
    price_day: 0.55,
    price_week: 2.4,
    deposit: 9,
    stock: 1600,
    sort: 20,
    specs: [
      { label: "Material", value: "Aluminium" },
      { label: "Lastklasse", value: "Gruppe 3" },
      { label: "Breitenklasse", value: "W06" },
      { label: "Vorteil", value: "ca. 40 % leichter" },
    ],
  },
  {
    slug: "fahrgeruest-alu-bis-8m",
    name: "Fahrgerüst Alu — Arbeitshöhe bis 8 m",
    category: "fahrgeruest",
    summary: "Rollgerüst nach DIN EN 1004, fahrbar, mit Ausleger. Für Innen- und Außeneinsatz.",
    description:
      "Mobiles Aluminium-Fahrgerüst (Rollgerüst) mit Lenkrollen, Feststellbremse und Ballast-Auslegern. Plattformhöhe 6 m, Arbeitshöhe bis 8 m. Werkzeuglose Montage, klappbarer Fahrbalken. Abrechnung je Einheit.",
    unit: "stk",
    price_day: 19,
    price_week: 79,
    deposit: 250,
    stock: 14,
    sort: 30,
    specs: [
      { label: "Norm", value: "DIN EN 1004" },
      { label: "Arbeitshöhe", value: "bis 8,0 m" },
      { label: "Plattform", value: "0,75 × 2,0 m" },
      { label: "Aufbau", value: "werkzeuglos, 1 Person" },
    ],
  },
  {
    slug: "fahrgeruest-alu-bis-12m",
    name: "Fahrgerüst Alu — Arbeitshöhe bis 12 m",
    category: "fahrgeruest",
    summary: "Höhenvariante des Rollgerüsts mit verbreiterter Basis und Auslegern für sicheren Stand.",
    description:
      "Großes Alu-Fahrgerüst für Hallen, Treppenhäuser und Industrieanlagen. Plattformhöhe bis 10 m, Arbeitshöhe bis 12 m, mit Diagonalen und Bordbrettern komplett ausgestattet. Abrechnung je Einheit.",
    unit: "stk",
    price_day: 29,
    price_week: 119,
    deposit: 400,
    stock: 8,
    sort: 40,
    specs: [
      { label: "Norm", value: "DIN EN 1004" },
      { label: "Arbeitshöhe", value: "bis 12,0 m" },
      { label: "Plattform", value: "0,75 × 2,5 m" },
      { label: "Basis", value: "mit Verbreiterung" },
    ],
  },
  {
    slug: "treppenturm-bautreppe",
    name: "Treppenturm — Bautreppe",
    category: "treppenturm",
    summary: "Sicherer, bequemer Zugang für Baustellen und Veranstaltungen. Modular bis 14 m Höhe.",
    description:
      "Modularer Treppenturm als komfortabler, vorschriftssicherer Aufstieg (Fluchtweg) für Personal und Material. Stufen mit R10-Rutschhemmung, beidseitige Geländer. Höhe in 2-m-Schritten konfigurierbar. Abrechnung je Einheit und Höhenstufe nach Aufmaß.",
    unit: "stk",
    price_day: 24,
    price_week: 98,
    deposit: 300,
    stock: 10,
    sort: 50,
    specs: [
      { label: "Einsatz", value: "Bau & Event" },
      { label: "Höhe", value: "modular bis 14 m" },
      { label: "Stufen", value: "rutschhemmend R10" },
      { label: "Geländer", value: "beidseitig" },
    ],
  },
  {
    slug: "dachfanggeruest",
    name: "Dachfanggerüst / Schutzgerüst",
    category: "schutzgeruest",
    summary: "Auffangschutz für Arbeiten am Dachrand nach DGUV — verhindert Absturz von Personen und Material.",
    description:
      "Fang- und Schutzgerüst für Dachdecker-, Spengler- und Solararbeiten. Schutzwand bzw. Fangnetz am Dachrand gemäß DGUV-Vorgaben. Wird häufig in Kombination mit dem Fassadengerüst gestellt. Abrechnung je lfm.",
    unit: "stk",
    price_day: 1.2,
    price_week: 5,
    deposit: 8,
    stock: 600,
    sort: 60,
    specs: [
      { label: "Zweck", value: "Absturzsicherung Dachrand" },
      { label: "Regelwerk", value: "DGUV / DIN EN 13374" },
      { label: "Einheit", value: "je laufender Meter" },
    ],
  },
  {
    slug: "schutzdach-fussgaenger",
    name: "Schutzdach / Fußgängertunnel",
    category: "schutzgeruest",
    summary: "Überdachter, sicherer Durchgang entlang der Baustelle für Passanten und Eingänge.",
    description:
      "Schutzdach bzw. Fußgängertunnel zum Schutz von Passanten vor herabfallenden Teilen — Pflicht bei Arbeiten über öffentlichen Gehwegen. Inklusive Beplankung und Beleuchtungsmöglichkeit. Abrechnung je lfm.",
    unit: "stk",
    price_day: 3.5,
    price_week: 14,
    deposit: 15,
    stock: 240,
    sort: 70,
    specs: [
      { label: "Zweck", value: "Passantenschutz" },
      { label: "Genehmigung", value: "auf Wunsch inkl. Antrag" },
      { label: "Einheit", value: "je laufender Meter" },
    ],
  },
  {
    slug: "geruesttreppe-alu",
    name: "Alu-Aufstiegstreppe (Innenleiter)",
    category: "zubehoer",
    summary: "Bequemer Treppen-Innenaufstieg zur Nachrüstung im Fassadengerüst statt Leiteraufstieg.",
    description:
      "Aluminium-Treppenaufstieg als Innenleiter-Ersatz im Fassadengerüst — deutlich komfortabler und sicherer bei häufigem Auf- und Abstieg. Pro Etage. Abrechnung je Einheit.",
    unit: "stk",
    price_day: 4,
    price_week: 16,
    deposit: 40,
    stock: 60,
    sort: 80,
    specs: [
      { label: "Material", value: "Aluminium" },
      { label: "Je", value: "Etage / 2 m" },
      { label: "Vorteil", value: "komfortabler Aufstieg" },
    ],
  },
  {
    slug: "konsole-anker-set",
    name: "Konsolen & Anker-Set",
    category: "zubehoer",
    summary: "Verbreiterungskonsolen und Wandanker für Sonderaufbauten und Vorsprünge.",
    description:
      "Set aus Verbreiterungskonsolen (für zusätzliche Belagsbreite, z. B. an Erkern/Balkonen) und geprüften Wandankern inkl. Dübel. Abrechnung je Einheit.",
    unit: "stk",
    price_day: 0.8,
    price_week: 3.2,
    deposit: 5,
    stock: 800,
    sort: 90,
    specs: [
      { label: "Inhalt", value: "Konsole + Anker + Dübel" },
      { label: "Einsatz", value: "Vorsprünge / Verbreiterung" },
    ],
  },
];

export function seed() {
  for (const p of PRODUCTS) upsertProduct({ deposit: 0, ...p });
  return PRODUCTS.length;
}

/** Beim Serverstart aufrufbar: nur seeden, wenn der Katalog leer ist. */
export function seedIfEmpty() {
  if (countProducts() === 0) {
    const n = seed();
    console.log(`[seed] Katalog war leer — ${n} Produkte angelegt.`);
  }
}

// Direktaufruf:  node server/seed.js
if (import.meta.url === `file://${process.argv[1]}`) {
  const n = seed();
  console.log(`[seed] ${n} Produkte upserted.`);
}

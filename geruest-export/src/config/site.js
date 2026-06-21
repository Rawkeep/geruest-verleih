// ────────────────────────────────────────────────────────────────────────────
// ZENTRALE FIRMEN-/SEITEN-KONFIGURATION
// Alle echten Daten (Name, Domain, Adresse, Kontakt, Impressum) hier anpassen —
// sie werden überall (Header, Footer, Impressum, SEO) verwendet.
//
// ACHTUNG: Die Werte unten sind PLATZHALTER (aus der Vorlage). Vor dem Livegang
// durch die echten Angaben der GmbH ersetzen. Volltextsuche nach:
//   "Steiger", "ihre-domain.de", "Musterstraße", "000 000", "HRB 000000"
// Impressum/Datenschutz sind Vorlagen — anwaltlich/steuerlich prüfen lassen.
// ────────────────────────────────────────────────────────────────────────────
export const SITE = {
  name: "Steiger Gerüstverleih GmbH",
  shortName: "Steiger Gerüstverleih",
  brand: { line1: "STEIGER", line2: "GERÜSTVERLEIH GMBH" },
  domain: "ihre-domain.de",
  url: "https://ihre-domain.de",
  tagline: "Gerüste mieten in der Region Rhein-Main — geliefert, geprüft, nach Norm aufgebaut.",
  description:
    "Gerüstverleih für Handwerk, Bau und Privat: Fassadengerüste, Fahrgerüste, Treppentürme und Schutzgerüste online anfragen und mieten. Lieferung, Auf- und Abbau nach DIN EN 12811.",

  contact: {
    phone: "+49 (0)69 000 000-0",
    phoneHref: "+496900000000",
    mobile: "+49 (0)151 000 000-0",
    email: "info@ihre-domain.de",
    hours: "Mo–Fr 7:00–17:00 Uhr · Sa nach Vereinbarung",
    emergency: "Notdienst für Bestandskunden: +49 (0)151 000 000-0",
  },

  address: {
    street: "Musterstraße 1",
    zip: "60311",
    city: "Frankfurt am Main",
    region: "Hessen",
    country: "Deutschland",
    mapsQuery: "Musterstraße 1, 60311 Frankfurt am Main",
  },

  // Einsatzgebiet (für Texte / lokale SEO)
  serviceArea: ["Frankfurt am Main", "Offenbach", "Hanau", "Bad Homburg", "Darmstadt", "Wiesbaden", "Mainz", "Rüsselsheim"],

  legal: {
    company: "Steiger Gerüstverleih GmbH",
    represented: "Geschäftsführer: Max Mustermann",
    register: "Amtsgericht Frankfurt am Main, HRB 000000",
    vatId: "DE000000000",
    profession: "Gerüstbauer-Handwerk (verliehen in der Bundesrepublik Deutschland)",
    chamber: "Handwerkskammer Frankfurt-Rhein-Main",
    contentResponsible: "Max Mustermann, Musterstraße 1, 60311 Frankfurt am Main",
  },

  // Vertrauen / Kennzahlen (echte Referenzen vor Livegang eintragen)
  stats: [
    { value: "20+", label: "Jahre Erfahrung" },
    { value: "1.200+", label: "Projekte in der Region" },
    { value: "24–48 h", label: "Lieferung & Aufbau" },
    { value: "DIN EN", label: "12811 geprüft" },
  ],
};

// Mehrwertsteuer für Hinweistexte
export const VAT_RATE = 0.19;

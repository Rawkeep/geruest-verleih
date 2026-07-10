// ────────────────────────────────────────────────────────────────────────────
// ZENTRALE FIRMEN-/SEITEN-KONFIGURATION
// Alle Firmendaten (Name, Domain, Adresse, Kontakt, Impressum) hier pflegen —
// sie werden überall (Header, Footer, Impressum, SEO) verwendet.
//
// HINWEIS: Die Werte unten sind ein konsistenter, fiktiver DEMO-Auftritt
// (GerüstWerk Rhein-Main GmbH). Telefonnummer, HRB, USt-IdNr. und Geschäfts-
// führer sind frei erfunden. Vor einem echten Livegang durch die tatsächlichen
// Angaben der GmbH ersetzen und Impressum/Datenschutz/AGB anwaltlich prüfen.
// ────────────────────────────────────────────────────────────────────────────
export const SITE = {
  name: "GerüstWerk Rhein-Main GmbH",
  shortName: "GerüstWerk Rhein-Main",
  brand: { line1: "GERÜSTWERK", line2: "RHEIN-MAIN GMBH" },
  domain: "geruestwerk-rheinmain.de",
  url: "https://geruestwerk-rheinmain.de",
  tagline: "Gerüste mieten in der Region Rhein-Main — geliefert, geprüft, nach Norm aufgebaut.",
  description:
    "Gerüstverleih für Handwerk, Bau und Privat: Fassadengerüste, Fahrgerüste, Treppentürme und Schutzgerüste online anfragen und mieten. Lieferung, Auf- und Abbau nach DIN EN 12811.",

  contact: {
    phone: "+49 (0)69 1234 567-0",
    phoneHref: "+4969123456700",
    mobile: "+49 (0)151 2345 6789",
    email: "info@geruestwerk-rheinmain.de",
    hours: "Mo–Fr 7:00–17:00 Uhr · Sa nach Vereinbarung",
    emergency: "Notdienst für Bestandskunden: +49 (0)151 2345 6789",
  },

  address: {
    street: "Industriestraße 14",
    zip: "60314",
    city: "Frankfurt am Main",
    region: "Hessen",
    country: "Deutschland",
    mapsQuery: "Industriestraße 14, 60314 Frankfurt am Main",
  },

  // Einsatzgebiet (für Texte / lokale SEO)
  serviceArea: ["Frankfurt am Main", "Offenbach", "Hanau", "Bad Homburg", "Darmstadt", "Wiesbaden", "Mainz", "Rüsselsheim"],

  legal: {
    company: "GerüstWerk Rhein-Main GmbH",
    represented: "Geschäftsführer: Andreas Berger",
    register: "Amtsgericht Frankfurt am Main, HRB 98765",
    vatId: "DE298765432",
    profession: "Gerüstbauer-Handwerk (verliehen in der Bundesrepublik Deutschland)",
    chamber: "Handwerkskammer Frankfurt-Rhein-Main",
    contentResponsible: "Andreas Berger, Industriestraße 14, 60314 Frankfurt am Main",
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

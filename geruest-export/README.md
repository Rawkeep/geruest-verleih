# GerüstWerk Rhein-Main GmbH — Website mit Online-Mietsystem

Mehrseitige Website für einen Gerüstverleih (GmbH) im Rhein-Main-Gebiet mit
**Online-Mietsystem**: Gerüst-Katalog, Verfügbarkeitsprüfung, Mietkorb,
unverbindliche Mietanfrage und geschützter Admin-Bereich. Ausgelegt für Deployment
auf **Fly.io** mit **Cloudflare** als DNS/CDN und eigener Domain.

> ⚠️ Firmenname, Domain, Adresse und Impressum/Datenschutz sind ein konsistenter,
> **fiktiver Demo-Auftritt** (GerüstWerk Rhein-Main GmbH). Telefonnummer, HRB,
> USt-IdNr. und Geschäftsführer sind frei erfunden. Vor einem echten Livegang
> durch die tatsächlichen Angaben ersetzen (zentral in `src/config/site.js`) und
> die Rechtstexte anwaltlich prüfen lassen.

## Stack

| Schicht | Technik |
|---|---|
| Frontend | React 19 + Vite (eigener Mini-Router, kein schweres Framework) |
| Backend | Node.js + Express 5 (API + Auslieferung des gebauten Frontends, eine Origin) |
| Datenbank | SQLite (`better-sqlite3`) — Katalog, Mietanfragen, Kontaktnachrichten |
| E-Mail | Resend (optional; ohne Key werden Anfragen nur in der DB gespeichert) |
| Schriften | Saira Condensed + IBM Plex **lokal** (DSGVO-konform, kein Google-Fonts-Aufruf) |
| Deploy | Docker → Fly.io (Region `fra`), Cloudflare DNS/CDN, GitHub Actions |

## Funktionen

- **Gerüst-Katalog** mit Kategorien (Fassaden-, Fahr-, Treppen-, Schutzgerüste, Zubehör)
- **Mietkorb** mit Mietzeitraum, Live-Preisschätzung (Tages-/Wochenpreis, Wochenrabatt ab 7 Tagen)
- **Verfügbarkeitsprüfung**: zeigt je Position, wie viel im Zeitraum frei ist (überlappende Anfragen werden berücksichtigt)
- **Mietanfrage** mit Kundendaten, Lieferung/Selbstabholung, DSGVO-Einwilligung → Speicherung in der DB + optional E-Mail
- **Bestätigungsseite** mit Referenznummer
- **Kontaktformular**
- **Admin-Bereich** (`/admin`, Token-geschützt): Anfragen einsehen, Status setzen, **CSV-Export**
- Impressum / Datenschutz / AGB (Vorlagen, DDG/DSGVO)

## Lokal entwickeln

```bash
npm install
npm run dev        # Frontend (:5173) + API (:3001) parallel
# nur Frontend:  npm run dev:web
# nur API:       npm run dev:api
```

Der Katalog wird beim ersten Start automatisch in SQLite angelegt (`server/seed.js`).
Neu befüllen/aktualisieren: `npm run seed`.

`/admin` lokal nutzen: in `.env` ein `ADMIN_TOKEN` setzen (siehe `.env.example`).

## Produktion testen (Docker)

```bash
npm run docker:up     # Build + Start → http://localhost:8080
```

## Platzhalter ersetzen (vor Livegang)

Zentrale Stelle: **`src/config/site.js`** (Name, Domain, Adresse, Kontakt, Impressum-Daten,
Kennzahlen). Zusätzlich anpassen:

- `index.html` (Title, Description, OG-Tags, `canonical`)
- `public/robots.txt`, `public/sitemap.xml` (echte Domain)
- `public/manifest.webmanifest` (App-Name)
- `server/mail.js` (Absender + Fußzeile der E-Mails)
- `fly.toml` (eindeutiger App-Name)
- Preise/Bestand/Texte des Katalogs in `server/seed.js`

Volltextsuche zur Kontrolle nach: `geruestwerk-rheinmain.de`, `GerüstWerk`,
`Industriestraße`, `HRB 98765`, `Andreas Berger`.



## Deployment

Schritt-für-Schritt für **Fly.io + Cloudflare + eigene Domain**: siehe **[DEPLOY.md](./DEPLOY.md)**.

## Projektstruktur

```
├── index.html              HTML-Einstieg (Vite)
├── src/
│   ├── main.jsx            Bootstrap (Router + Mietkorb-Context)
│   ├── App.jsx             Routing
│   ├── router.jsx          Mini-History-Router
│   ├── config/site.js      ► ZENTRALE Firmen-/Seiten-Konfiguration
│   ├── context/RentalContext.jsx   Mietkorb (localStorage)
│   ├── lib/                api, pricing, format
│   ├── components/         Header, Footer, ProductCard, DateRange, Icon, Meta
│   └── pages/              Home, Katalog, Produkt, Mietanfrage, Bestaetigung,
│                           Leistungen, Ablauf, Referenzen, UeberUns, Kontakt,
│                           Admin, Impressum, Datenschutz, AGB, NotFound
├── server/
│   ├── index.js           Express (API + statisches Frontend)
│   ├── db.js              SQLite-Schema + Queries + Verfügbarkeit
│   ├── seed.js            Gerüst-Katalog
│   ├── pricing.js        Preis-/Zeitraumberechnung (Server-Wahrheit)
│   └── mail.js           Resend-Versand (optional)
├── public/                fonts/ (lokal), icons/, robots.txt, sitemap.xml, manifest
├── Dockerfile  fly.toml  docker-compose.yml
└── .github/workflows/deploy.yml
```

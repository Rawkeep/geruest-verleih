# Demo-Anleitung — GerüstWerk Rhein-Main

Lokale Vorführung der Website inkl. Online-Mietsystem und Admin-Bereich.
Frontend, API und Admin laufen auf **einer Origin**: <http://localhost:8080>.

## Schnellstart

```bash
cd geruest-export
./start-demo.sh
```

Das Skript installiert (falls nötig) Abhängigkeiten, baut das Frontend, befüllt
den Gerüst-Katalog und startet den Server. Beenden mit **Strg+C**.

> Voraussetzung: Node.js ≥ 18 (getestet mit Node 25).

### Optional: Admin-Bereich mit Beispieldaten füllen

In einem zweiten Terminal, während der Server läuft:

```bash
cd geruest-export
./seed-demo-bookings.sh
```

Legt 3 realistische Mietanfragen (eine davon „bestätigt") + 1 Kontaktnachricht an.

## Zugangsdaten

| Was | Wert |
|---|---|
| App | <http://localhost:8080> |
| Admin-Bereich | <http://localhost:8080/admin> |
| Admin-Token | `demo-admin-2026` |

## Vorführ-Drehbuch (5 Minuten)

1. **Startseite** — Kennzahlen, Schnell-Anfrage-Box, Leistungsübersicht.
2. **Katalog** (`/katalog`) — 9 Gerüst-Positionen in Kategorien (Fassaden-, Fahr-,
   Treppen-, Schutzgerüste, Zubehör), je mit Tages-/Wochenpreis.
3. **Mietkorb füllen** — bei einem Produkt „Hinzufügen", Mietzeitraum wählen.
   → Live-Preisschätzung (Wochenrabatt ab 7 Tagen), Verfügbarkeitsprüfung.
4. **Mietanfrage** (`/mietanfrage`) — Kundendaten, Lieferung vs. Selbstabholung,
   DSGVO-Einwilligung → Absenden → **Bestätigungsseite mit Referenznummer**.
5. **Admin** (`/admin`) — mit Token anmelden → Anfragen einsehen, **Status setzen**
   (angefragt → bestätigt → abgeschlossen), nach Status filtern, **CSV-Export**.

## Gut zu wissen

- **Preise sind Server-Wahrheit:** Die Live-Schätzung im Korb dient nur der Anzeige;
  beim Absenden rechnet der Server verbindlich nach (`server/pricing.js`).
- **Verfügbarkeit** berücksichtigt überlappende Anfragen im gewählten Zeitraum.
- **E-Mail-Versand (Resend)** ist optional und im Demo-Modus **inaktiv** — Anfragen
  werden nur in der SQLite-DB (`data/geruestwerk.db`) gespeichert. Für echten Versand
  `RESEND_API_KEY` setzen (siehe `server/mail.js`).
- **Daten zurücksetzen:** `rm data/geruestwerk.db` und neu starten — der Katalog
  wird beim Start automatisch neu angelegt.
- **Platzhalter:** Firmenname, Domain, Adresse und Rechtstexte sind Vorlagen aus
  `src/config/site.js` — vor einem echten Livegang ersetzen (siehe `README.md`).

## API-Smoke-Test (optional)

```bash
curl http://localhost:8080/api/health
curl http://localhost:8080/api/products
curl -H "x-admin-token: demo-admin-2026" http://localhost:8080/api/admin/bookings
```

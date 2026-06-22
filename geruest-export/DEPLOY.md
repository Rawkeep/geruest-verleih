# Deployment — Fly.io + Cloudflare + eigene Domain

End-to-end-Anleitung, um die Website live zu schalten. Alle Befehle einmalig,
danach genügt `git push` (Auto-Deploy via GitHub Actions).

> Voraussetzungen: ein [Fly.io](https://fly.io)-Account, ein
> [Cloudflare](https://cloudflare.com)-Account und eine registrierte Domain.

---

## 0. Vorbereitung

```bash
# flyctl installieren
curl -L https://fly.io/install.sh | sh        # macOS/Linux
# Windows (PowerShell): iwr https://fly.io/install.sh -useb | iex

fly auth login
```

In `fly.toml` ist der App-Name `geruestwerk-rheinmain` voreingestellt — er muss
**global eindeutig** sein. Bei „name taken" einfach anpassen (auch in den Befehlen unten).

---

## 1. App anlegen, Volume & Secrets

```bash
# App aus vorhandener fly.toml registrieren (ohne sofortigen Deploy)
fly apps create geruestwerk-rheinmain

# Persistentes Volume für die SQLite-DB (Katalog + Mietanfragen)
fly volumes create gw_data --region fra --size 1 -a geruestwerk-rheinmain

# Pflicht: Admin-Token für /admin (sicheres Token erzeugen)
fly secrets set ADMIN_TOKEN="$(node -e "console.log(require('crypto').randomBytes(24).toString('hex'))")" -a geruestwerk-rheinmain

# Optional: E-Mail-Versand der Anfragen über Resend
fly secrets set \
  RESEND_API_KEY=re_xxx \
  MAIL_FROM="GerüstWerk Rhein-Main <anfrage@geruestwerk-rheinmain.de>" \
  MAIL_TO_INTERNAL="info@geruestwerk-rheinmain.de" \
  -a geruestwerk-rheinmain
```

---

## 2. Deployen

```bash
fly deploy
```

Danach läuft die Seite unter `https://geruestwerk-rheinmain.fly.dev`. Prüfen:

```bash
fly status
fly logs
fly open
```

> Die SQLite-DB liegt auf dem Volume (`/data/geruestwerk.db`) und übersteht Deploys
> und `auto_stop_machines`. Der Gerüst-Katalog wird beim ersten Start automatisch angelegt.

---

## 3. Domain über Cloudflare verbinden

### 3.1 Domain hinzufügen
1. Domain in Cloudflare als Site hinzufügen.
2. Falls extern registriert: die von Cloudflare angezeigten **Nameserver** beim Registrar
   eintragen und Aktivierung abwarten.

### 3.2 Variante A — einfach & empfohlen (DNS only)
Fly stellt das TLS-Zertifikat selbst aus. Cloudflare-Einträge auf **„DNS only" (graue Wolke)**.

```bash
fly certs add geruestwerk-rheinmain.de        -a geruestwerk-rheinmain
fly certs add www.geruestwerk-rheinmain.de    -a geruestwerk-rheinmain
```

`fly certs add` zeigt die nötigen DNS-Einträge — **genau so** in Cloudflare anlegen, typischerweise:

| Typ | Name | Inhalt | Proxy |
|---|---|---|---|
| CNAME | `@` (bzw. `geruestwerk-rheinmain.de`) | `geruestwerk-rheinmain.fly.dev` | **DNS only** |
| CNAME | `www` | `geruestwerk-rheinmain.fly.dev` | **DNS only** |

(Cloudflare unterstützt CNAME am Root via „CNAME-Flattening". Folge bei abweichender
Ausgabe immer dem, was `fly certs add` ausgibt — z. B. einem `_acme-challenge`-Eintrag.)

Status prüfen, bis „Issued":

```bash
fly certs show geruestwerk-rheinmain.de -a geruestwerk-rheinmain
```

### 3.3 Variante B — mit Cloudflare-Proxy (orange Wolke, optional)
1. Erst Variante A abschließen (Fly-Zertifikat = „Issued").
2. Beide CNAME-Einträge auf **Proxied (orange Wolke)** stellen.
3. **SSL/TLS → Overview → „Full (strict)"** wählen.

### 3.4 Nach dem Verbinden anpassen
- `public/robots.txt` und `public/sitemap.xml` (`https://geruestwerk-rheinmain.de`)
- `index.html` (`canonical`, OG-`url`/`image`) und `src/config/site.js` (`domain`, `url`)

---

## 4. Automatischer Deploy bei jedem Push (GitHub Actions)

Workflow: `.github/workflows/deploy.yml` (an der **Repo-Wurzel**, da der Code im
Unterordner `geruest-export/` liegt; der Deploy-Schritt nutzt `working-directory:
geruest-export`) — deployt bei Push auf `main`, der `geruest-export/**` ändert.

```bash
# Deploy-Token erzeugen
fly tokens create deploy -a geruestwerk-rheinmain
```

Den ausgegebenen Token (`FlyV1 …`) in GitHub hinterlegen:
**Repo → Settings → Secrets and variables → Actions → New repository secret**
→ Name `FLY_API_TOKEN`, Wert = der Token.

Danach genügt `git push` auf `main`; den Fortschritt zeigt der **Actions**-Tab.

> Die App muss einmalig existieren (Schritt 1), bevor der Workflow deployen kann.

---

## 5. Pflege

```bash
fly deploy                       # nach Codeänderungen
fly secrets set MAIL_TO_INTERNAL=neu@geruestwerk-rheinmain.de -a geruestwerk-rheinmain
fly scale show
fly scale count 1                # Anzahl Maschinen
```

`min_machines_running = 1` (in `fly.toml`) hält die Seite ohne Kaltstart erreichbar.
Für minimale Kosten auf `0` setzen — dann startet die erste Anfrage die Maschine
(kurze Verzögerung).

---

## 6. Kostenrahmen (Orientierung)

- Fly.io: eine `shared-cpu-1x`/512 MB-Maschine + 1 GB Volume liegt im günstigen Bereich
  (bei `min_machines_running = 0` nahe null bei wenig Traffic).
- Cloudflare: DNS/CDN im **Free**-Plan ausreichend.
- Domain: je nach Endung und Registrar.

Verbindliche Preise bei den Anbietern prüfen.

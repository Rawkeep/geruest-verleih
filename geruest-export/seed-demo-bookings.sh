#!/usr/bin/env bash
# Legt realistische Demo-Mietanfragen + eine Kontaktnachricht an, damit der
# Admin-Bereich bei der Vorführung gefüllt ist. Server muss laufen (start-demo.sh).
# Nutzung:  ./seed-demo-bookings.sh
set -euo pipefail
BASE="${BASE:-http://localhost:8080}"
TOK="${ADMIN_TOKEN:-demo-admin-2026}"

post() { curl -s -X POST "$BASE/api/bookings" -H "Content-Type: application/json" -d "$1" >/dev/null; }

post '{"company":"Bauunternehmen Holzer GmbH","name":"Thomas Holzer","email":"holzer@bau-holzer.de","phone":"06980012345","delivery":true,"street":"Mainzer Landstraße 142","zip":"60327","city":"Frankfurt am Main","start":"2026-07-06","end":"2026-08-02","items":[{"slug":"fassadengeruest-stahl-070","qty":320},{"slug":"konsole-anker-set","qty":40}],"message":"Fassadensanierung Bürogebäude, 4 Stockwerke. Aufbau durch Ihr Team gewünscht."}'
post '{"company":"Maler Sonnenschein","name":"Petra Sonnenschein","email":"info@maler-sonnenschein.de","phone":"06151998877","delivery":true,"street":"Rheinstraße 8","zip":"64283","city":"Darmstadt","start":"2026-06-29","end":"2026-07-05","items":[{"slug":"fahrgeruest-alu-bis-8m","qty":2}],"message":"Innenanstrich Treppenhaus, Selbstaufbau."}'
post '{"name":"Jürgen Klein","email":"j.klein@gmx.de","phone":"01751234567","delivery":false,"start":"2026-07-13","end":"2026-07-19","items":[{"slug":"treppenturm-bautreppe","qty":1},{"slug":"geruesttreppe-alu","qty":2}],"message":"Privat, Abholung am Lager."}'

# Eine Anfrage bestätigen, damit verschiedene Status sichtbar sind.
REF=$(curl -s -H "x-admin-token: $TOK" "$BASE/api/admin/bookings" | node -e 'let d="";process.stdin.on("data",c=>d+=c);process.stdin.on("end",()=>{const b=JSON.parse(d).bookings;const m=b.find(x=>x.name==="Petra Sonnenschein");process.stdout.write(m?m.ref:"")})')
[ -n "$REF" ] && curl -s -X PATCH "$BASE/api/admin/bookings/$REF" -H "x-admin-token: $TOK" -H "Content-Type: application/json" -d '{"status":"bestaetigt"}' >/dev/null

curl -s -X POST "$BASE/api/contact" -H "Content-Type: application/json" -d '{"name":"Sandra Vogel","email":"s.vogel@architektur-vogel.de","phone":"0691122334","message":"Brauchen wir für ein Neubauprojekt in Offenbach ab September ein Angebot für Fassadengerüst?"}' >/dev/null

# Glaubwürdigen Besucher-Verlauf für den Footer-Zähler seeden.
DB_PATH="${DB_PATH:-./data/geruestwerk.db}" node "$(dirname "$0")/seed-visits.mjs"

echo "Demo-Daten angelegt. Admin: $BASE/admin (Token: $TOK)"

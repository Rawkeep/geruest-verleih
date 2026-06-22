// Seedet einen glaubwürdigen Besucher-Verlauf für die Demo (letzte ~90 Tage).
// Nutzung:  DB_PATH=./data/geruestwerk.db node seed-visits.mjs
import Database from "better-sqlite3";

const DB_PATH = process.env.DB_PATH || "./data/geruestwerk.db";
const db = new Database(DB_PATH);
db.pragma("busy_timeout = 5000");
db.exec("CREATE TABLE IF NOT EXISTS visits (day TEXT PRIMARY KEY, count INTEGER NOT NULL DEFAULT 0);");

const DAYS = 90;
const today = new Date();
const upsert = db.prepare(
  "INSERT INTO visits (day, count) VALUES (?, ?) ON CONFLICT(day) DO UPDATE SET count = excluded.count"
);

let total = 0;
const tx = db.transaction(() => {
  for (let i = DAYS; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const iso = d.toISOString().slice(0, 10);
    const weekday = d.getDay(); // 0 So … 6 Sa
    const base = weekday === 0 || weekday === 6 ? 6 : 22; // werktags mehr
    const seasonal = 1 + (DAYS - i) / DAYS; // sanft steigender Trend
    const jitter = ((i * 7 + 3) % 9) - 4; // deterministische Schwankung ±4
    const count = Math.max(1, Math.round(base * seasonal) + jitter);
    upsert.run(iso, count);
    total += count;
  }
});
tx();

const today_iso = today.toISOString().slice(0, 10);
const todayCount = db.prepare("SELECT count FROM visits WHERE day = ?").get(today_iso)?.count ?? 0;
console.log(`[visits] Verlauf für ${DAYS + 1} Tage geseedet — gesamt ${total}, heute ${todayCount}.`);
db.close();

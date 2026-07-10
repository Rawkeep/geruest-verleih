import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import rateLimit from "express-rate-limit";
import crypto from "crypto";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { existsSync } from "fs";
import * as store from "./db.js";
import { seedIfEmpty } from "./seed.js";
import { rentalDays, linePrice } from "./pricing.js";
import { sendBookingMails, sendInquiryMail, mailEnabled } from "./mail.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = join(__dirname, "..", "dist");
const isProd = process.env.NODE_ENV === "production";
const PORT = process.env.PORT || 3001;
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || "";

const app = express();
app.set("trust proxy", 1); // hinter Fly-/Cloudflare-Proxy: korrektes req.ip + Protokoll

// ─── Security ───
app.use(
  helmet({
    contentSecurityPolicy: isProd
      ? {
          directives: {
            defaultSrc: ["'self'"],
            // Inline-JSON-LD (Schema.org, in index.html) per Hash freigegeben —
            // hält die Policy streng (kein 'unsafe-inline'). Bei Änderung des
            // ld+json-Blocks neu berechnen: siehe Hinweis in index.html.
            scriptSrc: ["'self'", "'sha256-BaPNr04Y+T6B/kR9simb0/FaOleZYjzHZzTib3OtPco='"],
            styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
            imgSrc: ["'self'", "data:", "https:"],
            fontSrc: ["'self'", "https://fonts.gstatic.com"],
            connectSrc: ["'self'"],
            objectSrc: ["'none'"],
            frameAncestors: ["'self'"],
            upgradeInsecureRequests: [],
          },
        }
      : false,
    crossOriginEmbedderPolicy: false,
  })
);
app.use(compression());
app.use(cors({ origin: isProd ? false : true }));
app.use(express.json({ limit: "256kb" }));

const apiLimiter = rateLimit({ windowMs: 60_000, max: 120, standardHeaders: true, legacyHeaders: false });
const writeLimiter = rateLimit({ windowMs: 60_000, max: 12, standardHeaders: true, legacyHeaders: false });
app.use("/api", apiLimiter);

// ─── Helpers ───
const ok = (res, data) => res.json({ ok: true, ...data });
const fail = (res, code, error) => res.status(code).json({ ok: false, error });
const isEmail = (s) => typeof s === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.trim());
const clean = (s, max = 2000) => (typeof s === "string" ? s.trim().slice(0, max) : "");

function makeRef() {
  const y = new Date().getFullYear();
  const rnd = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `GW-${y}-${rnd}`;
}

// Normalisiert die Positionsliste aus dem Request gegen den Katalog und rechnet
// Preise + Verfügbarkeit verbindlich nach. Gibt {error} oder {items,...} zurück.
function buildQuote({ items, start, end, excludeBookingId = 0 }) {
  if (!Array.isArray(items) || items.length === 0) return { error: "Keine Positionen ausgewählt." };
  if (items.length > 30) return { error: "Zu viele Positionen." };
  const days = rentalDays(start, end);
  if (!days) return { error: "Ungültiger Mietzeitraum." };
  if (days > 365) return { error: "Mietzeitraum zu lang (max. 365 Tage)." };

  const out = [];
  let total = 0;
  let depositTotal = 0;
  const issues = [];

  for (const raw of items) {
    const qty = Math.floor(Number(raw.qty));
    if (!Number.isFinite(qty) || qty <= 0 || qty > 100000) return { error: "Ungültige Menge." };
    const product = raw.slug ? store.getProduct(raw.slug) : store.getProductById(Number(raw.id));
    if (!product) return { error: `Produkt nicht gefunden: ${raw.slug || raw.id}` };

    const avail = store.availability(product.id, start, end, excludeBookingId);
    const line = linePrice({ qty, priceDay: product.price_day, priceWeek: product.price_week, days });
    const deposit = Math.round(qty * product.deposit * 100) / 100;
    total += line;
    depositTotal += deposit;
    const available = avail.available >= qty;
    if (!available) issues.push({ slug: product.slug, name: product.name, requested: qty, available: avail.available });

    out.push({
      product_id: product.id,
      slug: product.slug,
      name: product.name,
      unit: product.unit,
      qty,
      price_day: product.price_day,
      price_week: product.price_week,
      line_net: line,
      deposit,
      available: avail.available,
      enough: available,
    });
  }
  return {
    items: out,
    days,
    total_net: Math.round(total * 100) / 100,
    deposit_total: Math.round(depositTotal * 100) / 100,
    issues,
    allAvailable: issues.length === 0,
  };
}

// ─── Öffentliche API ───
app.get("/api/health", (_req, res) => ok(res, { service: "geruestwerk", mail: mailEnabled(), time: new Date().toISOString() }));
// Schlanker Healthcheck für den Fly-Proxy (siehe fly.toml).
app.get("/healthz", (_req, res) => res.status(200).type("text").send("ok"));

// ─── Besucherzähler: Erfassung öffentlich, Auswertung nur im Admin ───
const visitDay = () => new Date().toISOString().slice(0, 10);
// Zählt einen Besuch (pro Browser-Sitzung einmal, vom Frontend gesteuert).
// Gibt bewusst KEINE Zahlen zurück — die Statistik sieht nur der Betreiber.
app.post("/api/visit", (_req, res) => {
  store.recordVisit(visitDay());
  ok(res, {});
});

app.get("/api/products", (_req, res) => ok(res, { products: store.listProducts() }));

app.get("/api/products/:slug", (req, res) => {
  const p = store.getProduct(clean(req.params.slug, 80));
  if (!p) return fail(res, 404, "Produkt nicht gefunden.");
  ok(res, { product: p });
});

// Verfügbarkeit + Preisschätzung für eine Auswahl (Mietkorb).
app.post("/api/availability", (req, res) => {
  const quote = buildQuote(req.body || {});
  if (quote.error) return fail(res, 400, quote.error);
  ok(res, quote);
});

// Mietanfrage absenden.
app.post("/api/bookings", writeLimiter, async (req, res) => {
  const b = req.body || {};
  const name = clean(b.name, 120);
  const email = clean(b.email, 160);
  const phone = clean(b.phone, 60);
  if (!name || !isEmail(email) || !phone) return fail(res, 400, "Name, gültige E-Mail und Telefon sind erforderlich.");

  const delivery = b.delivery !== false;
  const street = clean(b.street, 160);
  const zip = clean(b.zip, 12);
  const city = clean(b.city, 100);
  if (delivery && (!street || !zip || !city))
    return fail(res, 400, "Für die Lieferung sind Straße, PLZ und Ort erforderlich.");

  const quote = buildQuote({ items: b.items, start: clean(b.start, 12), end: clean(b.end, 12) });
  if (quote.error) return fail(res, 400, quote.error);
  if (!quote.allAvailable)
    return res.status(409).json({ ok: false, error: "Nicht alle Positionen sind im Zeitraum verfügbar.", issues: quote.issues });

  const ref = makeRef();
  const created_at = new Date().toISOString();
  const booking = {
    ref,
    company: clean(b.company, 160) || null,
    name,
    email,
    phone,
    delivery: delivery ? 1 : 0,
    street: delivery ? street : null,
    zip: delivery ? zip : null,
    city: delivery ? city : null,
    start_date: clean(b.start, 12),
    end_date: clean(b.end, 12),
    days: quote.days,
    message: clean(b.message, 2000) || null,
    total_net: quote.total_net,
    deposit_total: quote.deposit_total,
    created_at,
  };
  const items = quote.items.map((i) => ({
    product_id: i.product_id,
    name: i.name,
    unit: i.unit,
    qty: i.qty,
    price_day: i.price_day,
    price_week: i.price_week,
    line_net: i.line_net,
    deposit: i.deposit,
  }));

  try {
    store.createBooking(booking, items);
  } catch (err) {
    console.error("[bookings] DB-Fehler:", err.message);
    return fail(res, 500, "Anfrage konnte nicht gespeichert werden.");
  }

  // Mailversand best-effort, blockiert die Antwort nicht hart.
  sendBookingMails({ ...booking, delivery, items }).catch(() => {});
  ok(res, { ref, days: quote.days, total_net: quote.total_net, deposit_total: quote.deposit_total });
});

// Kontaktformular.
app.post("/api/contact", writeLimiter, async (req, res) => {
  const q = req.body || {};
  const name = clean(q.name, 120);
  const email = clean(q.email, 160);
  const message = clean(q.message, 4000);
  if (!name || !isEmail(email) || message.length < 5) return fail(res, 400, "Name, gültige E-Mail und Nachricht erforderlich.");
  const row = {
    name,
    email,
    phone: clean(q.phone, 60) || null,
    subject: clean(q.subject, 160) || null,
    message,
    created_at: new Date().toISOString(),
  };
  try {
    store.createInquiry(row);
  } catch (err) {
    console.error("[contact] DB-Fehler:", err.message);
    return fail(res, 500, "Nachricht konnte nicht gespeichert werden.");
  }
  sendInquiryMail(row).catch(() => {});
  ok(res, {});
});

// ─── Admin (Token-geschützt) ───
function requireAdmin(req, res, next) {
  if (!ADMIN_TOKEN) return fail(res, 503, "Admin nicht konfiguriert (ADMIN_TOKEN fehlt).");
  const token = req.get("x-admin-token") || "";
  const a = Buffer.from(token);
  const b = Buffer.from(ADMIN_TOKEN);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return fail(res, 401, "Nicht autorisiert.");
  next();
}

const VALID_STATUS = new Set(["angefragt", "bestaetigt", "abgeschlossen", "storniert"]);

app.get("/api/admin/bookings", requireAdmin, (req, res) => {
  const status = clean(req.query.status, 20);
  ok(res, { bookings: store.listBookings(VALID_STATUS.has(status) ? status : undefined) });
});

app.patch("/api/admin/bookings/:ref", requireAdmin, (req, res) => {
  const status = clean(req.body?.status, 20);
  if (!VALID_STATUS.has(status)) return fail(res, 400, "Ungültiger Status.");
  const changes = store.updateBookingStatus(clean(req.params.ref, 30), status);
  if (!changes) return fail(res, 404, "Buchung nicht gefunden.");
  ok(res, { status });
});

app.get("/api/admin/inquiries", requireAdmin, (_req, res) => ok(res, { inquiries: store.listInquiries() }));

// Besucherstatistik — nur für den Betreiber.
app.get("/api/admin/stats", requireAdmin, (_req, res) => ok(res, { stats: store.visitStats(visitDay()) }));

// ─── Statisches Frontend + SPA-Fallback ───
if (existsSync(DIST)) {
  app.use(express.static(DIST, { maxAge: isProd ? "1y" : 0, index: false }));
  app.get(/^\/(?!api\/).*/, (_req, res) => res.sendFile(join(DIST, "index.html")));
} else {
  app.get("/", (_req, res) =>
    res.status(200).send("GerüstWerk API läuft. Frontend noch nicht gebaut — `npm run build` ausführen.")
  );
}

// ─── Start ───
seedIfEmpty();
app.listen(PORT, () => {
  console.log(`GerüstWerk-Server läuft auf :${PORT} (${isProd ? "prod" : "dev"}) — Mail ${mailEnabled() ? "aktiv" : "inaktiv"}`);
});

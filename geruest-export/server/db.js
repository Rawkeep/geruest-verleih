/**
 * SQLite-Persistenz für GerüstWerk Rhein-Main.
 *
 * Hält den Gerüst-Katalog (products), Mietanfragen/Buchungen (bookings +
 * booking_items) und allgemeine Kontaktanfragen (inquiries).
 *
 * In Produktion liegt die Datei auf einem Fly-Volume (DB_PATH=/data/geruestwerk.db),
 * damit Anfragen Restarts und `auto_stop_machines` überleben. In Entwicklung
 * standardmäßig ./data/geruestwerk.db.
 *
 * better-sqlite3 ist synchron — für diese kleine, schreibarme Last ideal.
 */
import Database from "better-sqlite3";
import { dirname } from "path";
import { mkdirSync } from "fs";

const DB_PATH = process.env.DB_PATH || "./data/geruestwerk.db";

let _db = null;

/** Lazy-Open + Migration. Beim ersten Zugriff initialisiert. */
export function db() {
  if (_db) return _db;
  mkdirSync(dirname(DB_PATH), { recursive: true });
  _db = new Database(DB_PATH);
  _db.pragma("journal_mode = WAL");
  _db.pragma("busy_timeout = 5000");
  _db.pragma("foreign_keys = ON");
  _db.exec(`
    CREATE TABLE IF NOT EXISTS products (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      slug        TEXT UNIQUE NOT NULL,
      name        TEXT NOT NULL,
      category    TEXT NOT NULL,
      summary     TEXT NOT NULL,
      description TEXT NOT NULL,
      unit        TEXT NOT NULL,            -- 'm2' | 'stk'
      price_day   REAL NOT NULL,            -- Tagespreis je Einheit (netto, EUR)
      price_week  REAL NOT NULL,            -- Wochenpreis je Einheit (netto, EUR)
      deposit     REAL NOT NULL DEFAULT 0,  -- Kaution je Einheit (EUR)
      stock       INTEGER NOT NULL,         -- verfügbarer Bestand (Einheiten)
      specs       TEXT NOT NULL DEFAULT '[]', -- JSON: [{label,value}]
      sort        INTEGER NOT NULL DEFAULT 0,
      active      INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS bookings (
      id            INTEGER PRIMARY KEY AUTOINCREMENT,
      ref           TEXT UNIQUE NOT NULL,
      status        TEXT NOT NULL DEFAULT 'angefragt', -- angefragt|bestaetigt|abgeschlossen|storniert
      company       TEXT,
      name          TEXT NOT NULL,
      email         TEXT NOT NULL,
      phone         TEXT NOT NULL,
      delivery      INTEGER NOT NULL DEFAULT 1,        -- 1=Lieferung, 0=Selbstabholung
      street        TEXT,
      zip           TEXT,
      city          TEXT,
      start_date    TEXT NOT NULL,
      end_date      TEXT NOT NULL,
      days          INTEGER NOT NULL,
      message       TEXT,
      total_net     REAL NOT NULL DEFAULT 0,
      deposit_total REAL NOT NULL DEFAULT 0,
      created_at    TEXT NOT NULL,
      updated_at    TEXT
    );

    CREATE TABLE IF NOT EXISTS booking_items (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      booking_id  INTEGER NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
      product_id  INTEGER NOT NULL REFERENCES products(id),
      name        TEXT NOT NULL,
      unit        TEXT NOT NULL,
      qty         INTEGER NOT NULL,
      price_day   REAL NOT NULL,
      price_week  REAL NOT NULL,
      line_net    REAL NOT NULL,
      deposit     REAL NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS inquiries (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      name        TEXT NOT NULL,
      email       TEXT NOT NULL,
      phone       TEXT,
      subject     TEXT,
      message     TEXT NOT NULL,
      created_at  TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS visits (
      day   TEXT PRIMARY KEY,            -- YYYY-MM-DD
      count INTEGER NOT NULL DEFAULT 0
    );

    CREATE INDEX IF NOT EXISTS idx_items_product ON booking_items(product_id);
    CREATE INDEX IF NOT EXISTS idx_bookings_dates ON bookings(start_date, end_date);
  `);
  return _db;
}

// ─── Katalog ───
export function listProducts() {
  return db()
    .prepare("SELECT * FROM products WHERE active = 1 ORDER BY sort, name")
    .all()
    .map(hydrateProduct);
}

export function getProduct(slug) {
  const row = db().prepare("SELECT * FROM products WHERE slug = ? AND active = 1").get(slug);
  return row ? hydrateProduct(row) : null;
}

export function getProductById(id) {
  const row = db().prepare("SELECT * FROM products WHERE id = ?").get(id);
  return row ? hydrateProduct(row) : null;
}

function hydrateProduct(row) {
  return { ...row, specs: safeJson(row.specs, []), active: !!row.active };
}

export function countProducts() {
  return db().prepare("SELECT COUNT(*) AS n FROM products").get().n;
}

export function upsertProduct(p) {
  db()
    .prepare(
      `INSERT INTO products (slug,name,category,summary,description,unit,price_day,price_week,deposit,stock,specs,sort,active)
       VALUES (@slug,@name,@category,@summary,@description,@unit,@price_day,@price_week,@deposit,@stock,@specs,@sort,1)
       ON CONFLICT(slug) DO UPDATE SET
         name=@name, category=@category, summary=@summary, description=@description,
         unit=@unit, price_day=@price_day, price_week=@price_week, deposit=@deposit,
         stock=@stock, specs=@specs, sort=@sort`
    )
    .run({ ...p, specs: JSON.stringify(p.specs || []) });
}

// ─── Verfügbarkeit ───
// Bereits "geblockte" Menge eines Produkts in einem Zeitraum = Summe der qty
// aus Buchungen mit Status angefragt/bestaetigt, deren Zeitraum sich überschneidet.
// Überschneidung: start <= other_end AND end >= other_start.
export function reservedQty(productId, start, end, excludeBookingId = 0) {
  const row = db()
    .prepare(
      `SELECT COALESCE(SUM(bi.qty),0) AS qty
         FROM booking_items bi
         JOIN bookings b ON b.id = bi.booking_id
        WHERE bi.product_id = ?
          AND b.status IN ('angefragt','bestaetigt')
          AND b.id != ?
          AND b.start_date <= ?
          AND b.end_date   >= ?`
    )
    .get(productId, excludeBookingId, end, start);
  return row.qty;
}

export function availability(productId, start, end, excludeBookingId = 0) {
  const p = getProductById(productId);
  if (!p) return null;
  const reserved = reservedQty(productId, start, end, excludeBookingId);
  return { product: p, stock: p.stock, reserved, available: Math.max(0, p.stock - reserved) };
}

// ─── Buchungen ───
const _insBooking = (database) =>
  database.prepare(
    `INSERT INTO bookings
       (ref,status,company,name,email,phone,delivery,street,zip,city,start_date,end_date,days,message,total_net,deposit_total,created_at)
     VALUES
       (@ref,'angefragt',@company,@name,@email,@phone,@delivery,@street,@zip,@city,@start_date,@end_date,@days,@message,@total_net,@deposit_total,@created_at)`
  );

const _insItem = (database) =>
  database.prepare(
    `INSERT INTO booking_items (booking_id,product_id,name,unit,qty,price_day,price_week,line_net,deposit)
     VALUES (@booking_id,@product_id,@name,@unit,@qty,@price_day,@price_week,@line_net,@deposit)`
  );

/** Atomar: Buchung + Positionen schreiben. */
export function createBooking(booking, items) {
  const database = db();
  const tx = database.transaction(() => {
    const info = _insBooking(database).run(booking);
    const bookingId = info.lastInsertRowid;
    const insItem = _insItem(database);
    for (const it of items) insItem.run({ ...it, booking_id: bookingId });
    return bookingId;
  });
  return tx();
}

export function getBookingByRef(ref) {
  const b = db().prepare("SELECT * FROM bookings WHERE ref = ?").get(ref);
  if (!b) return null;
  b.items = db().prepare("SELECT * FROM booking_items WHERE booking_id = ?").all(b.id);
  b.delivery = !!b.delivery;
  return b;
}

export function listBookings(status) {
  const rows = status
    ? db().prepare("SELECT * FROM bookings WHERE status = ? ORDER BY created_at DESC").all(status)
    : db().prepare("SELECT * FROM bookings ORDER BY created_at DESC").all();
  const itemsStmt = db().prepare("SELECT * FROM booking_items WHERE booking_id = ?");
  return rows.map((b) => ({ ...b, delivery: !!b.delivery, items: itemsStmt.all(b.id) }));
}

export function updateBookingStatus(ref, status) {
  return db()
    .prepare("UPDATE bookings SET status = ?, updated_at = ? WHERE ref = ?")
    .run(status, new Date().toISOString(), ref).changes;
}

// ─── Kontaktanfragen ───
export function createInquiry(q) {
  return db()
    .prepare(
      "INSERT INTO inquiries (name,email,phone,subject,message,created_at) VALUES (@name,@email,@phone,@subject,@message,@created_at)"
    )
    .run(q).lastInsertRowid;
}

export function listInquiries() {
  return db().prepare("SELECT * FROM inquiries ORDER BY created_at DESC").all();
}

// ─── Besucherzähler (DSGVO-freundlich: nur ein Tageszähler, keine IPs/Cookies) ───
export function recordVisit(day) {
  db()
    .prepare("INSERT INTO visits (day, count) VALUES (?, 1) ON CONFLICT(day) DO UPDATE SET count = count + 1")
    .run(day);
}

export function visitStats(day) {
  const total = db().prepare("SELECT COALESCE(SUM(count), 0) AS n FROM visits").get().n;
  const today = db().prepare("SELECT COALESCE(count, 0) AS n FROM visits WHERE day = ?").get(day).n;
  return { total, today };
}

function safeJson(s, fallback) {
  try {
    return JSON.parse(s);
  } catch {
    return fallback;
  }
}

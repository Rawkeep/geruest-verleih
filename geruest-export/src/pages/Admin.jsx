import { useEffect, useState, useCallback } from "react";
import { useMeta } from "../components/Meta.jsx";
import Icon from "../components/Icon.jsx";
import { api } from "../lib/api.js";
import { eur, formatDate, STATUS_LABELS } from "../lib/format.js";

const fmtCount = (n) => new Intl.NumberFormat("de-DE").format(Number(n) || 0);

const STATUSES = ["angefragt", "bestaetigt", "abgeschlossen", "storniert"];
const STATUS_BADGE = {
  angefragt: "badge--info",
  bestaetigt: "badge--ok",
  abgeschlossen: "badge",
  storniert: "badge--warn",
};

export default function Admin() {
  useMeta("Admin — Anfragen");
  const [token, setToken] = useState(() => sessionStorage.getItem("gw_admin_token") || "");
  const [authed, setAuthed] = useState(false);
  const [bookings, setBookings] = useState([]);
  const [stats, setStats] = useState(null);
  const [filter, setFilter] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // noindex setzen
  useEffect(() => {
    const m = document.createElement("meta");
    m.name = "robots";
    m.content = "noindex, nofollow";
    document.head.appendChild(m);
    return () => document.head.removeChild(m);
  }, []);

  const load = useCallback(
    async (tok, status) => {
      setLoading(true);
      setError("");
      try {
        const d = await api.adminBookings(tok, status || undefined);
        setBookings(d.bookings);
        setAuthed(true);
        sessionStorage.setItem("gw_admin_token", tok);
        api.adminStats(tok).then((s) => setStats(s.stats)).catch(() => {});
      } catch (err) {
        setError(err.status === 401 ? "Falsches Token." : err.message);
        setAuthed(false);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    if (token) load(token, filter);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function changeStatus(ref, status) {
    try {
      await api.adminSetStatus(token, ref, status);
      load(token, filter);
    } catch (err) {
      setError(err.message);
    }
  }

  function exportCsv() {
    const head = ["Referenz", "Status", "Erstellt", "Firma", "Name", "E-Mail", "Telefon", "Von", "Bis", "Tage", "Netto", "Kaution", "Lieferung", "Adresse"];
    const rows = bookings.map((b) => [
      b.ref, b.status, b.created_at, b.company || "", b.name, b.email, b.phone, b.start_date, b.end_date, b.days,
      b.total_net, b.deposit_total, b.delivery ? "Lieferung" : "Abholung",
      b.delivery ? `${b.street}, ${b.zip} ${b.city}` : "",
    ]);
    const csv = "﻿" + [head, ...rows].map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(";")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "anfragen.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  if (!authed) {
    return (
      <section className="section">
        <div className="container" style={{ maxWidth: 440 }}>
          <h1>Admin-Login</h1>
          <p className="muted">Anfragen-Übersicht — geschützt per Token (Server-Env <code>ADMIN_TOKEN</code>).</p>
          <form onSubmit={(e) => { e.preventDefault(); load(token, filter); }} className="card" style={{ padding: "1.4rem" }}>
            <div className="field">
              <label htmlFor="token">Admin-Token</label>
              <input id="token" className="input" type="password" value={token} onChange={(e) => setToken(e.target.value)} autoComplete="off" />
            </div>
            {error && <div className="alert alert--err">{error}</div>}
            <button className="btn btn--orange btn--block" disabled={loading}>{loading ? "Prüfe …" : "Anmelden"}</button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <h1 style={{ marginBottom: 0 }}>Mietanfragen <span className="muted" style={{ fontSize: "1rem" }}>({bookings.length})</span></h1>
          <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
            <select className="select" value={filter} onChange={(e) => { setFilter(e.target.value); load(token, e.target.value); }} style={{ width: "auto" }}>
              <option value="">Alle Status</option>
              {STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABELS[s]}</option>)}
            </select>
            <button className="btn btn--ghost btn--sm" onClick={exportCsv}><Icon name="arrow" size={15} /> CSV</button>
            <button className="btn btn--ghost btn--sm" onClick={() => { sessionStorage.removeItem("gw_admin_token"); setAuthed(false); setToken(""); }}>Abmelden</button>
          </div>
        </div>

        {error && <div className="alert alert--err" style={{ marginTop: "1rem" }}>{error}</div>}

        {stats && (
          <div className="admin-stats">
            <div className="stat-card">
              <span className="stat-card__icon"><Icon name="users" size={20} /></span>
              <div>
                <div className="stat-card__value">{fmtCount(stats.total)}</div>
                <div className="stat-card__label">Besucher gesamt</div>
              </div>
            </div>
            <div className="stat-card">
              <span className="stat-card__icon"><Icon name="calendar" size={20} /></span>
              <div>
                <div className="stat-card__value">{fmtCount(stats.today)}</div>
                <div className="stat-card__label">Besucher heute</div>
              </div>
            </div>
            <div className="stat-card">
              <span className="stat-card__icon"><Icon name="check" size={20} /></span>
              <div>
                <div className="stat-card__value">{fmtCount(bookings.length)}</div>
                <div className="stat-card__label">Anfragen{filter ? ` (${STATUS_LABELS[filter]})` : ""}</div>
              </div>
            </div>
          </div>
        )}

        <div style={{ overflowX: "auto", marginTop: "1.5rem" }}>
          <table className="table">
            <thead>
              <tr>
                <th>Referenz / Datum</th>
                <th>Kunde</th>
                <th>Zeitraum</th>
                <th>Positionen</th>
                <th className="num">Netto</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.length === 0 && <tr><td colSpan={6} className="muted center" style={{ padding: "2rem" }}>Keine Anfragen.</td></tr>}
              {bookings.map((b) => (
                <tr key={b.ref}>
                  <td>
                    <strong>{b.ref}</strong>
                    <div style={{ fontSize: "0.8rem", color: "var(--muted)" }}>{formatDate(b.created_at)}</div>
                  </td>
                  <td>
                    {b.company && <div style={{ fontWeight: 600 }}>{b.company}</div>}
                    {b.name}
                    <div style={{ fontSize: "0.8rem" }}>
                      <a href={`mailto:${b.email}`}>{b.email}</a> · <a href={`tel:${b.phone}`}>{b.phone}</a>
                    </div>
                    <div style={{ fontSize: "0.78rem", color: "var(--muted)" }}>
                      {b.delivery ? `Lieferung: ${b.street}, ${b.zip} ${b.city}` : "Selbstabholung"}
                    </div>
                  </td>
                  <td>
                    {formatDate(b.start_date)}<br />– {formatDate(b.end_date)}
                    <div style={{ fontSize: "0.8rem", color: "var(--muted)" }}>{b.days} Tage</div>
                  </td>
                  <td style={{ fontSize: "0.85rem" }}>
                    {b.items?.map((it) => (
                      <div key={it.id}>{it.qty}× {it.name}</div>
                    ))}
                    {b.message && <div className="muted" style={{ marginTop: "0.3rem", maxWidth: 220 }}>„{b.message}"</div>}
                  </td>
                  <td className="num"><strong>{eur(b.total_net)}</strong><div style={{ fontSize: "0.78rem", color: "var(--muted)" }}>Kaution {eur(b.deposit_total)}</div></td>
                  <td>
                    <span className={`badge ${STATUS_BADGE[b.status]}`}>{STATUS_LABELS[b.status]}</span>
                    <select className="select" value={b.status} onChange={(e) => changeStatus(b.ref, e.target.value)} style={{ marginTop: "0.4rem", fontSize: "0.85rem", padding: "0.35rem" }}>
                      {STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABELS[s]}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useState, useCallback, useRef } from "react";
import { Link, useRouter } from "../router.jsx";
import Icon from "../components/Icon.jsx";
import DateRange from "../components/DateRange.jsx";
import { PageHead, useMeta } from "../components/Meta.jsx";
import { api } from "../lib/api.js";
import { eur, unitLabel } from "../lib/format.js";
import { useRental } from "../context/RentalContext.jsx";

export default function Mietanfrage() {
  useMeta("Mietanfrage", "Stellen Sie Ihre Gerüst-Mietanfrage zusammen und senden Sie sie unverbindlich ab.");
  const { navigate } = useRouter();
  const { items, setQty, removeItem, clear, start, end, days, totals } = useRental();

  const [avail, setAvail] = useState(null); // {items, issues, allAvailable}
  const [checking, setChecking] = useState(false);
  const [form, setForm] = useState({
    company: "",
    name: "",
    email: "",
    phone: "",
    delivery: true,
    street: "",
    zip: "",
    city: "",
    message: "",
    consent: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const debounce = useRef(0);

  const checkAvailability = useCallback(() => {
    if (items.length === 0 || days <= 0) {
      setAvail(null);
      return;
    }
    setChecking(true);
    api
      .availability({ items: items.map((i) => ({ slug: i.slug, qty: i.qty })), start, end })
      .then(setAvail)
      .catch(() => setAvail(null))
      .finally(() => setChecking(false));
  }, [items, start, end, days]);

  // Verfügbarkeit (debounced) bei Änderung von Auswahl/Zeitraum prüfen
  useEffect(() => {
    clearTimeout(debounce.current);
    debounce.current = setTimeout(checkAvailability, 400);
    return () => clearTimeout(debounce.current);
  }, [checkAvailability]);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const availFor = (slug) => avail?.items?.find((a) => a.slug === slug);

  async function submit(e) {
    e.preventDefault();
    setError("");
    if (!form.consent) {
      setError("Bitte stimmen Sie der Verarbeitung Ihrer Daten zu.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await api.createBooking({
        ...form,
        start,
        end,
        items: items.map((i) => ({ slug: i.slug, qty: i.qty })),
      });
      sessionStorage.setItem(
        "gw_last_booking",
        JSON.stringify({ ref: res.ref, days: res.days, total_net: res.total_net, deposit_total: res.deposit_total, email: form.email })
      );
      clear();
      navigate("/bestaetigung");
    } catch (err) {
      if (err.status === 409 && err.payload?.issues) {
        setAvail((a) => ({ ...(a || {}), issues: err.payload.issues, allAvailable: false }));
        setError("Nicht alle Positionen sind im gewählten Zeitraum verfügbar. Bitte Menge oder Zeitraum anpassen.");
      } else {
        setError(err.message || "Anfrage konnte nicht gesendet werden.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  if (items.length === 0) {
    return (
      <>
        <PageHead title="Mietanfrage" breadcrumb={<><Link to="/">Start</Link> · Mietanfrage</>} />
        <section className="section">
          <div className="container center" style={{ maxWidth: 540 }}>
            <div className="feature-icon" style={{ margin: "0 auto 1rem" }}>
              <Icon name="cart" size={26} />
            </div>
            <h2>Ihre Anfrage ist noch leer</h2>
            <p className="muted">Stöbern Sie im Katalog und legen Sie die benötigten Gerüste in die Anfrage.</p>
            <Link to="/katalog" className="btn btn--orange">Zum Gerüst-Katalog</Link>
          </div>
        </section>
      </>
    );
  }

  const blocked = avail && avail.allAvailable === false;

  return (
    <>
      <PageHead
        title="Mietanfrage zusammenstellen"
        lead="Prüfen Sie Auswahl und Zeitraum, ergänzen Sie Ihre Kontaktdaten und senden Sie unverbindlich ab."
        breadcrumb={<><Link to="/">Start</Link> · Mietanfrage</>}
      />
      <section className="section">
        <div className="container checkout-grid">
          {/* LINKS: Positionen + Formular */}
          <div>
            <h3>Ihre Gerüste</h3>
            <div className="card" style={{ padding: "0.4rem 1rem 1rem", marginBottom: "1.5rem" }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Position</th>
                    <th className="num">Menge</th>
                    <th className="num">Verfügbar</th>
                    <th className="num">ca. netto</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((i) => {
                    const a = availFor(i.slug);
                    return (
                      <tr key={i.slug}>
                        <td>
                          <Link to={`/katalog/${i.slug}`} style={{ color: "var(--ink)", fontWeight: 600 }}>{i.name}</Link>
                          <div style={{ fontSize: "0.8rem", color: "var(--muted)" }}>{eur(i.price_week)}/Woche je {unitLabel(i.unit)}</div>
                        </td>
                        <td className="num">
                          <input
                            className="input qty-input"
                            type="number"
                            min="1"
                            value={i.qty}
                            onChange={(e) => setQty(i.slug, parseInt(e.target.value) || 1)}
                          />
                        </td>
                        <td className="num">
                          {a ? (
                            a.enough ? (
                              <span className="badge badge--ok"><Icon name="check" size={13} /> {a.available}</span>
                            ) : (
                              <span className="badge badge--warn">nur {a.available}</span>
                            )
                          ) : (
                            <span className="muted">—</span>
                          )}
                        </td>
                        <td className="num">{a ? eur(a.line_net) : eur(0)}</td>
                        <td className="num">
                          <button className="btn btn--ghost btn--sm" onClick={() => removeItem(i.slug)} aria-label="Entfernen">
                            <Icon name="trash" size={16} />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: "0.6rem" }}>
                <Link to="/katalog" className="btn btn--ghost btn--sm"><Icon name="arrow" size={15} style={{ transform: "rotate(180deg)" }} /> Weitere Gerüste</Link>
                <button className="btn btn--ghost btn--sm" onClick={clear}>Anfrage leeren</button>
              </div>
            </div>

            <h3>Mietzeitraum</h3>
            <div className="card" style={{ padding: "1.2rem", marginBottom: "1.5rem" }}>
              <DateRange />
            </div>

            {blocked && (
              <div className="alert alert--warn">
                Im gewählten Zeitraum sind nicht alle Mengen verfügbar. Wir prüfen kurzfristige Alternativen gerne persönlich —
                Sie können die Anfrage trotzdem mit angepasster Menge senden.
              </div>
            )}

            <h3>Ihre Kontaktdaten</h3>
            <form className="card" style={{ padding: "1.5rem" }} onSubmit={submit}>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="company">Firma</label>
                  <input id="company" className="input" value={form.company} onChange={(e) => set("company", e.target.value)} autoComplete="organization" />
                </div>
                <div className="field">
                  <label htmlFor="name">Name <span className="req">*</span></label>
                  <input id="name" className="input" required value={form.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" />
                </div>
              </div>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="email">E-Mail <span className="req">*</span></label>
                  <input id="email" className="input" type="email" required value={form.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" />
                </div>
                <div className="field">
                  <label htmlFor="phone">Telefon <span className="req">*</span></label>
                  <input id="phone" className="input" required value={form.phone} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" />
                </div>
              </div>

              <div className="field">
                <label>Lieferung oder Selbstabholung? <span className="req">*</span></label>
                <div className="radio-row">
                  <label className={`radio-card ${form.delivery ? "active" : ""}`}>
                    <input type="radio" name="delivery" checked={form.delivery} onChange={() => set("delivery", true)} />
                    <span><strong>Lieferung & Aufbau</strong><br /><span className="muted" style={{ fontSize: "0.85rem" }}>Wir liefern und bauen auf</span></span>
                  </label>
                  <label className={`radio-card ${!form.delivery ? "active" : ""}`}>
                    <input type="radio" name="delivery" checked={!form.delivery} onChange={() => set("delivery", false)} />
                    <span><strong>Selbstabholung</strong><br /><span className="muted" style={{ fontSize: "0.85rem" }}>Abholung am Lager</span></span>
                  </label>
                </div>
              </div>

              {form.delivery && (
                <>
                  <div className="field">
                    <label htmlFor="street">Straße & Hausnr. (Baustelle) <span className="req">*</span></label>
                    <input id="street" className="input" required={form.delivery} value={form.street} onChange={(e) => set("street", e.target.value)} autoComplete="street-address" />
                  </div>
                  <div className="field-row">
                    <div className="field">
                      <label htmlFor="zip">PLZ <span className="req">*</span></label>
                      <input id="zip" className="input" required={form.delivery} value={form.zip} onChange={(e) => set("zip", e.target.value)} autoComplete="postal-code" />
                    </div>
                    <div className="field">
                      <label htmlFor="city">Ort <span className="req">*</span></label>
                      <input id="city" className="input" required={form.delivery} value={form.city} onChange={(e) => set("city", e.target.value)} />
                    </div>
                  </div>
                </>
              )}

              <div className="field">
                <label htmlFor="message">Nachricht / Details zum Vorhaben</label>
                <textarea id="message" className="textarea" value={form.message} onChange={(e) => set("message", e.target.value)} placeholder="z. B. Gebäudehöhe, Fassadenlänge, gewünschter Liefertermin, Besonderheiten …" />
              </div>

              <label style={{ display: "flex", gap: "0.6rem", alignItems: "flex-start", fontSize: "0.9rem" }}>
                <input type="checkbox" checked={form.consent} onChange={(e) => set("consent", e.target.checked)} style={{ marginTop: "0.25rem" }} />
                <span>
                  Ich habe die <Link to="/datenschutz">Datenschutzerklärung</Link> gelesen und bin mit der Verarbeitung meiner
                  Angaben zur Bearbeitung der Anfrage einverstanden. <span className="req">*</span>
                </span>
              </label>

              {error && <div className="alert alert--err" style={{ marginTop: "1rem" }}>{error}</div>}

              <button className="btn btn--orange btn--block" type="submit" disabled={submitting} style={{ marginTop: "1.2rem" }}>
                {submitting ? "Wird gesendet …" : <>Anfrage unverbindlich senden <Icon name="arrow" size={18} /></>}
              </button>
            </form>
          </div>

          {/* RECHTS: Zusammenfassung */}
          <aside className="card" style={{ padding: "1.6rem", position: "sticky", top: "90px" }}>
            <h3>Zusammenfassung</h3>
            <table className="table" style={{ fontSize: "0.9rem" }}>
              <tbody>
                <tr><td>Positionen</td><td className="num">{items.length}</td></tr>
                <tr><td>Mietdauer</td><td className="num">{days} Tage</td></tr>
                <tr>
                  <td>Mietkosten (netto)</td>
                  <td className="num"><strong>{eur((avail?.total_net) ?? totals.net)}</strong></td>
                </tr>
                <tr><td>zzgl. MwSt. 19 %</td><td className="num">{eur(((avail?.total_net) ?? totals.net) * 0.19)}</td></tr>
                <tr><td>Kaution (Rückzahlung)</td><td className="num">{eur((avail?.deposit_total) ?? totals.deposit)}</td></tr>
              </tbody>
            </table>
            <p className="field-hint">
              {checking ? "Verfügbarkeit wird geprüft …" : "Geschätzte Mietkosten ohne Lieferung & Auf-/Abbau. Maßgeblich ist unser schriftliches Angebot."}
            </p>
            <div className="badge badge--info" style={{ marginTop: "0.5rem" }}>
              <Icon name="clock" size={15} /> Antwort innerhalb von 24 Stunden
            </div>
            <hr style={{ border: "none", borderTop: "1px solid var(--line)", margin: "1rem 0" }} />
            <ul className="specs" style={{ margin: 0 }}>
              <li><span className="k"><Icon name="check" size={14} /> geprüft</span><span className="v">DIN EN 12811</span></li>
              <li><span className="k"><Icon name="check" size={14} /> Lieferung</span><span className="v">24–48 h</span></li>
              <li><span className="k"><Icon name="check" size={14} /> Beratung</span><span className="v">persönlich</span></li>
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}

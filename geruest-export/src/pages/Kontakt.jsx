import { useState } from "react";
import { Link } from "../router.jsx";
import Icon from "../components/Icon.jsx";
import { PageHead, useMeta } from "../components/Meta.jsx";
import { SITE } from "../config/site.js";
import { api } from "../lib/api.js";

export default function Kontakt() {
  useMeta("Kontakt", `Kontakt zu ${SITE.name} — Telefon, E-Mail und Anfrageformular. ${SITE.address.city}, Rhein-Main-Gebiet.`);
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "", consent: false });
  const [state, setState] = useState({ sending: false, ok: false, error: "" });
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  async function submit(e) {
    e.preventDefault();
    if (!form.consent) return setState({ sending: false, ok: false, error: "Bitte stimmen Sie der Datenverarbeitung zu." });
    setState({ sending: true, ok: false, error: "" });
    try {
      await api.contact(form);
      setState({ sending: false, ok: true, error: "" });
      setForm({ name: "", email: "", phone: "", subject: "", message: "", consent: false });
    } catch (err) {
      setState({ sending: false, ok: false, error: err.message });
    }
  }

  return (
    <>
      <PageHead
        title="Kontakt"
        lead="Rufen Sie uns an, schreiben Sie eine E-Mail oder nutzen Sie das Formular — wir melden uns schnell zurück."
        breadcrumb={<><Link to="/">Start</Link> · Kontakt</>}
      />
      <section className="section">
        <div className="container split" style={{ alignItems: "start" }}>
          <div>
            <h2>So erreichen Sie uns</h2>
            <div className="stack" style={{ gap: "1rem", marginTop: "1rem" }}>
              <ContactRow icon="phone" label="Telefon" value={SITE.contact.phone} href={`tel:${SITE.contact.phoneHref}`} />
              <ContactRow icon="mail" label="E-Mail" value={SITE.contact.email} href={`mailto:${SITE.contact.email}`} />
              <ContactRow icon="pin" label="Adresse" value={`${SITE.address.street}, ${SITE.address.zip} ${SITE.address.city}`} href={`https://maps.google.com/?q=${encodeURIComponent(SITE.address.mapsQuery)}`} />
              <ContactRow icon="clock" label="Öffnungszeiten" value={SITE.contact.hours} />
            </div>
            <div className="card" style={{ padding: "1.2rem", marginTop: "1.5rem", background: "var(--bg-soft)" }}>
              <strong style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                <Icon name="truck" size={18} /> Einsatzgebiet
              </strong>
              <p className="muted" style={{ marginTop: "0.5rem", marginBottom: 0 }}>
                {SITE.serviceArea.join(" · ")} und Umgebung.
              </p>
            </div>
            <div style={{ borderRadius: "var(--radius)", overflow: "hidden", marginTop: "1.5rem", border: "1px solid var(--line)" }}>
              <iframe
                title="Standort auf der Karte"
                width="100%"
                height="260"
                style={{ border: 0, display: "block" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(SITE.address.mapsQuery)}&z=13&output=embed`}
              />
            </div>
          </div>

          <form className="card" style={{ padding: "1.6rem" }} onSubmit={submit}>
            <h3>Nachricht senden</h3>
            {state.ok && <div className="alert alert--ok">Vielen Dank! Ihre Nachricht ist eingegangen — wir melden uns zeitnah.</div>}
            {state.error && <div className="alert alert--err">{state.error}</div>}
            <div className="field-row">
              <div className="field">
                <label htmlFor="k-name">Name <span className="req">*</span></label>
                <input id="k-name" className="input" required value={form.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" />
              </div>
              <div className="field">
                <label htmlFor="k-phone">Telefon</label>
                <input id="k-phone" className="input" value={form.phone} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" />
              </div>
            </div>
            <div className="field">
              <label htmlFor="k-email">E-Mail <span className="req">*</span></label>
              <input id="k-email" className="input" type="email" required value={form.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" />
            </div>
            <div className="field">
              <label htmlFor="k-subject">Betreff</label>
              <input id="k-subject" className="input" value={form.subject} onChange={(e) => set("subject", e.target.value)} placeholder="z. B. Anfrage Fassadengerüst" />
            </div>
            <div className="field">
              <label htmlFor="k-message">Nachricht <span className="req">*</span></label>
              <textarea id="k-message" className="textarea" required value={form.message} onChange={(e) => set("message", e.target.value)} />
            </div>
            <label style={{ display: "flex", gap: "0.6rem", alignItems: "flex-start", fontSize: "0.9rem" }}>
              <input type="checkbox" checked={form.consent} onChange={(e) => set("consent", e.target.checked)} style={{ marginTop: "0.25rem" }} />
              <span>Ich bin mit der Verarbeitung meiner Angaben gemäß <Link to="/datenschutz">Datenschutzerklärung</Link> einverstanden. <span className="req">*</span></span>
            </label>
            <button className="btn btn--orange btn--block" type="submit" disabled={state.sending} style={{ marginTop: "1.2rem" }}>
              {state.sending ? "Wird gesendet …" : "Nachricht senden"}
            </button>
          </form>
        </div>
      </section>
    </>
  );
}

function ContactRow({ icon, label, value, href }) {
  const inner = (
    <>
      <span className="feature-icon" style={{ width: 44, height: 44, marginBottom: 0, flex: "none" }}>
        <Icon name={icon} size={20} />
      </span>
      <span>
        <span style={{ display: "block", fontSize: "0.82rem", color: "var(--muted)" }}>{label}</span>
        <strong style={{ color: "var(--ink)" }}>{value}</strong>
      </span>
    </>
  );
  const style = { display: "flex", gap: "0.9rem", alignItems: "center" };
  return href ? <a href={href} style={{ ...style, textDecoration: "none", color: "inherit" }}>{inner}</a> : <div style={style}>{inner}</div>;
}

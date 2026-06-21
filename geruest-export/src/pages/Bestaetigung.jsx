import { useEffect, useState } from "react";
import { Link } from "../router.jsx";
import Icon from "../components/Icon.jsx";
import { useMeta } from "../components/Meta.jsx";
import { eur } from "../lib/format.js";

export default function Bestaetigung() {
  useMeta("Anfrage gesendet", "Ihre Mietanfrage ist bei uns eingegangen.");
  const [data, setData] = useState(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("gw_last_booking");
      if (raw) setData(JSON.parse(raw));
    } catch {
      /* ignore */
    }
  }, []);

  return (
    <section className="section">
      <div className="container center" style={{ maxWidth: 600 }}>
        <div className="feature-icon" style={{ margin: "0 auto 1.2rem", width: 64, height: 64, background: "var(--ok-bg)", color: "var(--ok)" }}>
          <Icon name="check" size={34} />
        </div>
        <h1>Vielen Dank — Anfrage eingegangen!</h1>
        {data ? (
          <>
            <p className="lead">
              Ihre Mietanfrage <strong style={{ color: "var(--orange-600)" }}>{data.ref}</strong> ist bei uns eingegangen.
              Wir prüfen Verfügbarkeit und Aufmaß und melden uns innerhalb von 24 Stunden{data.email ? <> per E-Mail an <strong>{data.email}</strong></> : ""}.
            </p>
            <div className="card" style={{ padding: "1.3rem", textAlign: "left", marginBlock: "1.5rem" }}>
              <table className="table" style={{ fontSize: "0.95rem" }}>
                <tbody>
                  <tr><td>Referenznummer</td><td className="num"><strong>{data.ref}</strong></td></tr>
                  <tr><td>Mietdauer</td><td className="num">{data.days} Tage</td></tr>
                  <tr><td>Geschätzte Mietkosten (netto)</td><td className="num">{eur(data.total_net)}</td></tr>
                  <tr><td>Kaution (Rückzahlung)</td><td className="num">{eur(data.deposit_total)}</td></tr>
                </tbody>
              </table>
              <p className="field-hint" style={{ marginTop: "0.5rem" }}>
                Unverbindliche Schätzung zzgl. Lieferung, Auf-/Abbau und MwSt. Maßgeblich ist unser schriftliches Angebot.
              </p>
            </div>
          </>
        ) : (
          <p className="lead">Ihre Mietanfrage ist bei uns eingegangen. Wir melden uns innerhalb von 24 Stunden mit einem Angebot.</p>
        )}
        <div style={{ display: "flex", gap: "0.8rem", justifyContent: "center", flexWrap: "wrap" }}>
          <Link to="/" className="btn btn--navy">Zur Startseite</Link>
          <Link to="/katalog" className="btn btn--ghost">Weiter im Katalog</Link>
        </div>
      </div>
    </section>
  );
}

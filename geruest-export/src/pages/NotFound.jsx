import { Link } from "../router.jsx";
import { useMeta } from "../components/Meta.jsx";

export default function NotFound() {
  useMeta("Seite nicht gefunden");
  return (
    <section className="section">
      <div className="container center" style={{ maxWidth: 540 }}>
        <p className="eyebrow" style={{ justifyContent: "center" }}>Fehler 404</p>
        <h1>Diese Seite gibt es nicht (mehr)</h1>
        <p className="muted">Vielleicht wurde sie verschoben. Hier geht's zurück zum sicheren Stand.</p>
        <div style={{ display: "flex", gap: "0.8rem", justifyContent: "center", flexWrap: "wrap" }}>
          <Link to="/" className="btn btn--orange">Zur Startseite</Link>
          <Link to="/katalog" className="btn btn--ghost">Zum Katalog</Link>
        </div>
      </div>
    </section>
  );
}

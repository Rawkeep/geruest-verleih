import { useEffect, useMemo, useState } from "react";
import { Link } from "../router.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { PageHead, useMeta } from "../components/Meta.jsx";
import { api } from "../lib/api.js";

const CATS = [
  { key: "all", label: "Alle" },
  { key: "fassadengeruest", label: "Fassadengerüste" },
  { key: "fahrgeruest", label: "Fahr- & Rollgerüste" },
  { key: "treppenturm", label: "Treppentürme" },
  { key: "schutzgeruest", label: "Schutzgerüste" },
  { key: "zubehoer", label: "Zubehör" },
];

export default function Katalog() {
  useMeta("Gerüst-Katalog", "Fassadengerüste, Fahrgerüste, Treppentürme und Schutzgerüste online mieten — Tages- und Wochenpreise auf einen Blick.");
  const [products, setProducts] = useState(null);
  const [error, setError] = useState("");
  const [cat, setCat] = useState("all");

  useEffect(() => {
    api
      .products()
      .then((d) => setProducts(d.products))
      .catch((e) => setError(e.message));
  }, []);

  const filtered = useMemo(
    () => (products || []).filter((p) => cat === "all" || p.category === cat),
    [products, cat]
  );

  return (
    <>
      <PageHead
        title="Gerüst-Katalog"
        lead="Wählen Sie Ihre Gerüste, legen Sie sie in die Anfrage und nennen Sie uns Ihren Zeitraum. Wir prüfen Verfügbarkeit und Aufmaß und senden ein verbindliches Angebot."
        breadcrumb={<><Link to="/">Start</Link> · Katalog</>}
      />
      <section className="section">
        <div className="container">
          <div className="filter-bar">
            {CATS.map((c) => (
              <button key={c.key} className={`chip ${cat === c.key ? "active" : ""}`} onClick={() => setCat(c.key)}>
                {c.label}
              </button>
            ))}
          </div>

          {error && <div className="alert alert--err">Katalog konnte nicht geladen werden: {error}</div>}
          {!products && !error && (
            <div className="center" style={{ padding: "3rem" }}>
              <div className="spinner" style={{ margin: "0 auto" }} />
            </div>
          )}
          {products && filtered.length === 0 && <p className="muted">Keine Produkte in dieser Kategorie.</p>}

          <div className="grid grid-3">
            {filtered.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

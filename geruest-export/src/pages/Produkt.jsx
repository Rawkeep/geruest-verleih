import { useEffect, useState } from "react";
import { Link, useRouter } from "../router.jsx";
import Icon from "../components/Icon.jsx";
import { ProductGlyph } from "../components/ProductCard.jsx";
import DateRange from "../components/DateRange.jsx";
import { PageHead, useMeta } from "../components/Meta.jsx";
import { api } from "../lib/api.js";
import { eur, unitLabel, perUnit } from "../lib/format.js";
import { linePrice } from "../lib/pricing.js";
import { useRental } from "../context/RentalContext.jsx";

export default function Produkt({ slug }) {
  const { navigate } = useRouter();
  const { addItem, days } = useRental();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setProduct(null);
    setError("");
    api
      .product(slug)
      .then((d) => setProduct(d.product))
      .catch((e) => setError(e.message));
  }, [slug]);

  useMeta(product?.name || "Gerüst", product?.summary);

  if (error)
    return (
      <div className="container section">
        <div className="alert alert--err">Produkt nicht gefunden.</div>
        <Link to="/katalog" className="btn btn--ghost">← Zurück zum Katalog</Link>
      </div>
    );

  if (!product)
    return (
      <div className="center" style={{ padding: "5rem" }}>
        <div className="spinner" style={{ margin: "0 auto" }} />
      </div>
    );

  const est = days > 0 ? linePrice({ qty, priceDay: product.price_day, priceWeek: product.price_week, days }) : 0;

  const handleAdd = () => {
    addItem(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  return (
    <>
      <PageHead title={product.name} breadcrumb={<><Link to="/">Start</Link> · <Link to="/katalog">Katalog</Link> · {product.name}</>} />
      <section className="section">
        <div className="container split" style={{ alignItems: "start" }}>
          <div>
            <div style={{ borderRadius: "var(--radius)", overflow: "hidden", border: "1px solid var(--line)" }}>
              <ProductGlyph category={product.category} />
            </div>
            <p className="lead" style={{ marginTop: "1.5rem" }}>{product.summary}</p>
            <p>{product.description}</p>

            {product.specs?.length > 0 && (
              <>
                <h3 style={{ marginTop: "1.5rem" }}>Technische Daten</h3>
                <ul className="specs">
                  {product.specs.map((s, i) => (
                    <li key={i}>
                      <span className="k">{s.label}</span>
                      <span className="v">{s.value}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          {/* Buchungs-Box */}
          <aside className="card" style={{ padding: "1.6rem", position: "sticky", top: "90px" }}>
            <div className="price-chip" style={{ marginTop: 0 }}>
              <span className="amount">{eur(product.price_week)}</span>
              <span className="per">/ Woche {perUnit(product.unit)}</span>
            </div>
            <p className="muted" style={{ fontSize: "0.9rem" }}>
              Tagespreis {eur(product.price_day)} {perUnit(product.unit)} · Kaution {eur(product.deposit)} {perUnit(product.unit)}
            </p>

            <hr style={{ border: "none", borderTop: "1px solid var(--line)", margin: "1rem 0" }} />

            <DateRange compact />

            <div className="field" style={{ marginTop: "1rem" }}>
              <label htmlFor="qty">Menge ({unitLabel(product.unit) === "m²" ? "Quadratmeter" : "Stück"})</label>
              <input
                id="qty"
                className="input qty-input"
                type="number"
                min="1"
                step="1"
                value={qty}
                onChange={(e) => setQty(Math.max(1, parseInt(e.target.value) || 1))}
                style={{ width: "100%" }}
              />
            </div>

            {est > 0 && (
              <div className="alert" style={{ background: "var(--bg-soft)", color: "var(--ink)" }}>
                Geschätzt: <strong>{eur(est)}</strong> netto für {qty} {unitLabel(product.unit)} × {days} Tage
                <div style={{ fontSize: "0.8rem", color: "var(--muted)" }}>zzgl. Lieferung, Auf-/Abbau & MwSt.</div>
              </div>
            )}

            <button className="btn btn--orange btn--block" onClick={handleAdd} style={{ marginTop: "0.5rem" }}>
              <Icon name="cart" size={18} /> {added ? "Hinzugefügt ✓" : "Zur Anfrage hinzufügen"}
            </button>
            <button className="btn btn--ghost btn--block" style={{ marginTop: "0.6rem" }} onClick={() => { addItem(product, qty); navigate("/mietanfrage"); }}>
              Sofort anfragen
            </button>
            <p className="field-hint center" style={{ marginTop: "0.8rem" }}>
              Unverbindlich · Angebot innerhalb von 24 h
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}

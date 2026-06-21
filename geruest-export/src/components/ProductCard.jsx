import { Link } from "../router.jsx";
import Icon from "./Icon.jsx";
import { eur, perUnit } from "../lib/format.js";
import { useRental } from "../context/RentalContext.jsx";

const CAT_LABELS = {
  fassadengeruest: "Fassadengerüst",
  fahrgeruest: "Fahrgerüst",
  treppenturm: "Treppenturm",
  schutzgeruest: "Schutzgerüst",
  zubehoer: "Zubehör",
};

export default function ProductCard({ product }) {
  const { addItem } = useRental();
  return (
    <article className="card">
      <Link to={`/katalog/${product.slug}`} className="card-thumb" aria-label={product.name}>
        <ProductGlyph category={product.category} />
        <span className="badge badge--cat" style={{ position: "absolute", top: 12, left: 12 }}>
          {CAT_LABELS[product.category] || product.category}
        </span>
      </Link>
      <div className="card-body">
        <h3>
          <Link to={`/katalog/${product.slug}`} style={{ color: "inherit" }}>
            {product.name}
          </Link>
        </h3>
        <p className="card-summary">{product.summary}</p>
        <div className="price-chip">
          <span className="amount">{eur(product.price_week)}</span>
          <span className="per">/ Woche {perUnit(product.unit)}</span>
        </div>
        <div style={{ display: "flex", gap: "0.5rem", marginTop: "1rem" }}>
          <Link to={`/katalog/${product.slug}`} className="btn btn--ghost btn--sm" style={{ flex: 1 }}>
            Details
          </Link>
          <button
            className="btn btn--navy btn--sm"
            onClick={() => addItem(product, 1)}
            aria-label={`${product.name} zur Anfrage hinzufügen`}
          >
            <Icon name="cart" size={16} /> Hinzufügen
          </button>
        </div>
      </div>
    </article>
  );
}

// Schematische Gerüst-Illustration je Kategorie (kein Foto nötig).
export function ProductGlyph({ category }) {
  return (
    <svg viewBox="0 0 200 130" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="200" height="130" fill="#0f1b2d" />
      <g stroke="#2f4c70" strokeWidth="1.5" opacity="0.7">
        {[20, 60, 100, 140, 180].map((x) => (
          <line key={x} x1={x} y1="8" x2={x} y2="122" />
        ))}
        {[20, 45, 70, 95, 120].map((y) => (
          <line key={y} x1="10" y1={y} x2="190" y2={y} />
        ))}
      </g>
      <g stroke="#e8761a" strokeWidth="2.4" fill="none" strokeLinecap="round">
        {category === "fassadengeruest" && <path d="M20 45h160M20 95h160M20 8v114M180 8v114" />}
        {category === "fahrgeruest" && (
          <>
            <path d="M70 20v95M130 20v95M70 45h60M70 75h60" />
            <circle cx="70" cy="118" r="5" />
            <circle cx="130" cy="118" r="5" />
          </>
        )}
        {category === "treppenturm" && <path d="M60 110l20-20 20-20 20-20 20-20M60 110h80M60 90h60M60 70h40" />}
        {category === "schutzgeruest" && <path d="M20 95h160M180 95l-20-40M30 55h130M30 55v40" />}
        {category === "zubehoer" && <path d="M60 30h80v70H60zM60 65h80" />}
        {!["fassadengeruest", "fahrgeruest", "treppenturm", "schutzgeruest", "zubehoer"].includes(category) && (
          <path d="M40 30h120v70H40z" />
        )}
      </g>
    </svg>
  );
}

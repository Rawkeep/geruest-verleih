import { useEffect, useState } from "react";
import { Link } from "../router.jsx";
import Icon from "../components/Icon.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { useMeta } from "../components/Meta.jsx";
import { SITE } from "../config/site.js";
import { api } from "../lib/api.js";

const SERVICES = [
  { icon: "ruler", title: "Fassadengerüste", text: "Stahl & Alu nach DIN EN 12811 — für Maler-, Putz-, Dach- und Klinkerarbeiten." },
  { icon: "truck", title: "Fahr- & Rollgerüste", text: "Mobil und schnell versetzt — ideal für Innenausbau, Elektro und Trockenbau." },
  { icon: "users", title: "Treppentürme", text: "Sicherer Zu- und Abgang für Personal und Material, auch als Fluchtweg." },
  { icon: "shield", title: "Schutz- & Fanggerüste", text: "Dachfanggerüste und Schutzdächer — Arbeitsschutz nach DGUV-Vorgaben." },
];

const WHY = [
  { icon: "clock", title: "Lieferung in 24–48 h", text: "Kurze Wege im Rhein-Main-Gebiet — wir liefern, bauen auf und holen wieder ab." },
  { icon: "shield", title: "Geprüfte Sicherheit", text: "Alle Gerüste regelmäßig gewartet und nach Norm geprüft, inkl. Freigabeprotokoll." },
  { icon: "euro", title: "Faire Mietpreise", text: "Transparente Tages- und Wochenpreise. Wochenrabatt automatisch ab 7 Tagen." },
  { icon: "award", title: "Meisterbetrieb", text: "Erfahrene Gerüstbauer, persönliche Beratung und ein fester Ansprechpartner." },
];

export default function Home() {
  useMeta(null, SITE.description);
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    api
      .products()
      .then((d) => setFeatured(d.products.slice(0, 3)))
      .catch(() => {});
  }, []);

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container">
          <div>
            <p className="eyebrow" style={{ color: "var(--orange)" }}>Gerüstverleih · Region Rhein-Main</p>
            <h1>
              Stabil oben.
              <br />
              <span className="accent">Termintreu</span> unten.
            </h1>
            <p>
              Wir vermieten Fassaden-, Fahr- und Schutzgerüste an Handwerk, Baufirmen und private Bauherren —
              geliefert, geprüft und nach Norm aufgebaut. Sie arbeiten, wir stehen.
            </p>
            <div className="hero-cta">
              <Link to="/katalog" className="btn btn--orange">
                Gerüste ansehen <Icon name="arrow" size={18} />
              </Link>
              <Link to="/mietanfrage" className="btn btn--light">
                Direkt anfragen
              </Link>
            </div>
            <ul className="hero-points">
              <li><Icon name="check" size={18} /> DIN EN 12811 · Lastklassen 3–6</li>
              <li><Icon name="check" size={18} /> Lieferung, Auf- & Abbau</li>
              <li><Icon name="check" size={18} /> Online anfragen in 2 Minuten</li>
            </ul>
          </div>
          <div className="hero-card">
            <h3>Schnell-Anfrage</h3>
            <p style={{ color: "#b9c6d8" }}>
              Gerüstart wählen, Zeitraum angeben — Sie erhalten innerhalb von 24 Stunden ein verbindliches Angebot.
            </p>
            <div className="stack" style={{ marginTop: "1rem" }}>
              {[
                ["Fassadengerüst", "/katalog/fassadengeruest-stahl-070"],
                ["Fahrgerüst bis 8 m", "/katalog/fahrgeruest-alu-bis-8m"],
                ["Treppenturm", "/katalog/treppenturm-bautreppe"],
              ].map(([label, to]) => (
                <Link
                  key={to}
                  to={to}
                  className="btn btn--ghost"
                  style={{ justifyContent: "space-between", color: "#fff", borderColor: "rgba(255,255,255,.25)" }}
                >
                  {label} <Icon name="arrow" size={16} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="section--navy" style={{ paddingBlock: "2.4rem" }}>
        <div className="container">
          <div className="stats">
            {SITE.stats.map((s) => (
              <div className="stat" key={s.label}>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEISTUNGEN */}
      <section className="section">
        <div className="container">
          <div className="section-head center">
            <p className="eyebrow" style={{ justifyContent: "center" }}>Leistungen</p>
            <h2>Das richtige Gerüst für jede Baustelle</h2>
            <p className="lead">Vom Einfamilienhaus bis zur Gewerbefassade — montagefertig geliefert und geprüft.</p>
          </div>
          <div className="grid grid-4">
            {SERVICES.map((s) => (
              <div className="feature" key={s.title}>
                <div className="feature-icon">
                  <Icon name={s.icon} size={26} />
                </div>
                <h3>{s.title}</h3>
                <p style={{ marginBottom: 0 }}>{s.text}</p>
              </div>
            ))}
          </div>
          <div className="center mt-2">
            <Link to="/katalog" className="btn btn--navy">
              Zum kompletten Katalog <Icon name="arrow" size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      {featured.length > 0 && (
        <section className="section section--soft">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Beliebte Mietgeräte</p>
              <h2>Direkt online anfragen</h2>
            </div>
            <div className="grid grid-3">
              {featured.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* WHY US */}
      <section className="section">
        <div className="container">
          <div className="section-head center">
            <p className="eyebrow" style={{ justifyContent: "center" }}>Warum GerüstWerk</p>
            <h2>Verlässlich von der Anfrage bis zum Abbau</h2>
          </div>
          <div className="grid grid-4">
            {WHY.map((w) => (
              <div className="feature" key={w.title}>
                <div className="feature-icon">
                  <Icon name={w.icon} size={26} />
                </div>
                <h3>{w.title}</h3>
                <p style={{ marginBottom: 0 }}>{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE AREA */}
      <section className="section section--navy">
        <div className="container split">
          <div>
            <p className="eyebrow">Einsatzgebiet</p>
            <h2>Im ganzen Rhein-Main-Gebiet für Sie unterwegs</h2>
            <p className="lead">
              Von {SITE.address.city} aus beliefern wir Baustellen in der gesamten Region — schnell, zuverlässig und mit
              eigenem Fuhrpark.
            </p>
            <Link to="/kontakt" className="btn btn--orange" style={{ marginTop: "0.5rem" }}>
              Standort & Kontakt
            </Link>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
            {SITE.serviceArea.map((city) => (
              <span key={city} className="badge badge--info" style={{ fontSize: "0.95rem", padding: "0.45rem 0.9rem" }}>
                <Icon name="pin" size={15} /> {city}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container">
          <div className="cta-band">
            <div>
              <h2>Gerüst für Ihr Projekt anfragen</h2>
              <p>Unverbindlich und in 2 Minuten — Antwort mit Angebot innerhalb von 24 Stunden.</p>
            </div>
            <Link to="/mietanfrage" className="btn btn--navy">
              Jetzt anfragen <Icon name="arrow" size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

import { Link } from "../router.jsx";
import Icon from "../components/Icon.jsx";
import { PageHead, useMeta } from "../components/Meta.jsx";
import { SITE } from "../config/site.js";

const PROJECTS = [
  { tag: "Wohnbau", title: "Fassadensanierung Mehrfamilienhaus", city: "Frankfurt-Bornheim", text: "Komplette Einrüstung über vier Geschosse für Putz- und Malerarbeiten inkl. Dachfanggerüst." },
  { tag: "Gewerbe", title: "Bürogebäude — Klinkerfassade", city: "Offenbach", text: "Stahl-Fassadengerüst mit Verbreiterungskonsolen über die gesamte Bauzeit von 14 Wochen." },
  { tag: "Industrie", title: "Hallensanierung", city: "Hanau", text: "Raum- und Fahrgerüste für Instandsetzungsarbeiten an Dachbindern in 12 m Höhe." },
  { tag: "Öffentlich", title: "Kirchturm-Restaurierung", city: "Bad Homburg", text: "Maßgeschneiderte Einrüstung mit Wetterschutzdach für denkmalgerechte Sanierung." },
  { tag: "Privat", title: "Einfamilienhaus — Neueindeckung", city: "Darmstadt", text: "Fassaden- und Dachfanggerüst inkl. Lieferung und Aufbau innerhalb von 24 Stunden." },
  { tag: "Event", title: "Tribünen- & Treppentürme", city: "Wiesbaden", text: "Sichere Auf- und Abgänge sowie Plattformen für eine Open-Air-Veranstaltung." },
];

const TESTIMONIALS = [
  { quote: "Pünktlich geliefert, sauber aufgebaut, fairer Preis. Genau so muss das laufen.", who: "M. Wagner", role: "Malerbetrieb, Frankfurt" },
  { quote: "Kurzfristige Anfrage am Freitag — Montag stand das Gerüst. Top Reaktionszeit.", who: "Bauleitung", role: "Hochbau GmbH, Offenbach" },
  { quote: "Kompetente Beratung beim Aufmaß und alles nach Vorschrift. Sehr zu empfehlen.", who: "S. Keller", role: "Privater Bauherr, Darmstadt" },
];

export default function Referenzen() {
  useMeta("Referenzen", "Ausgewählte Gerüstbau-Projekte im Rhein-Main-Gebiet — von Wohnbau über Industrie bis Denkmalpflege.");
  return (
    <>
      <PageHead
        title="Referenzen"
        lead="Ein Auszug aus Projekten, die wir im Rhein-Main-Gebiet eingerüstet haben."
        breadcrumb={<><Link to="/">Start</Link> · Referenzen</>}
      />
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

      <section className="section">
        <div className="container">
          <div className="grid grid-3">
            {PROJECTS.map((p) => (
              <article className="card" key={p.title}>
                <div className="card-thumb">
                  <svg viewBox="0 0 200 130" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                    <rect width="200" height="130" fill="#16273f" />
                    <g stroke="#2f4c70" strokeWidth="1.5">
                      {[20, 60, 100, 140, 180].map((x) => <line key={x} x1={x} y1="6" x2={x} y2="124" />)}
                      {[26, 52, 78, 104].map((y) => <line key={y} x1="8" y1={y} x2="192" y2={y} />)}
                    </g>
                    <line x1="20" y1="52" x2="180" y2="52" stroke="#e8761a" strokeWidth="3" />
                  </svg>
                  <span className="badge badge--cat" style={{ position: "absolute", top: 12, left: 12 }}>{p.tag}</span>
                </div>
                <div className="card-body">
                  <h3 style={{ marginBottom: "0.2rem" }}>{p.title}</h3>
                  <p className="muted" style={{ display: "flex", gap: "0.35rem", alignItems: "center", fontSize: "0.85rem", marginBottom: "0.6rem" }}>
                    <Icon name="pin" size={14} /> {p.city}
                  </p>
                  <p style={{ marginBottom: 0 }}>{p.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="section-head center">
            <p className="eyebrow" style={{ justifyContent: "center" }}>Kundenstimmen</p>
            <h2>Was Auftraggeber sagen</h2>
          </div>
          <div className="grid grid-3">
            {TESTIMONIALS.map((t) => (
              <div className="feature" key={t.who}>
                <div style={{ color: "var(--orange)", display: "flex", gap: "0.15rem", marginBottom: "0.6rem" }}>
                  {[...Array(5)].map((_, i) => <Icon key={i} name="star" size={18} />)}
                </div>
                <p style={{ fontSize: "1.05rem", color: "var(--ink)" }}>„{t.quote}"</p>
                <p className="muted" style={{ marginBottom: 0 }}><strong>{t.who}</strong> · {t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

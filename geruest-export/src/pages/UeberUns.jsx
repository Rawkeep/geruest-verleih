import { Link } from "../router.jsx";
import Icon from "../components/Icon.jsx";
import { PageHead, useMeta } from "../components/Meta.jsx";
import { SITE } from "../config/site.js";

const VALUES = [
  { icon: "shield", title: "Sicherheit zuerst", text: "Jedes Gerüst wird gewartet, geprüft und mit Freigabeprotokoll übergeben. Arbeitsschutz ist bei uns kein Zusatz, sondern Standard." },
  { icon: "clock", title: "Termintreue", text: "Bauzeitpläne sind eng getaktet. Wir liefern und bauen auf, wenn wir es zusagen — darauf können Sie sich verlassen." },
  { icon: "users", title: "Persönlich", text: "Ein fester Ansprechpartner von der Anfrage bis zum Abbau. Kurze Wege, schnelle Entscheidungen, ehrliche Beratung." },
];

export default function UeberUns() {
  useMeta("Über uns", `${SITE.name} — Gerüstbau-Meisterbetrieb mit über 20 Jahren Erfahrung im Rhein-Main-Gebiet.`);
  return (
    <>
      <PageHead
        title="Über uns"
        lead={`${SITE.name} — Ihr Gerüstbau-Partner im Rhein-Main-Gebiet.`}
        breadcrumb={<><Link to="/">Start</Link> · Über uns</>}
      />
      <section className="section">
        <div className="container split" style={{ alignItems: "start" }}>
          <div className="prose">
            <p className="lead">
              Seit über 20 Jahren vermieten und montieren wir Gerüste für Handwerksbetriebe, Bauunternehmen und private
              Bauherren. Was als kleiner Familienbetrieb begann, ist heute ein eingespieltes Team aus erfahrenen Gerüstbauern
              mit eigenem Fuhrpark und großem Materiallager.
            </p>
            <p>
              Unser Anspruch ist einfach: Das richtige Gerüst, pünktlich geliefert, sicher aufgebaut und zu einem fairen Preis.
              Wir kennen die Region, die Wege sind kurz — und wenn es einmal schnell gehen muss, sind wir oft schon am nächsten
              Tag vor Ort.
            </p>
            <h2>Meisterbetrieb mit Verantwortung</h2>
            <p>
              Als eingetragener Gerüstbau-Meisterbetrieb arbeiten wir strikt nach DIN EN 12811 und den Vorgaben der
              Berufsgenossenschaft. Regelmäßige Schulungen, gewartetes Material und dokumentierte Freigaben sorgen dafür, dass
              auf Ihrer Baustelle sicher gearbeitet werden kann.
            </p>
          </div>
          <aside className="card" style={{ padding: "1.6rem" }}>
            <h3>Auf einen Blick</h3>
            <ul className="specs">
              <li><span className="k">Gegründet</span><span className="v">Familienbetrieb</span></li>
              <li><span className="k">Erfahrung</span><span className="v">20+ Jahre</span></li>
              <li><span className="k">Region</span><span className="v">Rhein-Main</span></li>
              <li><span className="k">Norm</span><span className="v">DIN EN 12811</span></li>
              <li><span className="k">Fuhrpark</span><span className="v">eigene Flotte</span></li>
            </ul>
            <Link to="/kontakt" className="btn btn--orange btn--block" style={{ marginTop: "1rem" }}>
              Kontakt aufnehmen
            </Link>
          </aside>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="section-head center">
            <p className="eyebrow" style={{ justifyContent: "center" }}>Werte</p>
            <h2>Worauf Sie sich verlassen können</h2>
          </div>
          <div className="grid grid-3">
            {VALUES.map((v) => (
              <div className="feature" key={v.title}>
                <div className="feature-icon"><Icon name={v.icon} size={26} /></div>
                <h3>{v.title}</h3>
                <p style={{ marginBottom: 0 }}>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

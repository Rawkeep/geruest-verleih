import { Link } from "../router.jsx";
import Icon from "../components/Icon.jsx";
import { PageHead, useMeta } from "../components/Meta.jsx";

const STEPS = [
  { title: "Gerüst auswählen & anfragen", text: "Stellen Sie im Katalog Ihre Wunschgerüste zusammen, nennen Sie Menge und Mietzeitraum und senden Sie die Anfrage unverbindlich ab." },
  { title: "Angebot innerhalb von 24 h", text: "Wir prüfen Verfügbarkeit und Aufmaß und melden uns mit einem verbindlichen Festpreis-Angebot inkl. Lieferung und Aufbau." },
  { title: "Lieferung & normgerechter Aufbau", text: "Zum vereinbarten Termin liefern wir an und montieren das Gerüst nach DIN EN 12811 — inklusive Freigabeprotokoll." },
  { title: "Sie arbeiten — wir stehen", text: "Während der Mietzeit steht Ihnen Ihr fester Ansprechpartner zur Verfügung. Standzeit lässt sich jederzeit verlängern." },
  { title: "Abbau & Abholung", text: "Nach Mietende bauen wir ab und holen das Material wieder ab. Die Kaution wird nach Prüfung zurückerstattet." },
];

export default function Ablauf() {
  useMeta("Ablauf", "In fünf einfachen Schritten vom Gerüst-Wunsch bis zum Abbau — so funktioniert die Miete bei GerüstWerk Rhein-Main.");
  return (
    <>
      <PageHead
        title="So funktioniert's"
        lead="Von der Anfrage bis zum Abbau — unkompliziert, transparent und termintreu."
        breadcrumb={<><Link to="/">Start</Link> · Ablauf</>}
      />
      <section className="section">
        <div className="container" style={{ maxWidth: 820 }}>
          <div className="steps">
            {STEPS.map((s) => (
              <div className="step" key={s.title}>
                <div className="num" />
                <div>
                  <h3 style={{ marginBottom: "0.25rem" }}>{s.title}</h3>
                  <p style={{ marginBottom: 0 }}>{s.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="center mt-2">
            <Link to="/katalog" className="btn btn--orange">Jetzt Gerüst auswählen <Icon name="arrow" size={18} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}

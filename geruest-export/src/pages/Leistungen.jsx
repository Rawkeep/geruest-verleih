import { Link } from "../router.jsx";
import Icon from "../components/Icon.jsx";
import { PageHead, useMeta } from "../components/Meta.jsx";

const BLOCKS = [
  {
    icon: "ruler",
    title: "Gerüstverleih",
    text: "Fassaden-, Fahr-, Schutz- und Modulgerüste in allen gängigen Lastklassen. Tageweise, wochenweise oder über die gesamte Bauzeit — mit fairem Wochenpreis ab 7 Tagen.",
    points: ["Stahl- & Aluminiumgerüste", "Lastklassen 3–6", "Bordbretter & Seitenschutz inkl."],
  },
  {
    icon: "truck",
    title: "Lieferung & Logistik",
    text: "Mit eigenem Fuhrpark liefern wir termingerecht ins gesamte Rhein-Main-Gebiet — in der Regel innerhalb von 24–48 Stunden ab Auftrag.",
    points: ["Eigener Fuhrpark", "Termingenaue Anlieferung", "Abholung nach Mietende"],
  },
  {
    icon: "users",
    title: "Auf- & Abbau",
    text: "Unsere geprüften Gerüstbauer montieren normgerecht nach DIN EN 12811 und übergeben das Gerüst mit Freigabeprotokoll und Kennzeichnung.",
    points: ["Montage durch Fachpersonal", "Freigabe- & Prüfprotokoll", "Gerüstkennzeichnung"],
  },
  {
    icon: "shield",
    title: "Sicherheit & Schutz",
    text: "Dachfanggerüste, Schutzdächer und Einhausungen für sicheres Arbeiten in Absturzhöhe und den Schutz von Passanten — nach DGUV-Vorgaben.",
    points: ["Dachfang & Fangnetze", "Fußgängertunnel / Schutzdach", "Wetterschutz & Einhausung"],
  },
  {
    icon: "award",
    title: "Beratung & Aufmaß",
    text: "Wir beraten zur passenden Gerüstvariante, nehmen bei Bedarf vor Ort Aufmaß und kümmern uns auf Wunsch um Genehmigungen für Aufstellflächen.",
    points: ["Kostenlose Erstberatung", "Aufmaß vor Ort", "Sondernutzungsanträge"],
  },
  {
    icon: "clock",
    title: "Standzeitverlängerung",
    text: "Dauert das Projekt länger? Verlängern Sie die Mietzeit unkompliziert — wir halten Ihr Gerüst so lange Sie es brauchen.",
    points: ["Flexible Verlängerung", "Transparente Folgekosten", "Ein fester Ansprechpartner"],
  },
];

export default function Leistungen() {
  useMeta("Leistungen", "Gerüstverleih, Lieferung, Auf- und Abbau, Sicherheit und Beratung — alles aus einer Hand im Rhein-Main-Gebiet.");
  return (
    <>
      <PageHead
        title="Leistungen"
        lead="Vom passenden Gerüst über Lieferung und normgerechten Aufbau bis zur Sicherheit auf der Baustelle — alles aus einer Hand."
        breadcrumb={<><Link to="/">Start</Link> · Leistungen</>}
      />
      <section className="section">
        <div className="container">
          <div className="grid grid-3">
            {BLOCKS.map((b) => (
              <div className="feature" key={b.title}>
                <div className="feature-icon"><Icon name={b.icon} size={26} /></div>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
                <ul className="specs" style={{ marginBottom: 0 }}>
                  {b.points.map((p) => (
                    <li key={p} style={{ borderBottom: "none", paddingBottom: 0 }}>
                      <span className="k" style={{ display: "flex", gap: "0.4rem", alignItems: "center" }}>
                        <Icon name="check" size={14} /> {p}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="cta-band mt-2">
            <div>
              <h2>Nicht sicher, welches Gerüst Sie brauchen?</h2>
              <p>Wir beraten Sie kostenlos und unverbindlich — telefonisch oder direkt auf der Baustelle.</p>
            </div>
            <Link to="/kontakt" className="btn btn--navy">Beratung anfragen</Link>
          </div>
        </div>
      </section>
    </>
  );
}

import { Link } from "../router.jsx";
import { PageHead, useMeta } from "../components/Meta.jsx";
import { SITE } from "../config/site.js";

export default function Impressum() {
  useMeta("Impressum", "Impressum und Anbieterkennzeichnung gemäß § 5 DDG.");
  const a = SITE.address;
  return (
    <>
      <PageHead title="Impressum" breadcrumb={<><Link to="/">Start</Link> · Impressum</>} />
      <section className="section">
        <div className="container prose">
          <p className="muted">
            Hinweis: Vorlage. Vor dem Livegang alle Platzhalter durch die echten Angaben ersetzen und anwaltlich/steuerlich
            prüfen lassen.
          </p>

          <h2>Angaben gemäß § 5 DDG</h2>
          <p>
            {SITE.legal.company}
            <br />
            {a.street}
            <br />
            {a.zip} {a.city}
            <br />
            {a.country}
          </p>

          <h3>Vertreten durch</h3>
          <p>{SITE.legal.represented}</p>

          <h3>Kontakt</h3>
          <p>
            Telefon: {SITE.contact.phone}
            <br />
            E-Mail: {SITE.contact.email}
          </p>

          <h3>Registereintrag</h3>
          <p>
            Eintragung im Handelsregister.
            <br />
            {SITE.legal.register}
          </p>

          <h3>Umsatzsteuer-ID</h3>
          <p>
            Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz:
            <br />
            {SITE.legal.vatId}
          </p>

          <h3>Aufsichtsbehörde / Kammer</h3>
          <p>
            Zuständige Handwerkskammer: {SITE.legal.chamber}
            <br />
            Berufsbezeichnung: {SITE.legal.profession}
          </p>

          <h3>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h3>
          <p>{SITE.legal.contentResponsible}</p>

          <h3>EU-Streitschlichtung</h3>
          <p>
            Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:{" "}
            <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noreferrer">https://ec.europa.eu/consumers/odr/</a>. Unsere
            E-Mail-Adresse finden Sie oben im Impressum.
          </p>

          <h3>Verbraucherstreitbeilegung / Universalschlichtungsstelle</h3>
          <p>
            Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle
            teilzunehmen.
          </p>

          <h3>Haftung für Inhalte</h3>
          <p>
            Als Diensteanbieter sind wir gemäß § 7 Abs. 1 DDG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen
            verantwortlich. Nach §§ 8 bis 10 DDG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder
            gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit
            hinweisen.
          </p>

          <h3>Haftung für Links</h3>
          <p>
            Unser Angebot enthält ggf. Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb
            können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der
            jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
          </p>

          <h3>Urheberrecht</h3>
          <p>
            Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht.
            Beiträge Dritter sind als solche gekennzeichnet.
          </p>
          <p className="muted">© {new Date().getFullYear()} {SITE.legal.company}</p>
        </div>
      </section>
    </>
  );
}

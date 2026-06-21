import { Link } from "../router.jsx";
import { PageHead, useMeta } from "../components/Meta.jsx";
import { SITE } from "../config/site.js";

export default function Datenschutz() {
  useMeta("Datenschutz", "Datenschutzerklärung nach DSGVO — Verantwortlicher, Hosting, Anfrageformular, Schriften, Ihre Rechte.");
  return (
    <>
      <PageHead title="Datenschutzerklärung" breadcrumb={<><Link to="/">Start</Link> · Datenschutz</>} />
      <section className="section">
        <div className="container prose">
          <p className="muted">
            Hinweis: Vorlage nach DSGVO. Platzhalter ersetzen und vor dem Livegang durch Datenschutzbeauftragte/Anwalt prüfen
            lassen.
          </p>

          <h2>1. Verantwortlicher</h2>
          <p>
            Verantwortlich für die Datenverarbeitung auf dieser Website ist:
            <br />
            {SITE.legal.company}, {SITE.address.street}, {SITE.address.zip} {SITE.address.city}
            <br />
            Telefon: {SITE.contact.phone} · E-Mail: {SITE.contact.email}
          </p>

          <h2>2. Allgemeines zur Datenverarbeitung</h2>
          <p>
            Wir verarbeiten personenbezogene Daten unserer Nutzer grundsätzlich nur, soweit dies zur Bereitstellung einer
            funktionsfähigen Website sowie unserer Leistungen erforderlich ist. Rechtsgrundlagen sind insbesondere Art. 6 Abs. 1
            lit. a, b und f DSGVO.
          </p>

          <h2>3. Hosting</h2>
          <p>
            Diese Website wird bei Fly.io (Anbieter der Serverinfrastruktur) betrieben und über Cloudflare (Content-Delivery-
            Network, DNS und Schutz vor Angriffen) ausgeliefert. Beim Aufruf der Website werden technisch notwendige
            Verbindungsdaten verarbeitet. Mit beiden Anbietern besteht bzw. ist ein Auftragsverarbeitungsvertrag (Art. 28 DSGVO)
            abzuschließen. Soweit Daten in Drittländer übermittelt werden, erfolgt dies auf Grundlage der EU-Standardvertrags-
            klauseln.
          </p>

          <h2>4. Server-Logfiles</h2>
          <p>
            Beim Besuch der Website werden automatisch Informationen verarbeitet, die Ihr Browser übermittelt: aufgerufene Seite,
            Datum und Uhrzeit, übertragene Datenmenge, Browsertyp/-version, Betriebssystem sowie die IP-Adresse. Die Verarbeitung
            erfolgt zur Gewährleistung eines störungsfreien Betriebs und der Sicherheit (Art. 6 Abs. 1 lit. f DSGVO). Die Daten
            werden nach kurzer Zeit gelöscht, soweit sie nicht zur Aufklärung von Missbrauch benötigt werden.
          </p>

          <h2>5. Mietanfrage- und Kontaktformular</h2>
          <p>
            Wenn Sie uns über das Mietanfrage- oder Kontaktformular eine Anfrage senden, verarbeiten wir die von Ihnen
            angegebenen Daten (Firma, Name, E-Mail, Telefon, Liefer-/Baustellenadresse, ausgewählte Gerüste, Mietzeitraum sowie
            Ihre Nachricht), um Ihre Anfrage zu bearbeiten und Ihnen ein Angebot zu erstellen. Rechtsgrundlage ist Art. 6 Abs. 1
            lit. b DSGVO (vorvertragliche Maßnahmen) bzw. lit. a DSGVO (Einwilligung). Die Anfragen werden zur Bearbeitung in
            unserer Datenbank gespeichert und – sofern eingerichtet – zusätzlich per E-Mail an uns übermittelt. Die Daten werden
            gelöscht, sobald sie für den Zweck nicht mehr erforderlich sind und keine gesetzlichen Aufbewahrungspflichten
            entgegenstehen.
          </p>

          <h2>6. Schriftarten</h2>
          <p>
            Die verwendeten Schriftarten (Saira Condensed, IBM Plex Sans, IBM Plex Mono) werden lokal von unserem Server
            ausgeliefert. Es findet kein Verbindungsaufbau zu Servern Dritter (z. B. Google Fonts) statt; Ihre IP-Adresse wird
            dabei nicht an Dritte übermittelt.
          </p>

          <h2>7. Cookies</h2>
          <p>
            Diese Website setzt keine Tracking- oder Marketing-Cookies. Es werden ausschließlich technisch notwendige Daten
            verarbeitet. Ihre Auswahl im Mietkorb wird ausschließlich lokal in Ihrem Browser (localStorage) gespeichert und nicht
            an uns übertragen, solange Sie keine Anfrage absenden.
          </p>

          <h2>8. Ihre Rechte</h2>
          <p>Sie haben nach der DSGVO insbesondere folgende Rechte:</p>
          <ul>
            <li>Auskunft über die zu Ihnen verarbeiteten Daten (Art. 15)</li>
            <li>Berichtigung unrichtiger Daten (Art. 16)</li>
            <li>Löschung (Art. 17) und Einschränkung der Verarbeitung (Art. 18)</li>
            <li>Datenübertragbarkeit (Art. 20)</li>
            <li>Widerspruch gegen die Verarbeitung (Art. 21)</li>
            <li>Widerruf einer erteilten Einwilligung (Art. 7 Abs. 3)</li>
          </ul>

          <h2>9. Beschwerderecht</h2>
          <p>
            Sie haben das Recht, sich bei einer Datenschutz-Aufsichtsbehörde über die Verarbeitung Ihrer personenbezogenen Daten
            zu beschweren.
          </p>

          <p className="muted">Stand: {new Date().getFullYear()}. Diese Erklärung wird bei Änderungen der Verarbeitung aktualisiert.</p>
        </div>
      </section>
    </>
  );
}

import { Link } from "../router.jsx";
import { PageHead, useMeta } from "../components/Meta.jsx";
import { SITE } from "../config/site.js";

export default function AGB() {
  useMeta("AGB", "Allgemeine Geschäftsbedingungen für die Vermietung von Gerüsten (Vorlage).");
  return (
    <>
      <PageHead title="Allgemeine Geschäftsbedingungen" breadcrumb={<><Link to="/">Start</Link> · AGB</>} />
      <section className="section">
        <div className="container prose">
          <p className="muted">
            Hinweis: Diese AGB sind eine unverbindliche Vorlage und müssen vor dem Livegang anwaltlich geprüft und an die
            tatsächlichen Abläufe von {SITE.legal.company} angepasst werden.
          </p>

          <h2>§ 1 Geltungsbereich</h2>
          <p>
            Diese Allgemeinen Geschäftsbedingungen gelten für alle Verträge über die Vermietung von Gerüsten und damit
            verbundene Leistungen (Lieferung, Auf- und Abbau) zwischen {SITE.legal.company} (nachfolgend „Vermieter") und dem
            Kunden (nachfolgend „Mieter"). Eine über die Website gestellte Mietanfrage ist unverbindlich und stellt kein
            Vertragsangebot dar; der Vertrag kommt erst durch ein schriftliches Angebot des Vermieters und dessen Annahme bzw.
            eine Auftragsbestätigung zustande.
          </p>

          <h2>§ 2 Angebot und Preise</h2>
          <p>
            Die auf der Website angezeigten Preise sind unverbindliche Nettopreise (zzgl. gesetzlicher Umsatzsteuer) und dienen
            der Orientierung. Maßgeblich sind die im individuellen Angebot genannten Preise. Lieferung, Auf- und Abbau sowie
            etwaige Genehmigungen werden gesondert ausgewiesen. Ein angebrochener Mietzeitraum wird gemäß den im Angebot
            genannten Tages-/Wochensätzen berechnet.
          </p>

          <h2>§ 3 Mietzeit</h2>
          <p>
            Die Mietzeit beginnt mit der Bereitstellung bzw. dem Aufbau und endet mit dem vereinbarten Rückgabetermin bzw. dem
            Abbau. Eine Verlängerung ist rechtzeitig anzuzeigen und bedarf der Bestätigung durch den Vermieter.
          </p>

          <h2>§ 4 Pflichten des Mieters</h2>
          <p>
            Der Mieter hat das Mietobjekt pfleglich zu behandeln, vor Beschädigung und Diebstahl zu schützen und ausschließlich
            bestimmungsgemäß im Rahmen der zulässigen Lastklasse zu nutzen. Veränderungen am aufgebauten Gerüst (Um- oder Anbau)
            dürfen nur durch den Vermieter oder befähigte Personen vorgenommen werden. Der Mieter stellt sicher, dass die
            Aufstellfläche geeignet und zugänglich ist und etwaige Genehmigungen vorliegen.
          </p>

          <h2>§ 5 Kaution</h2>
          <p>
            Der Vermieter kann eine angemessene Kaution verlangen. Diese wird nach mängelfreier Rückgabe des Mietobjekts
            erstattet. Kosten für Beschädigung, Verlust oder Verschmutzung können mit der Kaution verrechnet werden.
          </p>

          <h2>§ 6 Haftung und Verkehrssicherung</h2>
          <p>
            Mit der Übergabe/Freigabe des Gerüstes geht die Verkehrssicherungspflicht für das genutzte Gerüst auf den Mieter
            über, soweit der Vermieter das Gerüst ordnungsgemäß errichtet und freigegeben hat. Der Vermieter haftet nach den
            gesetzlichen Bestimmungen; die Haftung für leicht fahrlässig verursachte Schäden ist – außer bei Verletzung von
            Leben, Körper oder Gesundheit – auf vertragstypische, vorhersehbare Schäden begrenzt.
          </p>

          <h2>§ 7 Rückgabe</h2>
          <p>
            Das Mietobjekt ist im überlassenen Zustand zurückzugeben. Fehlende oder beschädigte Teile werden zum Wiederbeschaffungs-
            bzw. Reparaturwert berechnet.
          </p>

          <h2>§ 8 Zahlungsbedingungen</h2>
          <p>
            Rechnungen sind, sofern nicht anders vereinbart, innerhalb von 14 Tagen ab Rechnungsdatum ohne Abzug zur Zahlung
            fällig.
          </p>

          <h2>§ 9 Schlussbestimmungen</h2>
          <p>
            Es gilt das Recht der Bundesrepublik Deutschland. Sollten einzelne Bestimmungen unwirksam sein, bleibt die Wirksamkeit
            der übrigen Bestimmungen unberührt. Gerichtsstand ist – soweit zulässig – der Sitz des Vermieters.
          </p>

          <p className="muted">Stand: {new Date().getFullYear()}</p>
        </div>
      </section>
    </>
  );
}

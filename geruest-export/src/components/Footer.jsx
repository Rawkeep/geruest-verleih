import { Link } from "../router.jsx";
import Icon, { Logo } from "./Icon.jsx";
import { SITE } from "../config/site.js";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand" style={{ marginBottom: "0.9rem" }}>
              <Logo size={40} />
              <span className="brand-text">
                <strong style={{ color: "#fff" }}>{SITE.brand.line1}</strong>
                <span>{SITE.brand.line2}</span>
              </span>
            </div>
            <p style={{ maxWidth: "34ch", color: "#9fb0c6" }}>{SITE.tagline}</p>
            <p style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
              <Icon name="phone" size={17} />
              <a href={`tel:${SITE.contact.phoneHref}`}>{SITE.contact.phone}</a>
            </p>
            <p style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
              <Icon name="mail" size={17} />
              <a href={`mailto:${SITE.contact.email}`}>{SITE.contact.email}</a>
            </p>
          </div>

          <div>
            <h4>Leistungen</h4>
            <ul>
              <li><Link to="/katalog">Gerüst-Katalog</Link></li>
              <li><Link to="/leistungen">Lieferung & Aufbau</Link></li>
              <li><Link to="/leistungen">Schutz & Sicherheit</Link></li>
              <li><Link to="/mietanfrage">Gerüst anfragen</Link></li>
            </ul>
          </div>

          <div>
            <h4>Unternehmen</h4>
            <ul>
              <li><Link to="/ueber-uns">Über uns</Link></li>
              <li><Link to="/referenzen">Referenzen</Link></li>
              <li><Link to="/ablauf">So funktioniert's</Link></li>
              <li><Link to="/kontakt">Kontakt</Link></li>
            </ul>
          </div>

          <div>
            <h4>Kontakt</h4>
            <address style={{ fontStyle: "normal", color: "#9fb0c6", lineHeight: 1.8 }}>
              {SITE.legal.company}
              <br />
              {SITE.address.street}
              <br />
              {SITE.address.zip} {SITE.address.city}
              <br />
              {SITE.contact.hours}
            </address>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} {SITE.legal.company}. Alle Rechte vorbehalten.</span>
          <span style={{ display: "flex", gap: "1rem", alignItems: "center", flexWrap: "wrap" }}>
            <Link to="/impressum">Impressum</Link>
            <Link to="/datenschutz">Datenschutz</Link>
            <Link to="/agb">AGB</Link>
            <span style={{ opacity: 0.7 }}>
              Realisierung: <a href="https://rawkeep.com" target="_blank" rel="noopener" style={{ color: "inherit" }}>Rawkeep</a>
            </span>
          </span>
        </div>
      </div>
    </footer>
  );
}

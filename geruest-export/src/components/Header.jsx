import { useEffect, useState } from "react";
import { Link, useRouter } from "../router.jsx";
import Icon, { Logo } from "./Icon.jsx";
import { SITE } from "../config/site.js";
import { useRental } from "../context/RentalContext.jsx";

const NAV = [
  { to: "/katalog", label: "Gerüst-Katalog" },
  { to: "/leistungen", label: "Leistungen" },
  { to: "/ablauf", label: "Ablauf" },
  { to: "/referenzen", label: "Referenzen" },
  { to: "/ueber-uns", label: "Über uns" },
  { to: "/kontakt", label: "Kontakt" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { path } = useRouter();
  const { count } = useRental();

  // Menü bei Navigation schließen
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [open]);

  return (
    <>
      <div className="topbar">
        <div className="container">
          <span>
            <a href={`tel:${SITE.contact.phoneHref}`}>{SITE.contact.phone}</a> · {SITE.contact.hours}
          </span>
          <span className="topbar-meta">
            <a href={`mailto:${SITE.contact.email}`}>{SITE.contact.email}</a>
            <span>{SITE.address.city} · Rhein-Main</span>
          </span>
        </div>
      </div>

      <header className="site-header">
        <div className="container">
          <Link to="/" className="brand" aria-label={`Startseite ${SITE.name}`}>
            <Logo size={42} />
            <span className="brand-text">
              <strong>{SITE.brand.line1}</strong>
              <span>{SITE.brand.line2}</span>
            </span>
          </Link>

          {open && <div className="nav-backdrop" onClick={() => setOpen(false)} />}
          <nav className={`nav ${open ? "open" : ""}`} aria-label="Hauptnavigation">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to}>
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <Link to="/mietanfrage" className="btn btn--orange btn--sm cart-link" aria-label="Mietkorb / Anfrage">
              <Icon name="cart" size={18} />
              <span className="cart-text">Anfrage</span>
              {count > 0 && <span className="cart-badge">{count > 99 ? "99+" : count}</span>}
            </Link>
            <button
              className="nav-toggle"
              aria-label={open ? "Menü schließen" : "Menü öffnen"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <Icon name={open ? "close" : "menu"} size={22} />
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

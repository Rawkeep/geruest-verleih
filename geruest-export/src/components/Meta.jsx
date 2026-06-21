import { useEffect } from "react";
import { SITE } from "../config/site.js";

// Setzt Seitentitel + Meta-Description clientseitig (SPA). Für echtes SSR-SEO
// später ggf. Prerendering ergänzen; Title/Description deckt das Wesentliche ab.
export function useMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} — ${SITE.shortName}` : `${SITE.name} — Gerüste mieten`;
    if (description) {
      let tag = document.querySelector('meta[name="description"]');
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("name", "description");
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", description);
    }
  }, [title, description]);
}

export function PageHead({ title, lead, breadcrumb }) {
  return (
    <section className="page-head">
      <div className="container">
        {breadcrumb && <nav className="breadcrumb">{breadcrumb}</nav>}
        <h1>{title}</h1>
        {lead && <p className="lead" style={{ maxWidth: "60ch" }}>{lead}</p>}
      </div>
    </section>
  );
}

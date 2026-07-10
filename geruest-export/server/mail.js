/**
 * Mailversand für Mietanfragen (Resend via REST — keine Extra-Dependency).
 *
 * Inert ohne RESEND_API_KEY: sendBookingMails() gibt { sent:false } zurück und
 * wirft NIE — eine Anfrage darf an einem Mailfehler nicht scheitern.
 *
 * Setup:
 *   fly secrets set RESEND_API_KEY=re_... \
 *     MAIL_FROM="GerüstWerk Rhein-Main <anfrage@geruestwerk-rheinmain.de>" \
 *     MAIL_TO_INTERNAL="anfragen@geruestwerk-rheinmain.de"
 */
const RESEND_API_KEY = process.env.RESEND_API_KEY || "";
const MAIL_FROM = process.env.MAIL_FROM || "GerüstWerk Rhein-Main <onboarding@resend.dev>";
const MAIL_TO_INTERNAL = process.env.MAIL_TO_INTERNAL || "";

export const mailEnabled = () => !!RESEND_API_KEY;

const esc = (s) =>
  String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const eur = (n) =>
  new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" }).format(Number(n) || 0);

async function send({ to, subject, html, replyTo }) {
  if (!RESEND_API_KEY || !to) return { sent: false };
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ from: MAIL_FROM, to, subject, html, reply_to: replyTo }),
    });
    if (!res.ok) {
      console.warn("[mail] Resend antwortete", res.status, await res.text().catch(() => ""));
      return { sent: false };
    }
    return { sent: true };
  } catch (err) {
    console.warn("[mail] Versand fehlgeschlagen:", err.message);
    return { sent: false };
  }
}

function itemRows(items) {
  return items
    .map(
      (i) =>
        `<tr><td style="padding:6px 8px;border-bottom:1px solid #eee">${esc(i.name)}</td>
         <td style="padding:6px 8px;border-bottom:1px solid #eee;text-align:right">${i.qty} ${
          i.unit === "m2" ? "m²" : "Stk"
        }</td>
         <td style="padding:6px 8px;border-bottom:1px solid #eee;text-align:right">${eur(i.line_net)}</td></tr>`
    )
    .join("");
}

function customerHtml(b) {
  return `<!doctype html><html lang="de"><body style="margin:0;background:#f4f6f9;font-family:Inter,system-ui,sans-serif;color:#1a2433">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:28px 14px">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 4px 18px rgba(15,27,45,.08)">
<tr><td style="background:#0f1b2d;padding:22px 28px;color:#fff">
  <div style="font-family:'Barlow Condensed',sans-serif;font-size:22px;font-weight:700;letter-spacing:.04em">GERÜSTWERK RHEIN-MAIN</div>
</td></tr>
<tr><td style="padding:26px 28px 8px">
  <h1 style="font-size:19px;margin:0 0 6px">Ihre Mietanfrage ist eingegangen</h1>
  <p style="font-size:14px;color:#54627a;margin:0 0 16px">Vielen Dank, ${esc(b.name)}. Wir prüfen Verfügbarkeit und Aufmaß und melden uns in der Regel innerhalb von 24 Stunden mit einem verbindlichen Angebot.</p>
  <p style="font-size:14px;margin:0 0 16px">Referenz: <strong style="color:#e8761a">${esc(b.ref)}</strong></p>
  <table role="presentation" width="100%" style="border-collapse:collapse;font-size:13px;margin:8px 0 14px">
    <tr><td style="padding:6px 8px;background:#f4f6f9;font-weight:600">Position</td>
        <td style="padding:6px 8px;background:#f4f6f9;font-weight:600;text-align:right">Menge</td>
        <td style="padding:6px 8px;background:#f4f6f9;font-weight:600;text-align:right">ca. netto</td></tr>
    ${itemRows(b.items)}
    <tr><td style="padding:8px" colspan="2"><strong>Geschätzte Mietkosten (netto, ${b.days} Tage)</strong></td>
        <td style="padding:8px;text-align:right"><strong>${eur(b.total_net)}</strong></td></tr>
  </table>
  <p style="font-size:12px;color:#7a879c;margin:0 0 4px">Mietzeitraum: ${esc(b.start_date)} – ${esc(b.end_date)} · ${
    b.delivery ? "Lieferung" : "Selbstabholung"
  }</p>
  <p style="font-size:12px;color:#7a879c;margin:0">Die genannten Preise sind eine unverbindliche Schätzung zzgl. Auf-/Abbau, Lieferung und MwSt. Maßgeblich ist unser schriftliches Angebot.</p>
</td></tr>
<tr><td style="padding:18px 28px;background:#f4f6f9;font-size:12px;color:#7a879c">
  GerüstWerk Rhein-Main GmbH · Industriestraße 14, 60314 Frankfurt am Main · Tel. +49 (0)69 1234 567-0
</td></tr>
</table></td></tr></table></body></html>`;
}

function internalHtml(b) {
  return `<!doctype html><html lang="de"><body style="font-family:Inter,system-ui,sans-serif;color:#1a2433">
  <h2>Neue Mietanfrage ${esc(b.ref)}</h2>
  <p><strong>${esc(b.company || "—")}</strong><br>
  ${esc(b.name)} · <a href="mailto:${esc(b.email)}">${esc(b.email)}</a> · ${esc(b.phone)}</p>
  <p>Zeitraum: <strong>${esc(b.start_date)} – ${esc(b.end_date)}</strong> (${b.days} Tage)<br>
  ${b.delivery ? `Lieferung an: ${esc(b.street)}, ${esc(b.zip)} ${esc(b.city)}` : "Selbstabholung"}</p>
  <table style="border-collapse:collapse;font-size:13px">${itemRows(b.items)}</table>
  <p>Geschätzt netto: <strong>${eur(b.total_net)}</strong> · Kaution: ${eur(b.deposit_total)}</p>
  ${b.message ? `<p>Nachricht:<br>${esc(b.message)}</p>` : ""}</body></html>`;
}

/** Bestätigung an Kunde + Benachrichtigung intern. Beide best-effort. */
export async function sendBookingMails(booking) {
  const results = await Promise.all([
    send({
      to: booking.email,
      subject: `Ihre Mietanfrage ${booking.ref} bei GerüstWerk Rhein-Main`,
      html: customerHtml(booking),
    }),
    MAIL_TO_INTERNAL
      ? send({
          to: MAIL_TO_INTERNAL,
          subject: `Neue Mietanfrage ${booking.ref} — ${booking.company || booking.name}`,
          html: internalHtml(booking),
          replyTo: booking.email,
        })
      : Promise.resolve({ sent: false }),
  ]);
  return { customer: results[0].sent, internal: results[1].sent };
}

/** Kontaktformular → intern weiterleiten. */
export async function sendInquiryMail(q) {
  if (!MAIL_TO_INTERNAL) return { sent: false };
  return send({
    to: MAIL_TO_INTERNAL,
    subject: `Kontaktanfrage: ${q.subject || "Allgemein"} — ${q.name}`,
    replyTo: q.email,
    html: `<div style="font-family:Inter,system-ui,sans-serif">
      <h2>Neue Kontaktanfrage</h2>
      <p><strong>${esc(q.name)}</strong> · <a href="mailto:${esc(q.email)}">${esc(q.email)}</a>${
      q.phone ? ` · ${esc(q.phone)}` : ""
    }</p>
      ${q.subject ? `<p>Betreff: ${esc(q.subject)}</p>` : ""}
      <p>${esc(q.message).replace(/\n/g, "<br>")}</p></div>`,
  });
}

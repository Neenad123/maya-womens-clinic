/**
 * POST /api/lead — receives appointment requests from the website.
 *
 * Delivery is optional and configured entirely by environment variables:
 *   LEAD_WEBHOOK_URL   any endpoint that accepts JSON (Zapier, Make, Slack, n8n...)
 *   RESEND_API_KEY     + LEAD_EMAIL_TO for email delivery via Resend
 *   LEAD_EMAIL_FROM    optional verified sender (defaults to onboarding@resend.dev)
 *
 * With nothing configured the request is logged and acknowledged; the browser
 * then hands the patient over to WhatsApp / phone, which is the clinic's
 * primary booking channel. No data is stored in this repository.
 */
const MAX = { name: 80, phone: 24, reason: 80, date: 10, time: 20, clinic: 40, notes: 1200, source: 40, page: 40 };

function clean(v, max) {
  return String(v == null ? "" : v).replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max);
}

function bad(res, code, message) {
  res.statusCode = code;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify({ ok: false, error: message }));
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return bad(res, 405, "Method not allowed");
  }

  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch (e) { return bad(res, 400, "Invalid JSON"); }
  }
  if (!body || typeof body !== "object") return bad(res, 400, "Missing request body");

  const lead = {
    name: clean(body.name, MAX.name),
    phone: clean(body.phone, MAX.phone).replace(/[^\d]/g, ""),
    reason: clean(body.reason, MAX.reason) || "New consultation",
    date: clean(body.date, MAX.date),
    time: clean(body.time, MAX.time),
    clinic: clean(body.clinic, MAX.clinic) || "Chandrapur",
    notes: clean(body.notes, MAX.notes),
    source: clean(body.source, MAX.source),
    page: clean(body.page, MAX.page),
    receivedAt: new Date().toISOString(),
  };

  if (lead.phone.length === 12 && lead.phone.startsWith("91")) lead.phone = lead.phone.slice(2);
  if (lead.name.length < 2) return bad(res, 422, "Please enter your name");
  if (!/^[6-9]\d{9}$/.test(lead.phone)) return bad(res, 422, "Please enter a valid 10-digit mobile number");
  if (lead.date && !/^\d{4}-\d{2}-\d{2}$/.test(lead.date)) return bad(res, 422, "Invalid date");

  const ref = "MWC-" + Date.now().toString(36).toUpperCase().slice(-5);
  const summary = [
    "New appointment request — Maya Women's Clinic website",
    `Name: ${lead.name}`,
    `Mobile: +91 ${lead.phone}`,
    `Reason: ${lead.reason}`,
    `Preferred: ${lead.date || "any day"} ${lead.time || ""} (${lead.clinic})`,
    lead.notes ? `Notes: ${lead.notes}` : "Notes: —",
    `Source: ${lead.source || "website"} · page: ${lead.page || "—"}`,
    `Ref: ${ref}`,
  ].join("\n");

  let delivered = false;
  const tasks = [];

  if (process.env.LEAD_WEBHOOK_URL) {
    tasks.push(
      fetch(process.env.LEAD_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ref, text: summary, lead }),
      }).then((r) => { if (r.ok) delivered = true; }).catch(() => {})
    );
  }

  if (process.env.RESEND_API_KEY && process.env.LEAD_EMAIL_TO) {
    tasks.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.LEAD_EMAIL_FROM || "Maya Clinic Website <onboarding@resend.dev>",
          to: [process.env.LEAD_EMAIL_TO],
          subject: `Appointment request — ${lead.name} (${lead.clinic})`,
          text: summary,
        }),
      }).then((r) => { if (r.ok) delivered = true; }).catch(() => {})
    );
  }

  await Promise.all(tasks);

  // Always logged (visible in Vercel → Project → Logs) so nothing is silently lost.
  console.log(`[lead] ${ref} ${lead.clinic} ${lead.date || "-"} ${lead.time || "-"} delivered=${delivered}`);

  res.statusCode = 200;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify({ ok: true, ref, delivered }));
};

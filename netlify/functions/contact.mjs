/**
 * POST /.netlify/functions/contact
 * Body: { subject, ...fields }
 *
 * Delivers to CONTACT_EMAIL (default info@upptackvallentuna.se):
 * 1. Loopia SMTP when SMTP_PASS is set (mailcluster.loopia.se)
 * 2. Else / on SMTP failure → FormSubmit.co server-side
 * Kanalerna ligger i netlify/lib/mail.mjs (delas med event-submit.mjs).
 */
import { deliver, sendViaSmtp, sendViaFormSubmit } from "../lib/mail.mjs";

function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Content-Type": "application/json",
  };
}

function fieldLines(fields) {
  return Object.entries(fields)
    .filter(([k, v]) => v != null && String(v).trim() !== "" && k !== "subject")
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");
}

export async function handler(event) {
  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 204, headers: corsHeaders() };
  }
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, headers: corsHeaders(), body: JSON.stringify({ error: "Method Not Allowed" }) };
  }

  try {
    const payload = JSON.parse(event.body || "{}");
    const { subject, ...fields } = payload;
    if (!subject && !Object.keys(fields).length) {
      return { statusCode: 400, headers: corsHeaders(), body: JSON.stringify({ error: "Tomt formulär" }) };
    }
    const replyTo = fields.email && String(fields.email).includes("@") ? String(fields.email) : undefined;
    const result = await deliver(
      { subject: subject || "Tips från upptackvallentuna.se", text: fieldLines(fields) || "(tomt tips)", replyTo, fields },
      { channels: [sendViaSmtp, sendViaFormSubmit] }
    );
    return { statusCode: 200, headers: corsHeaders(), body: JSON.stringify({ ok: true, ...result }) };
  } catch (err) {
    console.error("contact function error", err);
    return {
      statusCode: 502,
      headers: corsHeaders(),
      body: JSON.stringify({ error: err.message || "Kunde inte skicka mejl" }),
    };
  }
}

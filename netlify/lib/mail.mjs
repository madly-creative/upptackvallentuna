/**
 * Mejl till sajtens inkorg (info@upptackvallentuna.se). Delas av contact.mjs och event-submit.mjs.
 *
 * Kanaler, i den ordning deliver() provar dem:
 *   1. Brevo transaktionsmejl  — BREVO_API_KEY (finns redan för nyhetsbrevet, domänen är autentiserad)
 *   2. Loopia SMTP             — SMTP_PASS (+ SMTP_USER/SMTP_HOST/SMTP_PORT)
 *   3. FormSubmit.co           — kräver ingen nyckel
 */
import nodemailer from "nodemailer";

export const CONTACT = process.env.CONTACT_EMAIL || process.env.VITE_CONTACT_EMAIL || "info@upptackvallentuna.se";
const FROM_NAME = "Upptäck Vallentuna";

export async function sendViaBrevo({ subject, text, replyTo }, fetchImpl = fetch) {
  const key = process.env.BREVO_API_KEY;
  if (!key) return null;
  const res = await fetchImpl("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { "api-key": key, "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      sender: { name: FROM_NAME, email: CONTACT },
      to: [{ email: CONTACT }],
      ...(replyTo ? { replyTo: { email: replyTo } } : {}),
      subject,
      textContent: text,
    }),
  });
  if (res.status >= 300) throw new Error(`Brevo HTTP ${res.status}`);
  return { channel: "brevo" };
}

export async function sendViaSmtp({ subject, text, replyTo }) {
  const pass = process.env.SMTP_PASS;
  if (!pass) return null;
  const user = process.env.SMTP_USER || CONTACT;
  // Loopia: mailcluster + 465 SSL. Ett kort försök — Netlify-funktioner har ~10 s.
  const host = process.env.SMTP_HOST || "mailcluster.loopia.se";
  const port = Number(process.env.SMTP_PORT || 465);
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    connectionTimeout: 3500,
    greetingTimeout: 3500,
    socketTimeout: 5000,
    auth: { user, pass },
  });
  await transporter.sendMail({ from: `"${FROM_NAME}" <${user}>`, to: CONTACT, replyTo, subject, text });
  return { channel: "smtp", host, port };
}

export async function sendViaFormSubmit({ subject, fields }, fetchImpl = fetch) {
  const res = await fetchImpl(`https://formsubmit.co/ajax/${encodeURIComponent(CONTACT)}`, {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify({ _subject: subject, _template: "table", _captcha: false, ...fields }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.success === false || data.success === "false") {
    throw new Error(data.message || `FormSubmit HTTP ${res.status}`);
  }
  return { channel: "formsubmit", message: data.message || "" };
}

/**
 * Provar kanalerna i tur och ordning tills en lyckas.
 * @param {{subject:string,text:string,replyTo?:string,fields:Record<string,string>}} msg
 * @param {{channels?: Array<Function>}} [opts]
 */
export async function deliver(msg, { channels = [sendViaBrevo, sendViaSmtp, sendViaFormSubmit] } = {}) {
  let lastErr;
  for (const send of channels) {
    try {
      const r = await send(msg);
      if (r) return r;
    } catch (err) {
      lastErr = err;
      console.warn(`${send.name} misslyckades:`, err.message);
    }
  }
  throw lastErr || new Error("Ingen mejlkanal är konfigurerad");
}

/**
 * POST /.netlify/functions/event-submit
 * Body: formulärfälten från /lagg-till-evenemang.html (se FIELDS nedan), plus
 *   website  honeypot, ska vara tomt
 *   t        millisekunder sedan sidan laddades (bots skickar direkt)
 *
 * Inget publiceras automatiskt. Inlämningen blir ett mejl till info@ med ett färdigt
 * utkast i samma form som scripts/event-add.mjs läser. Juha granskar, kollar källan
 * och lägger in det för hand eller via söndagens evenemangsjakt (docs/evenemangsjakt.md).
 */
import { deliver } from "../lib/mail.mjs";
import { EVENT_VENUES } from "../../src/data/eventVenues.js";

export const CATEGORIES = {
  KULTUR: "Kultur: musik, teater, film, föredrag",
  MARKNAD: "Marknad, loppis eller julmarknad",
  MAT: "Mat och dryck",
  NATUR: "Natur och friluftsliv",
  SPORT: "Sport och motion",
  FESTIVAL: "Festival",
};

const LIMITS = { title: 120, host: 120, venue: 120, address: 160, price: 80, description: 1500, url: 500, email: 200 };
const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,190}\.[a-z]{2,24}$/i;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;
const MIN_FILL_MS = 3000;

const headers = { "Content-Type": "application/json", "Cache-Control": "no-store" };
const reply = (statusCode, body) => ({ statusCode, headers, body: JSON.stringify(body) });

export function stockholmToday(now = new Date()) {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Stockholm" }).format(now);
}

const str = (v, max) => String(v ?? "").replace(/\r\n?/g, "\n").trim().slice(0, max);
const one = (v, max) => str(v, max).replace(/\s+/g, " ");
const yes = (v) => v === true || v === "on" || v === "1" || v === "true";

function validDate(s) {
  if (!DATE_RE.test(s)) return false;
  const d = new Date(`${s}T12:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
}

/**
 * Städar och kontrollerar inlämningen.
 * @returns {{ok:true,data:object}|{ok:false,fields:string[]}}
 */
export function validate(raw = {}, today = stockholmToday()) {
  const d = {
    title: one(raw.title, LIMITS.title),
    host: one(raw.host, LIMITS.host),
    date: one(raw.date, 10),
    start: one(raw.start, 5),
    endDate: one(raw.endDate, 10),
    end: one(raw.end, 5),
    venue: one(raw.venue, LIMITS.venue),
    address: one(raw.address, LIMITS.address),
    cat: one(raw.cat, 12).toUpperCase(),
    kids: yes(raw.kids),
    price: one(raw.price, LIMITS.price),
    description: str(raw.description, LIMITS.description),
    url: one(raw.url, LIMITS.url),
    email: one(raw.email, LIMITS.email).toLowerCase(),
    open: yes(raw.open),
    permission: yes(raw.permission),
  };
  const bad = [];
  if (d.title.length < 3) bad.push("title");
  if (d.host.length < 2) bad.push("host");
  if (!validDate(d.date) || d.date < today) bad.push("date");
  if (!TIME_RE.test(d.start)) bad.push("start");
  if (d.endDate && (!validDate(d.endDate) || d.endDate < d.date)) bad.push("endDate");
  if (d.end && !TIME_RE.test(d.end)) bad.push("end");
  if (d.venue.length < 2) bad.push("venue");
  if (!CATEGORIES[d.cat]) bad.push("cat");
  if (d.description.length < 20) bad.push("description");
  if (d.url && !/^https?:\/\/[^\s/]+\.[^\s]+$/i.test(d.url)) bad.push("url");
  if (!EMAIL_RE.test(d.email)) bad.push("email");
  if (!d.open) bad.push("open");
  if (!d.permission) bad.push("permission");
  if (d.endDate === d.date) d.endDate = "";
  return bad.length ? { ok: false, fields: [...new Set(bad)] } : { ok: true, data: d };
}

const DAYS = ["Sön", "Mån", "Tis", "Ons", "Tor", "Fre", "Lör"];
const MONTHS = ["jan", "feb", "mar", "apr", "maj", "jun", "jul", "aug", "sep", "okt", "nov", "dec"];
const parts = (iso) => {
  const d = new Date(`${iso}T12:00:00Z`);
  return { wd: DAYS[d.getUTCDay()], day: d.getUTCDate(), mon: MONTHS[d.getUTCMonth()] };
};
const short = (t) => (t.endsWith(":00") ? String(Number(t.slice(0, 2))) : t);

/** "Lör 5 dec · 10–15", "Fre–sön 14–16 aug", "Tor 13 aug · 14:00" — samma stil som events.js. */
export function whenLabel({ date, endDate, start, end }) {
  const a = parts(date);
  if (endDate) {
    const b = parts(endDate);
    const days = `${a.wd}–${b.wd.toLowerCase()}`;
    return a.mon === b.mon ? `${days} ${a.day}–${b.day} ${b.mon}` : `${days} ${a.day} ${a.mon}–${b.day} ${b.mon}`;
  }
  const time = end ? (start.endsWith(":00") && end.endsWith(":00") ? `${short(start)}–${short(end)}` : `${start}–${end}`) : start;
  return `${a.wd} ${a.day} ${a.mon} · ${time}`;
}

const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, " ").trim();

/** Befintligt venue-id om platsen redan finns i eventVenues.js, annars null. */
export function matchVenue(venue, venues = EVENT_VENUES) {
  const v = norm(venue);
  if (!v) return null;
  for (const [id, info] of Object.entries(venues)) {
    const n = norm(info.name);
    if (n === v || n.startsWith(`${v} `) || v.startsWith(`${n} `) || v === norm(id.replace(/-/g, " "))) return id;
  }
  return null;
}

/** Utkast i samma form som scripts/event-add.mjs läser. Inga gissningar: källa och venue kontrolleras vid granskning. */
export function draftEntry(d) {
  const note = [d.description.replace(/\s+/g, " "), d.price].filter(Boolean).join(" ").slice(0, 400);
  return {
    host: d.host,
    venue: matchVenue(d.venue) || `NY: ${d.venue}${d.address ? `, ${d.address}` : ""}`,
    title: d.title,
    date: d.date,
    ...(d.endDate ? { endDate: d.endDate } : {}),
    when: whenLabel(d),
    time: d.end ? `${d.start} – ${d.end}` : d.start,
    cat: d.cat,
    ...(d.kids ? { kids: true } : {}),
    note,
    source: d.url || "",
  };
}

export function buildMail(d) {
  const lines = [
    "Nytt evenemang att granska. Inget är publicerat.",
    "",
    `Evenemang:  ${d.title}`,
    `Arrangör:   ${d.host}`,
    `När:        ${d.date} ${d.start}${d.endDate || d.end ? ` till ${d.endDate || d.date} ${d.end}`.trimEnd() : ""}`,
    `Plats:      ${d.venue}${d.address ? `, ${d.address}` : ""}`,
    `Kategori:   ${CATEGORIES[d.cat]}${d.kids ? " · passar barn" : ""}`,
    `Entré:      ${d.price || "(ej angivet)"}`,
    `Länk:       ${d.url || "(ingen, fråga arrangören)"}`,
    `E-post:     ${d.email} (visas aldrig)`,
    `Intygat:    öppet för alla, och får läggas upp`,
    "",
    "Beskrivning:",
    d.description,
    "",
    "Utkast till events.js (kolla källan, venue och bild innan det läggs in med scripts/event-add.mjs):",
    JSON.stringify([draftEntry(d)], null, 2),
  ];
  return {
    subject: `Evenemang att granska: ${d.title} (${d.date})`,
    text: lines.join("\n"),
    replyTo: d.email,
    fields: { evenemang: d.title, arrangor: d.host, datum: d.date, start: d.start, plats: d.venue, epost: d.email, beskrivning: d.description, lank: d.url },
  };
}

// Netlify skickar (event, context, callback): håll handlern till ett argument (se subscribe.mjs).
export const handler = (event) => submitEvent(event);

export async function submitEvent(event, { send = deliver, today = stockholmToday() } = {}) {
  if (event.httpMethod !== "POST") return reply(405, { ok: false, error: "method" });
  let body;
  try {
    body = JSON.parse(event.body || "{}");
  } catch {
    return reply(400, { ok: false, error: "invalid" });
  }
  // Spamfällor: svara som om allt gick bra, så att bottar inte lär sig något.
  if (str(body.website, 200) || !(Number(body.t) >= MIN_FILL_MS)) return reply(200, { ok: true });

  const v = validate(body, today);
  if (!v.ok) return reply(400, { ok: false, error: "invalid", fields: v.fields });

  try {
    const r = await send(buildMail(v.data));
    return reply(200, { ok: true, channel: r.channel });
  } catch (err) {
    console.error("event-submit: kunde inte skicka", err);
    return reply(502, { ok: false, error: "fail" });
  }
}

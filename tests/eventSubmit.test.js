import { describe, it, expect } from "vitest";
import { validate, whenLabel, matchVenue, draftEntry, buildMail, submitEvent, handler } from "../netlify/functions/event-submit.mjs";

const TODAY = "2026-11-29";
const good = {
  title: "Julkonsert i Kårsta kyrka",
  host: "Kårsta församling",
  date: "2026-12-13",
  start: "18:00",
  end: "19:30",
  venue: "Kårsta kyrka",
  cat: "KULTUR",
  description: "Kör och orgel i levande ljus. Glögg i församlingshemmet efteråt.",
  price: "Fri entré",
  url: "https://www.svenskakyrkan.se/karsta",
  email: "Anna@Exempel.se",
  open: true,
  permission: true,
  kids: "on",
};
const post = (body) => ({ httpMethod: "POST", body: JSON.stringify(body) });

describe("event-submit: validering", () => {
  it("godkänner ett komplett evenemang och städar fälten", () => {
    const v = validate(good, TODAY);
    expect(v.ok).toBe(true);
    expect(v.data.email).toBe("anna@exempel.se");
    expect(v.data.kids).toBe(true);
  });

  it("kräver båda intygen, framtida datum och giltig e-post", () => {
    const v = validate({ ...good, open: false, permission: false, date: "2026-11-01", email: "nej" }, TODAY);
    expect(v.ok).toBe(false);
    expect(v.fields).toEqual(expect.arrayContaining(["open", "permission", "date", "email"]));
  });

  it("stoppar slutdatum före startdatum, okänd kategori och länk utan http", () => {
    const v = validate({ ...good, endDate: "2026-12-01", cat: "POLITIK", url: "javascript:alert(1)" }, TODAY);
    expect(v.fields).toEqual(expect.arrayContaining(["endDate", "cat", "url"]));
  });

  it("länken är frivillig", () => {
    expect(validate({ ...good, url: "" }, TODAY).ok).toBe(true);
  });
});

describe("event-submit: utkast till events.js", () => {
  it("skriver 'when' i sajtens stil", () => {
    expect(whenLabel({ date: "2026-12-13", start: "18:00", end: "20:00" })).toBe("Sön 13 dec · 18–20");
    expect(whenLabel({ date: "2026-12-13", start: "18:30", end: "" })).toBe("Sön 13 dec · 18:30");
    expect(whenLabel({ date: "2026-12-18", endDate: "2026-12-20", start: "10:00" })).toBe("Fre–sön 18–20 dec");
    expect(whenLabel({ date: "2026-12-30", endDate: "2027-01-02", start: "10:00" })).toBe("Ons–lör 30 dec–2 jan");
  });

  it("känner igen befintliga platser och märker nya", () => {
    expect(matchVenue("Kårsta kyrka")).toBe("karsta-kyrka");
    expect(matchVenue("vallentuna teater")).toBe("vallentuna-teater");
    expect(matchVenue("Ladan hos Svensson")).toBeNull();
    const d = draftEntry(validate({ ...good, venue: "Ladan hos Svensson", address: "Byvägen 1, Lindholmen" }, TODAY).data);
    expect(d.venue).toBe("NY: Ladan hos Svensson, Byvägen 1, Lindholmen");
  });

  it("utkastet har samma fält som events.js och inget e-post", () => {
    const d = draftEntry(validate(good, TODAY).data);
    expect(d).toMatchObject({ host: "Kårsta församling", venue: "karsta-kyrka", date: "2026-12-13", time: "18:00 – 19:30", cat: "KULTUR", kids: true, source: good.url });
    expect(d.note).toContain("Fri entré");
    expect(JSON.stringify(d)).not.toContain("exempel.se");
  });

  it("mejlet svarar till arrangören och innehåller utkastet", () => {
    const m = buildMail(validate(good, TODAY).data);
    expect(m.subject).toBe("Evenemang att granska: Julkonsert i Kårsta kyrka (2026-12-13)");
    expect(m.replyTo).toBe("anna@exempel.se");
    expect(m.text).toContain('"venue": "karsta-kyrka"');
  });
});

describe("event-submit: handler", () => {
  const sent = [];
  const send = async (msg) => { sent.push(msg); return { channel: "test" }; };

  it("handlern tar bara ett argument (Netlify skickar callback som tredje)", () => {
    expect(handler.length).toBe(1);
  });

  it("skickar ett giltigt evenemang", async () => {
    const res = await submitEvent(post({ ...good, t: 45000 }), { send, today: TODAY });
    expect(res.statusCode).toBe(200);
    expect(JSON.parse(res.body)).toMatchObject({ ok: true });
    expect(sent.at(-1).subject).toContain("Julkonsert");
  });

  it("honeypot och för snabb inlämning svarar ok men skickar inget", async () => {
    const before = sent.length;
    expect((await submitEvent(post({ ...good, t: 45000, website: "spam.example" }), { send, today: TODAY })).statusCode).toBe(200);
    expect((await submitEvent(post({ ...good, t: 400 }), { send, today: TODAY })).statusCode).toBe(200);
    expect(sent.length).toBe(before);
  });

  it("ogiltiga fält ger 400 med lista", async () => {
    const res = await submitEvent(post({ ...good, title: "", t: 45000 }), { send, today: TODAY });
    expect(res.statusCode).toBe(400);
    expect(JSON.parse(res.body).fields).toContain("title");
  });

  it("mejlfel ger 502", async () => {
    const res = await submitEvent(post({ ...good, t: 45000 }), { send: async () => { throw new Error("nere"); }, today: TODAY });
    expect(res.statusCode).toBe(502);
  });

  it("bara POST", async () => {
    expect((await submitEvent({ httpMethod: "GET" })).statusCode).toBe(405);
  });
});

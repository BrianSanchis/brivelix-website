import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { emptyAnswers, type Answers } from "@/lib/brief-schema";
import { RATE_LIMIT, REQUEST_LIMIT, resetRateLimiters } from "@/lib/rate-limit";

vi.mock("server-only", () => ({}));
// Hors d’une vraie requête Next.js, connection() lève une erreur : neutralisée ici.
vi.mock("next/server", async (orig) => ({
  ...(await orig<typeof import("next/server")>()),
  connection: async () => {},
}));
const sendBriefEmail = vi.fn();
vi.mock("@/lib/email", () => ({ sendBriefEmail: (a: Answers) => sendBriefEmail(a) }));

const { POST } = await import("@/app/api/brief/route");
const { GET } = await import("@/app/api/brief/token/route");
const { issueToken } = await import("@/lib/brief-token");

const HOST = "brivelix.fr";

function validAnswers(): Answers {
  return {
    ...emptyAnswers(),
    structure: "startup",
    name: "Brian Test",
    email: "brian@example.com",
    projectTypes: ["saas"],
    stage: "idea",
    description: "Une application de planification pour techniciens terrain.",
    features: ["dashboard"],
    constraints: ["none"],
    budget: "unknown",
    timeline: "asap",
  };
}

const validBody = (over: Record<string, unknown> = {}) => ({
  answers: validAnswers(),
  consent: true,
  website: "",
  token: issueToken(Date.now() - 60_000),
  ...over,
});

function request(
  body: unknown,
  { ip = "203.0.113.7", headers = {} }: { ip?: string; headers?: Record<string, string> } = {},
) {
  return new NextRequest(`https://${HOST}/api/brief`, {
    method: "POST",
    body: typeof body === "string" ? body : JSON.stringify(body),
    headers: {
      host: HOST,
      origin: `https://${HOST}`,
      "content-type": "application/json",
      "x-forwarded-for": ip,
      ...headers,
    },
  });
}

beforeEach(() => {
  resetRateLimiters();
  sendBriefEmail.mockReset();
  sendBriefEmail.mockResolvedValue({ ok: true });
  vi.spyOn(console, "warn").mockImplementation(() => {});
  vi.spyOn(console, "error").mockImplementation(() => {});
});

describe("POST /api/brief", () => {
  it("envoie un brief valide", async () => {
    const res = await POST(request(validBody()));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
    expect(sendBriefEmail).toHaveBeenCalledOnce();
  });

  it("refuse une origine étrangère (403)", async () => {
    const res = await POST(request(validBody(), { headers: { origin: "https://evil.example" } }));
    expect(res.status).toBe(403);
  });

  it("refuse un Content-Type qui n’est pas exactement JSON (415)", async () => {
    for (const type of ["text/plain", "text/plain; x=application/json"]) {
      const res = await POST(request(validBody(), { headers: { "content-type": type } }));
      expect(res.status).toBe(415);
    }
    const ok = await POST(
      request(validBody(), { headers: { "content-type": "application/json; charset=utf-8" } }),
    );
    expect(ok.status).toBe(200);
  });

  it("refuse un corps trop gros, mesuré en octets (413)", async () => {
    // 12 000 caractères « € » = 36 000 octets : sous la limite en caractères, au-dessus en octets.
    const res = await POST(request(validBody({ website: "€".repeat(12_000) })));
    expect(res.status).toBe(413);
  });

  it("refuse un Content-Length annoncé trop gros (413)", async () => {
    const res = await POST(request(validBody(), { headers: { "content-length": "999999" } }));
    expect(res.status).toBe(413);
  });

  it("refuse un JSON invalide (400) et un brief incomplet (422)", async () => {
    expect((await POST(request("{pas du json"))).status).toBe(400);
    const res = await POST(request(validBody({ answers: { ...validAnswers(), email: "" } })));
    expect(res.status).toBe(422);
    expect((await res.json()).issues).toContain("answers.email");
  });

  it("fait semblant d’accepter si le champ piège est rempli ou l’envoi trop rapide", async () => {
    const trap = await POST(request(validBody({ website: "http://spam.example" })));
    const fast = await POST(request(validBody({ token: issueToken() })));
    expect(trap.status).toBe(200);
    expect(fast.status).toBe(200);
    expect(sendBriefEmail).not.toHaveBeenCalled();
  });

  it("demande un nouveau jeton s’il est falsifié ou trop ancien (409)", async () => {
    const [ts, sig] = issueToken(Date.now() - 60_000).split(".");
    const forged = `${Number(ts) - 1}.${sig}`;
    const old = issueToken(Date.now() - 3 * 24 * 60 * 60 * 1000);
    for (const token of [forged, old, "n’importe quoi"]) {
      expect((await POST(request(validBody({ token })))).status).toBe(409);
    }
    expect(sendBriefEmail).not.toHaveBeenCalled();
  });

  it("délivre un jeton valide, non mis en cache", async () => {
    const res = await GET(new NextRequest(`https://${HOST}/api/brief/token`));
    expect(res.headers.get("cache-control")).toBe("no-store");
    const { token } = await res.json();
    expect(token).toMatch(/^\d{13}\.[\w-]+$/);
  });

  it(`limite à ${RATE_LIMIT.max} envois par client (429)`, async () => {
    for (let i = 0; i < RATE_LIMIT.max; i++) {
      expect((await POST(request(validBody()))).status).toBe(200);
    }
    const res = await POST(request(validBody()));
    expect(res.status).toBe(429);
    expect(Number(res.headers.get("retry-after"))).toBeGreaterThan(0);
    expect((await POST(request(validBody(), { ip: "198.51.100.1" }))).status).toBe(200);
  });

  it("ne compte pas les requêtes invalides ni les échecs d’envoi dans le quota d’envoi", async () => {
    for (let i = 0; i < 6; i++) await POST(request("{pas du json"));
    sendBriefEmail.mockResolvedValue({ ok: false, error: "send_failed" });
    for (let i = 0; i < 6; i++) expect((await POST(request(validBody()))).status).toBe(502);
    sendBriefEmail.mockResolvedValue({ ok: true });
    expect((await POST(request(validBody()))).status).toBe(200);
  });

  it(`bloque au-delà de ${REQUEST_LIMIT.max} requêtes de toute nature`, async () => {
    for (let i = 0; i < REQUEST_LIMIT.max; i++) await POST(request("{pas du json"));
    expect((await POST(request(validBody()))).status).toBe(429);
  });

  it("regroupe les adresses IPv6 d’un même /64", async () => {
    for (let i = 0; i < RATE_LIMIT.max; i++) {
      const res = await POST(request(validBody(), { ip: `2001:db8:1:2::${i + 1}` }));
      expect(res.status).toBe(200);
    }
    const res = await POST(request(validBody(), { ip: "2001:db8:1:2:ffff::9" }));
    expect(res.status).toBe(429);
  });
});

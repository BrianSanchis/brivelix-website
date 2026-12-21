import { NextResponse, type NextRequest } from "next/server";
import { briefRequestSchema, MIN_FILL_TIME_MS } from "@/lib/brief-schema";
import { sendBriefEmail } from "@/lib/email";
import { getRateLimiter } from "@/lib/rate-limit";
import { isSameOrigin } from "@/lib/same-origin";

const MAX_BODY_BYTES = 32 * 1024;

function clientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
}

const json = (body: unknown, status: number, headers?: HeadersInit) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

export async function POST(req: NextRequest) {
  // Refuse les requêtes cross-origin (le formulaire est servi par le même domaine).
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (!isSameOrigin(req.headers.get("origin"), host)) {
    return json({ error: "forbidden" }, 403);
  }

  if (!req.headers.get("content-type")?.includes("application/json")) {
    return json({ error: "unsupported_media_type" }, 415);
  }

  const limit = await getRateLimiter().limit(`brief:${clientIp(req)}`);
  if (!limit.success) {
    const retryAfter = Math.ceil((limit.resetAt - Date.now()) / 1000);
    return json({ error: "rate_limited" }, 429, { "Retry-After": String(Math.max(1, retryAfter)) });
  }

  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) return json({ error: "payload_too_large" }, 413);

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ error: "invalid_json" }, 400);
  }

  const parsed = briefRequestSchema.safeParse(body);
  if (!parsed.success) {
    return json(
      { error: "invalid", issues: parsed.error.issues.map((i) => i.path.join(".")) },
      422,
    );
  }

  const { answers, website, startedAt } = parsed.data;

  // Honeypot rempli ou envoi trop rapide : on fait semblant d’accepter (ne pas renseigner les bots).
  if (website !== "" || Date.now() - startedAt < MIN_FILL_TIME_MS) {
    console.warn(
      `[brief] Envoi ignoré (anti-robot) : ${website !== "" ? "champ piège rempli" : "envoi trop rapide"}.`,
    );
    return json({ ok: true }, 200);
  }

  const result = await sendBriefEmail(answers);
  if (!result.ok) return json({ error: "send_failed" }, 502);

  return json({ ok: true }, 200);
}

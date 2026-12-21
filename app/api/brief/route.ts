import { NextResponse, type NextRequest } from "next/server";
import { briefRequestSchema, MIN_FILL_TIME_MS } from "@/lib/brief-schema";
import { sendBriefEmail } from "@/lib/email";
import { checkToken } from "@/lib/brief-token";
import { clientKey } from "@/lib/client-key";
import { getRateLimiters, type RateLimitResult } from "@/lib/rate-limit";
import { readBodyLimited } from "@/lib/read-body";
import { isSameOrigin } from "@/lib/same-origin";

const MAX_BODY_BYTES = 32 * 1024;

const json = (body: unknown, status: number, headers?: HeadersInit) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

const rateLimited = (limit: RateLimitResult) =>
  json({ error: "rate_limited" }, 429, {
    "Retry-After": String(Math.max(1, Math.ceil((limit.resetAt - Date.now()) / 1000))),
  });

export async function POST(req: NextRequest) {
  // Refuse les requêtes cross-origin (le formulaire est servi par le même domaine).
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (!isSameOrigin(req.headers.get("origin"), host)) {
    return json({ error: "forbidden" }, 403);
  }

  const mediaType = req.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase();
  if (mediaType !== "application/json") {
    return json({ error: "unsupported_media_type" }, 415);
  }

  const limiters = getRateLimiters();
  const key = clientKey(req);

  // Limite large sur toutes les requêtes, avant de lire le corps.
  const requestLimit = await limiters.request.limit(key);
  if (!requestLimit.success) return rateLimited(requestLimit);

  // Corps borné en octets : refusé d’emblée si annoncé trop gros, et lecture
  // interrompue dès que la limite est dépassée (jamais chargé entièrement).
  const declared = Number(req.headers.get("content-length"));
  if (declared > MAX_BODY_BYTES) return json({ error: "payload_too_large" }, 413);
  const raw = await readBodyLimited(req.body, MAX_BODY_BYTES);
  if (raw === null) return json({ error: "payload_too_large" }, 413);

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

  const { answers, website, token } = parsed.data;

  // Jeton falsifié ou trop ancien : le navigateur en redemande un et renvoie.
  const check = checkToken(token);
  if (check.status !== "valid") return json({ error: "token_expired" }, 409);

  // Honeypot rempli ou envoi trop rapide : on fait semblant d’accepter (ne pas renseigner les bots).
  if (website !== "" || Date.now() - check.issuedAt < MIN_FILL_TIME_MS) {
    console.warn(
      `[brief] Envoi ignoré (anti-robot) : ${website !== "" ? "champ piège rempli" : "envoi trop rapide"}.`,
    );
    return json({ ok: true }, 200);
  }

  // Seuls les briefs valides consomment le quota d’envoi.
  const submitLimit = await limiters.submit.limit(key);
  if (!submitLimit.success) return rateLimited(submitLimit);

  const globalLimit = await limiters.global.limit("brief:global");
  if (!globalLimit.success) {
    await limiters.submit.release(key);
    console.error("[brief] Plafond global d’envois atteint : envoi refusé.");
    return rateLimited(globalLimit);
  }

  const result = await sendBriefEmail(answers);
  if (!result.ok) {
    // Échec de notre côté : l’envoi ne doit pas compter contre le prospect.
    await Promise.all([limiters.submit.release(key), limiters.global.release("brief:global")]);
    return json({ error: "send_failed" }, 502);
  }

  return json({ ok: true }, 200);
}

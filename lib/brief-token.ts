import "server-only";
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

/**
 * Jeton anti-robot du questionnaire : l’heure d’ouverture, signée par le serveur.
 * Un robot ne peut plus inventer cette heure (« commencé il y a 10 s ») : il doit
 * demander un jeton puis attendre, ce qui suffit à écarter les scripts naïfs.
 */

/** Au-delà, le jeton est refusé et le navigateur en redemande un. */
export const TOKEN_MAX_AGE_MS = 48 * 60 * 60 * 1000;

let secret: Buffer | undefined;

/**
 * Clé de signature. `BRIEF_TOKEN_SECRET` si elle est définie ; sinon dérivée de
 * `RESEND_API_KEY` (déjà présente en production, stable entre redémarrages) ;
 * à défaut (dev), une clé aléatoire propre au processus.
 */
function getSecret(): Buffer {
  if (secret) return secret;
  const base = process.env.BRIEF_TOKEN_SECRET || process.env.RESEND_API_KEY;
  secret = base
    ? createHmac("sha256", base).update("brivelix:brief-token").digest()
    : randomBytes(32);
  return secret;
}

const sign = (payload: string) =>
  createHmac("sha256", getSecret()).update(payload).digest("base64url");

export function issueToken(now = Date.now()): string {
  const ts = String(now);
  return `${ts}.${sign(ts)}`;
}

export type TokenCheck =
  { status: "valid"; issuedAt: number } | { status: "invalid" } | { status: "expired" };

export function checkToken(token: string, now = Date.now()): TokenCheck {
  const [ts = "", sig = "", ...rest] = token.split(".");
  if (rest.length > 0 || !/^\d{13}$/.test(ts)) return { status: "invalid" };
  const expected = Buffer.from(sign(ts));
  const given = Buffer.from(sig);
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) {
    return { status: "invalid" };
  }
  const issuedAt = Number(ts);
  if (issuedAt > now + 60_000 || now - issuedAt > TOKEN_MAX_AGE_MS) return { status: "expired" };
  return { status: "valid", issuedAt };
}

/** Réinitialise la clé (tests uniquement). */
export function resetTokenSecret(): void {
  secret = undefined;
}

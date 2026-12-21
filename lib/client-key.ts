import { ipKey } from "./rate-limit";

/**
 * Clé de limitation d’un client. En production, Caddy remplace X-Forwarded-For
 * par l’IP réelle (aucun proxy de confiance déclaré) : l’en-tête n’est donc pas
 * falsifiable. Sans reverse proxy devant Next.js, ce ne serait plus le cas.
 */
export function clientKey(req: { headers: Headers }): string {
  const forwarded = req.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
  return `brief:${ipKey(ip)}`;
}

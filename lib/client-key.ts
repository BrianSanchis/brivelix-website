import { ipKey } from "./rate-limit";

/**
 * Clé de limitation d’un client. Sur Vercel, X-Forwarded-For est réécrit par la
 * plateforme avec l’IP réelle du client : l’en-tête n’est donc pas falsifiable.
 * Sans proxy de confiance devant Next.js, ce ne serait plus le cas.
 */
export function clientKey(req: { headers: Headers }): string {
  const forwarded = req.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
  return `brief:${ipKey(ip)}`;
}

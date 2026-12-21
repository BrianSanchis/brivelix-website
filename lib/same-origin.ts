/**
 * Vérifie qu’une requête vient bien du site lui-même (protection CSRF).
 * On compare l’hôte de l’en-tête Origin à l’hôte demandé (Host, ou X-Forwarded-Host
 * derrière un reverse proxy comme celui de Vercel). `req.nextUrl.origin` ne convient pas :
 * Next.js le normalise (localhost en dev, adresse interne du conteneur en prod).
 */
export function isSameOrigin(origin: string | null, host: string | null): boolean {
  if (!origin) return true; // Navigateurs anciens / requêtes same-origin sans Origin.
  if (!host) return false;
  try {
    return new URL(origin).host.toLowerCase() === host.split(",")[0]!.trim().toLowerCase();
  } catch {
    return false;
  }
}

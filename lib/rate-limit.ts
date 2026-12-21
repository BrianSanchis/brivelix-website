/**
 * Rate limiting par clé (IP).
 *
 * Par défaut : stockage en mémoire. Suffisant en production avec un seul
 * conteneur (cas du déploiement Hetzner) ; remis à zéro à chaque redémarrage.
 * Avec plusieurs instances, branchez un store partagé (Redis, Upstash…) en
 * implémentant `RateLimiter` puis en l’exportant depuis `getRateLimiter()`.
 * Voir README.
 */
export type RateLimitResult = { success: boolean; remaining: number; resetAt: number };

export interface RateLimiter {
  limit(key: string): Promise<RateLimitResult>;
}

export const RATE_LIMIT = { max: 5, windowMs: 10 * 60 * 1000 } as const;

class MemoryRateLimiter implements RateLimiter {
  private hits = new Map<string, number[]>();

  constructor(
    private max: number,
    private windowMs: number,
  ) {}

  async limit(key: string): Promise<RateLimitResult> {
    const now = Date.now();
    const recent = (this.hits.get(key) ?? []).filter((t) => now - t < this.windowMs);
    const success = recent.length < this.max;
    if (success) recent.push(now);
    this.hits.set(key, recent);

    // Nettoyage opportuniste pour éviter une croissance infinie de la Map.
    if (this.hits.size > 5000) {
      for (const [k, v] of this.hits) {
        if (v.every((t) => now - t >= this.windowMs)) this.hits.delete(k);
      }
    }

    return {
      success,
      remaining: Math.max(0, this.max - recent.length),
      resetAt: (recent[0] ?? now) + this.windowMs,
    };
  }
}

let limiter: RateLimiter | undefined;

export function getRateLimiter(): RateLimiter {
  // Exemple Upstash (après `npm i @upstash/ratelimit @upstash/redis`) :
  //   if (process.env.UPSTASH_REDIS_REST_URL) return new UpstashRateLimiter(...)
  limiter ??= new MemoryRateLimiter(RATE_LIMIT.max, RATE_LIMIT.windowMs);
  return limiter;
}

/**
 * Rate limiting par clé (IP).
 *
 * Par défaut : stockage en mémoire, propre à chaque instance et remis à zéro à
 * chaque redémarrage. Sur Vercel (plusieurs instances, démarrages à froid), ces
 * limites sont donc indicatives : branchez un store partagé (Upstash Redis…) en
 * implémentant `RateLimiter` puis en l’exportant depuis `getRateLimiters()`.
 * Voir README.
 */
export type RateLimitResult = { success: boolean; remaining: number; resetAt: number };

export interface RateLimiter {
  /** Compte une tentative pour `key` et indique si elle est autorisée. */
  limit(key: string): Promise<RateLimitResult>;
  /** Annule la dernière tentative comptée (ex. : échec d’envoi côté serveur). */
  release(key: string): Promise<void>;
}

/** Envois valides par client : seuls les briefs réellement transmis comptent. */
export const RATE_LIMIT = { max: 5, windowMs: 10 * 60 * 1000 } as const;
/** Requêtes de toute nature par client, avant lecture du corps (anti-martelage). */
export const REQUEST_LIMIT = { max: 30, windowMs: 10 * 60 * 1000 } as const;
/** Plafond global d’envois, tous clients confondus (protège la boîte et le quota Resend). */
export const GLOBAL_LIMIT = { max: 50, windowMs: 60 * 60 * 1000 } as const;

/** Nombre maximal de clés suivies : au-delà, les moins récemment vues sont oubliées. */
const MAX_KEYS = 10_000;

export class MemoryRateLimiter implements RateLimiter {
  private hits = new Map<string, number[]>();

  constructor(
    private max: number,
    private windowMs: number,
    private maxKeys = MAX_KEYS,
  ) {}

  async limit(key: string): Promise<RateLimitResult> {
    const now = Date.now();
    const recent = (this.hits.get(key) ?? []).filter((t) => now - t < this.windowMs);
    const success = recent.length < this.max;
    if (success) recent.push(now);

    // La Map garde l’ordre d’insertion : en réinsérant la clé, les clés les
    // moins récemment vues restent en tête et partent en premier (LRU en O(1)).
    this.hits.delete(key);
    this.hits.set(key, recent);
    while (this.hits.size > this.maxKeys) {
      this.hits.delete(this.hits.keys().next().value!);
    }

    return {
      success,
      remaining: Math.max(0, this.max - recent.length),
      resetAt: (recent[0] ?? now) + this.windowMs,
    };
  }

  async release(key: string): Promise<void> {
    this.hits.get(key)?.pop();
  }

  /** Nombre de clés suivies (tests). */
  get size(): number {
    return this.hits.size;
  }
}

/**
 * Clé de limitation d’une adresse IP. En IPv6, un client dispose en général
 * d’un /64 entier : on limite donc par préfixe /64, sinon il suffirait de
 * changer d’adresse à chaque requête.
 */
export function ipKey(ip: string): string {
  const addr = ip
    .trim()
    .toLowerCase()
    .replace(/^\[|\]$/g, "")
    .split("%")[0]!;
  if (!addr.includes(":")) return addr;
  if (addr.startsWith("::ffff:") && addr.includes(".")) return addr.slice(7); // IPv4 mappée
  const [head = "", tail = ""] = addr.split("::");
  const left = head ? head.split(":") : [];
  const right = tail ? tail.split(":") : [];
  const missing = addr.includes("::") ? Math.max(0, 8 - left.length - right.length) : 0;
  const groups = [...left, ...Array<string>(missing).fill("0"), ...right];
  const prefix = groups.slice(0, 4).map((g) => g.replace(/^0+(?=.)/, "") || "0");
  return `${prefix.join(":")}::/64`;
}

export type RateLimiters = { submit: RateLimiter; request: RateLimiter; global: RateLimiter };

let limiters: RateLimiters | undefined;

export function getRateLimiters(): RateLimiters {
  // Exemple Upstash (après `npm i @upstash/ratelimit @upstash/redis`) :
  //   if (process.env.UPSTASH_REDIS_REST_URL) return { submit: new UpstashRateLimiter(...), ... }
  limiters ??= {
    submit: new MemoryRateLimiter(RATE_LIMIT.max, RATE_LIMIT.windowMs),
    request: new MemoryRateLimiter(REQUEST_LIMIT.max, REQUEST_LIMIT.windowMs),
    global: new MemoryRateLimiter(GLOBAL_LIMIT.max, GLOBAL_LIMIT.windowMs),
  };
  return limiters;
}

/** Réinitialise les limiteurs (tests uniquement). */
export function resetRateLimiters(): void {
  limiters = undefined;
}

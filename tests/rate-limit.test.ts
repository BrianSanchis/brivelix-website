import { afterEach, describe, expect, it, vi } from "vitest";
import { ipKey, MemoryRateLimiter, RATE_LIMIT } from "@/lib/rate-limit";

afterEach(() => vi.useRealTimers());

describe("rate limiter en mémoire", () => {
  it(`bloque au-delà de ${RATE_LIMIT.max} requêtes puis se libère après la fenêtre`, async () => {
    vi.useFakeTimers();
    const limiter = new MemoryRateLimiter(RATE_LIMIT.max, RATE_LIMIT.windowMs);
    const key = "ip-1";

    for (let i = 0; i < RATE_LIMIT.max; i++) {
      expect((await limiter.limit(key)).success).toBe(true);
    }
    const blocked = await limiter.limit(key);
    expect(blocked.success).toBe(false);
    expect(blocked.resetAt).toBe(Date.now() + RATE_LIMIT.windowMs);
    expect((await limiter.limit("autre-ip")).success).toBe(true);

    vi.advanceTimersByTime(RATE_LIMIT.windowMs + 1);
    expect((await limiter.limit(key)).success).toBe(true);
  });

  it("annule la dernière tentative avec release", async () => {
    const limiter = new MemoryRateLimiter(1, 60_000);
    expect((await limiter.limit("k")).success).toBe(true);
    await limiter.release("k");
    expect((await limiter.limit("k")).success).toBe(true);
    expect((await limiter.limit("k")).success).toBe(false);
  });

  it("oublie les clés les moins récemment vues au-delà du plafond", async () => {
    const limiter = new MemoryRateLimiter(1, 60_000, 3);
    for (const k of ["a", "b", "c"]) await limiter.limit(k);
    await limiter.limit("a"); // « a » redevient la plus récente
    await limiter.limit("d"); // « b » est évincée
    expect(limiter.size).toBe(3);
    expect((await limiter.limit("b")).success).toBe(true);
    expect((await limiter.limit("a")).success).toBe(false);
  });
});

describe("ipKey", () => {
  it("garde les IPv4 telles quelles", () => {
    expect(ipKey(" 203.0.113.7 ")).toBe("203.0.113.7");
    expect(ipKey("::ffff:203.0.113.7")).toBe("203.0.113.7");
  });

  it("ramène une IPv6 à son préfixe /64", () => {
    expect(ipKey("2001:db8:1:2::1")).toBe("2001:db8:1:2::/64");
    expect(ipKey("2001:0DB8:0001:0002:aaaa:bbbb:cccc:dddd")).toBe("2001:db8:1:2::/64");
    expect(ipKey("[2001:db8::1]")).toBe("2001:db8:0:0::/64");
    expect(ipKey("fe80::1%eth0")).toBe("fe80:0:0:0::/64");
  });
});

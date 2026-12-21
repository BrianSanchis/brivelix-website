import { afterEach, describe, expect, it, vi } from "vitest";
import { getRateLimiter, RATE_LIMIT } from "@/lib/rate-limit";

afterEach(() => vi.useRealTimers());

describe("rate limiter en mémoire", () => {
  it(`bloque au-delà de ${RATE_LIMIT.max} requêtes puis se libère après la fenêtre`, async () => {
    vi.useFakeTimers();
    const limiter = getRateLimiter();
    const key = `test-${Math.random()}`;

    for (let i = 0; i < RATE_LIMIT.max; i++) {
      expect((await limiter.limit(key)).success).toBe(true);
    }
    expect((await limiter.limit(key)).success).toBe(false);
    expect((await limiter.limit("autre-ip")).success).toBe(true);

    vi.advanceTimersByTime(RATE_LIMIT.windowMs + 1);
    expect((await limiter.limit(key)).success).toBe(true);
  });
});

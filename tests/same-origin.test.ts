import { describe, expect, it } from "vitest";
import { isSameOrigin } from "@/lib/same-origin";

describe("isSameOrigin", () => {
  it("accepte le même hôte, quel que soit le schéma (proxy HTTPS → HTTP)", () => {
    expect(isSameOrigin("https://brivelix.fr", "brivelix.fr")).toBe(true);
    expect(isSameOrigin("http://192.168.1.10:3000", "192.168.1.10:3000")).toBe(true);
  });

  it("accepte une requête sans en-tête Origin", () => {
    expect(isSameOrigin(null, "brivelix.fr")).toBe(true);
  });

  it("refuse un autre site, un port différent ou une origine invalide", () => {
    expect(isSameOrigin("https://evil.example", "brivelix.fr")).toBe(false);
    expect(isSameOrigin("http://localhost:4000", "localhost:3000")).toBe(false);
    expect(isSameOrigin("null", "brivelix.fr")).toBe(false);
    expect(isSameOrigin("https://brivelix.fr", null)).toBe(false);
  });
});

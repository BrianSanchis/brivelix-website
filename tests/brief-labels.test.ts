import { describe, expect, it } from "vitest";
import { briefSteps } from "@/content/brief";
import { briefToSections, firstName } from "@/lib/brief-labels";
import { emptyAnswers } from "@/lib/brief-schema";

describe("briefToSections", () => {
  it("produit une section par étape avec des libellés lisibles", () => {
    const sections = briefToSections({ ...emptyAnswers(), projectTypes: ["saas", "cloud"] });
    expect(sections).toHaveLength(briefSteps.length);
    const type = sections.find((s) => s.title === "Type de projet");
    expect(type?.rows[0].value).toBe("SaaS sur mesure, Cloud & DevOps");
  });

  it("affiche un tiret pour les réponses vides", () => {
    const vous = briefToSections(emptyAnswers())[0];
    expect(vous.rows.every((r) => r.value === "—")).toBe(true);
  });
});

describe("firstName", () => {
  it("extrait le premier mot du nom", () => {
    expect(firstName({ name: "  Brian Sanchis " })).toBe("Brian");
    expect(firstName({ name: "" })).toBe("");
  });
});

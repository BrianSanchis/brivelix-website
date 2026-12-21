import { describe, expect, it } from "vitest";
import { briefSteps } from "@/content/brief";
import { restoreDraft, toggleChoice } from "@/lib/brief-draft";

const group = (name: string) => {
  const g = briefSteps.find((s) => s.choice?.name === name)?.choice;
  if (!g) throw new Error(`groupe ${name} introuvable`);
  return g;
};

describe("toggleChoice", () => {
  it("remplace la valeur d’un choix unique", () => {
    expect(toggleChoice(group("stage"), "idea", "live")).toBe("live");
  });

  it("ajoute puis retire une option d’un choix multiple", () => {
    const g = group("features");
    expect(toggleChoice(g, ["auth"], "api")).toEqual(["auth", "api"]);
    expect(toggleChoice(g, ["auth", "api"], "auth")).toEqual(["api"]);
  });

  it("rend l’option « Aucune » exclusive dans les deux sens", () => {
    const g = group("features");
    expect(toggleChoice(g, ["auth", "api"], "none")).toEqual(["none"]);
    expect(toggleChoice(g, ["none"], "auth")).toEqual(["auth"]);
  });
});

describe("restoreDraft", () => {
  it("ignore un brouillon absent ou corrompu", () => {
    expect(restoreDraft(null)).toBeNull();
    expect(restoreDraft("{pas du json")).toBeNull();
    expect(restoreDraft("null")).toBeNull();
  });

  it("conserve le jeton anti-robot d’origine", () => {
    expect(restoreDraft(JSON.stringify({ token: "123.abc" }))?.token).toBe("123.abc");
  });

  it("ignore un jeton absent ou invalide", () => {
    for (const token of [undefined, 42, "x".repeat(201)]) {
      expect(restoreDraft(JSON.stringify({ token }))?.token).toBeNull();
    }
  });

  it("ignore les clés inconnues et les types inattendus", () => {
    const draft = restoreDraft(
      JSON.stringify({ answers: { name: 42, email: "a@b.fr", hack: "x", projectTypes: [1] } }),
    );
    expect(draft?.answers.name).toBe("");
    expect(draft?.answers.email).toBe("a@b.fr");
    expect(draft?.answers.projectTypes).toEqual([]);
    expect(draft?.answers).not.toHaveProperty("hack");
  });

  it("ramène l’étape à la première étape invalide", () => {
    const draft = restoreDraft(JSON.stringify({ step: briefSteps.length, answers: {} }));
    expect(draft?.step).toBe(0);
    expect(restoreDraft(JSON.stringify({ step: 99 }))?.step).toBe(0);
  });
});

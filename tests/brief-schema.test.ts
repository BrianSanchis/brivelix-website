import { describe, expect, it } from "vitest";
import { briefSteps } from "@/content/brief";
import {
  answersSchema,
  briefRequestSchema,
  choiceError,
  emptyAnswers,
  fieldError,
  stepSchemas,
  type Answers,
} from "@/lib/brief-schema";

const field = (name: string) => {
  const f = briefSteps.flatMap((s) => s.fields ?? []).find((x) => x.name === name);
  if (!f) throw new Error(`champ ${name} introuvable`);
  return f;
};
const group = (name: string) => {
  const g = briefSteps.find((s) => s.choice?.name === name)?.choice;
  if (!g) throw new Error(`groupe ${name} introuvable`);
  return g;
};

function validAnswers(): Answers {
  return {
    ...emptyAnswers(),
    structure: "startup",
    name: "Brian Test",
    email: "brian@example.com",
    projectTypes: ["saas"],
    stage: "idea",
    description: "Une application de planification pour techniciens terrain.",
    features: ["dashboard"],
    constraints: ["none"],
    budget: "unknown",
    timeline: "asap",
  };
}

describe("fieldError", () => {
  it("exige les champs obligatoires avec un message précis", () => {
    expect(fieldError(field("name"), "  ")).toBe("Complétez le champ «\u00A0Nom et prénom\u00A0».");
  });

  it("accepte un champ facultatif vide", () => {
    expect(fieldError(field("company"), "")).toBeNull();
  });

  it("vérifie la longueur minimale de la description", () => {
    expect(fieldError(field("description"), "trop court")).toMatch(/au moins 30/);
  });

  it("valide les formats e-mail, URL et téléphone", () => {
    expect(fieldError(field("email"), "pas-un-email")).toMatch(/e-mail valide/);
    expect(fieldError(field("email"), "a@b.fr")).toBeNull();
    expect(fieldError(field("email"), "x<a@b.co>")).not.toBeNull();
    expect(fieldError(field("email"), "a@b.co,c@d.fr")).not.toBeNull();
    expect(fieldError(field("existingUrl"), "monsite.fr")).toBeNull();
    expect(fieldError(field("existingUrl"), "javascript:alert(1)")).toMatch(/adresse web/);
    expect(fieldError(field("phone"), "+33 6 12 34 56 78")).toBeNull();
    expect(fieldError(field("phone"), "abc")).toMatch(/numéro valide/);
  });

  it("refuse les valeurs trop longues", () => {
    expect(fieldError(field("name"), "x".repeat(101))).toMatch(/dépasser 100/);
  });
});

describe("choiceError", () => {
  it("exige au moins un choix", () => {
    expect(choiceError(group("projectTypes"), [])).toMatch(/au moins une option/);
    expect(choiceError(group("stage"), "")).toMatch(/Choisissez une option/);
  });

  it("refuse les identifiants inconnus et les doublons", () => {
    expect(choiceError(group("features"), ["hack"])).not.toBeNull();
    expect(choiceError(group("features"), ["auth", "auth"])).not.toBeNull();
  });

  it("refuse l’option exclusive combinée à une autre", () => {
    expect(choiceError(group("constraints"), ["none"])).toBeNull();
    expect(choiceError(group("constraints"), ["none", "sso"])).not.toBeNull();
    expect(choiceError(group("features"), ["none"])).toBeNull();
    expect(choiceError(group("features"), ["none", "auth"])).not.toBeNull();
  });

  it("accepte un budget connu et refuse le reste", () => {
    expect(choiceError(group("budget"), "b2")).toBeNull();
    expect(choiceError(group("budget"), "b9")).not.toBeNull();
    expect(choiceError(group("budget"), ["b1", "b2"])).not.toBeNull();
  });

  it("refuse plusieurs valeurs pour un choix unique", () => {
    expect(choiceError(group("stage"), ["idea", "live"])).toMatch(/Choisissez une option/);
  });
});

describe("schémas", () => {
  it("valide un brief complet et supprime les espaces superflus", () => {
    const result = answersSchema.safeParse({ ...validAnswers(), name: "  Brian Test  " });
    expect(result.success).toBe(true);
    expect(result.success && result.data.name).toBe("Brian Test");
  });

  it("valide chaque étape indépendamment", () => {
    const a = validAnswers();
    briefSteps.forEach((step, i) => {
      const keys = [step.choice?.name, ...(step.fields ?? []).map((f) => f.name)].filter(Boolean);
      const subset = Object.fromEntries(keys.map((k) => [k, a[k as string]]));
      expect(stepSchemas[i].safeParse(subset).success).toBe(true);
    });
  });

  it("exige le consentement dans la requête", () => {
    const base = { answers: validAnswers(), token: "1.x" };
    expect(briefRequestSchema.safeParse({ ...base, consent: false }).success).toBe(false);
    expect(briefRequestSchema.safeParse({ ...base, consent: true }).success).toBe(true);
  });

  it("refuse un brief sans champ obligatoire ou sans jeton", () => {
    const sansEmail: Answers = validAnswers();
    delete sansEmail.email;
    const base = { consent: true, token: "1.x" };
    expect(briefRequestSchema.safeParse({ ...base, answers: sansEmail }).success).toBe(false);
    expect(briefRequestSchema.safeParse({ consent: true, answers: validAnswers() }).success).toBe(
      false,
    );
  });
});

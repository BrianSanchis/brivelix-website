import { briefSteps, type ChoiceGroup } from "@/content/brief";
import { emptyAnswers, firstInvalidStep, type Answers } from "./brief-rules";

/**
 * Logique pure du questionnaire côté navigateur, isolée pour être testée :
 * sélection d’une option et restauration du brouillon enregistré.
 */

const RECAP_INDEX = briefSteps.length;

/** Nouvelle valeur d’un groupe de choix après un clic sur l’option `id`. */
export function toggleChoice(
  group: ChoiceGroup,
  current: string | string[],
  id: string,
): string | string[] {
  if (!group.multiple) return id;
  const list = Array.isArray(current) ? current : [];
  if (list.includes(id)) return list.filter((x) => x !== id);
  const isExclusive = group.options.find((o) => o.id === id)?.exclusive;
  if (isExclusive) return [id];
  const exclusiveIds = group.options.filter((o) => o.exclusive).map((o) => o.id);
  return [...list.filter((x) => !exclusiveIds.includes(x)), id];
}

export type Draft = { answers: Answers; step: number; consent: boolean; token: string | null };

/**
 * Relit un brouillon enregistré. Ignore les clés inconnues et les types
 * inattendus, et ramène l’étape à la première étape encore invalide.
 * Retourne `null` si rien n’est exploitable.
 */
export function restoreDraft(raw: string | null): Draft | null {
  if (!raw) return null;
  let data: {
    answers?: Record<string, unknown>;
    step?: unknown;
    consent?: unknown;
    token?: unknown;
  };
  try {
    data = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!data || typeof data !== "object") return null;

  const answers = emptyAnswers();
  for (const key of Object.keys(answers)) {
    const v = data.answers?.[key];
    if (Array.isArray(answers[key])) {
      if (Array.isArray(v) && v.every((x) => typeof x === "string")) answers[key] = v;
    } else if (typeof v === "string") {
      answers[key] = v;
    }
  }

  let step = Math.min(Math.max(0, Math.trunc(Number(data.step)) || 0), RECAP_INDEX);
  const invalid = firstInvalidStep(answers, step);
  if (invalid !== -1) step = invalid;

  // Le jeton anti-robot d’origine est conservé : sinon, un envoi juste après un
  // rechargement serait pris pour un robot (jeton trop récent) et ignoré.
  const token = typeof data.token === "string" && data.token.length <= 200 ? data.token : null;

  return { answers, step, consent: data.consent === true, token };
}

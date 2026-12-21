import {
  briefCopy,
  briefSteps,
  type BriefStep,
  type ChoiceGroup,
  type Field,
} from "@/content/brief";

/**
 * Règles de validation du questionnaire, sans dépendance : utilisées telles
 * quelles dans le navigateur, et enveloppées dans des schémas zod côté serveur
 * (`brief-schema.ts`).
 */

export type Answers = Record<string, string | string[]>;

/** Délai minimal entre le début du questionnaire et l’envoi (anti-robot). */
export const MIN_FILL_TIME_MS = 3000;

const E = briefCopy.errors;
// Exclut les caractères qui feraient lire l’adresse comme « Nom <adresse> » dans un en-tête.
const EMAIL_RE = /^[^\s@<>",;()[\]\\]+@[^\s@<>",;()[\]\\]+\.[^\s@<>",;()[\]\\]{2,}$/;
const URL_RE = /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(:\d+)?(\/\S*)?$/i;
const TEL_RE = /^\+?[0-9 ().-]{6,30}$/;

export function fieldError(f: Field, value: string): string | null {
  const v = value.trim();
  if (!v) return f.required ? E.required(f.label) : null;
  if (f.minLength && v.length < f.minLength) return E.min(f.label, f.minLength);
  if (v.length > f.maxLength) return E.max(f.label, f.maxLength);
  if (f.type === "email" && !EMAIL_RE.test(v)) return E.email(f.label);
  if (f.type === "url" && !URL_RE.test(v)) return E.url(f.label);
  if (f.type === "tel" && !TEL_RE.test(v)) return E.tel(f.label);
  return null;
}

export function choiceError(g: ChoiceGroup, value: string | string[]): string | null {
  const ids = g.options.map((o) => o.id);
  const list = Array.isArray(value) ? value : value ? [value] : [];
  if (list.length === 0) {
    if (g.required === false) return null;
    return g.multiple ? E.pickMany(g.legend) : E.pickOne(g.legend);
  }
  if (!g.multiple && list.length > 1) return E.pickOne(g.legend);
  if (list.some((id) => !ids.includes(id)) || new Set(list).size !== list.length) {
    return E.pickMany(g.legend);
  }
  const exclusive = g.options.filter((o) => o.exclusive).map((o) => o.id);
  if (list.length > 1 && list.some((id) => exclusive.includes(id))) return E.pickMany(g.legend);
  return null;
}

/** Noms des réponses d’une étape, dans l’ordre d’affichage. */
export function stepKeys(step: BriefStep): string[] {
  return [...(step.choice ? [step.choice.name] : []), ...(step.fields ?? []).map((f) => f.name)];
}

/** Erreurs d’une étape (vide si l’étape est valide). */
export function stepErrors(index: number, answers: Answers): Record<string, string> {
  const step = briefSteps[index];
  const errs: Record<string, string> = {};
  if (step.choice) {
    const msg = choiceError(
      step.choice,
      answers[step.choice.name] ?? (step.choice.multiple ? [] : ""),
    );
    if (msg) errs[step.choice.name] = msg;
  }
  for (const f of step.fields ?? []) {
    const v = answers[f.name];
    const msg = fieldError(f, typeof v === "string" ? v : "");
    if (msg) errs[f.name] = msg;
  }
  return errs;
}

/** Index de la première étape invalide parmi les `upTo` premières, ou -1. */
export function firstInvalidStep(answers: Answers, upTo = briefSteps.length): number {
  for (let i = 0; i < Math.min(upTo, briefSteps.length); i++) {
    if (Object.keys(stepErrors(i, answers)).length > 0) return i;
  }
  return -1;
}

/** Réponses prêtes à l’envoi : textes sans espaces superflus. */
export function normalizeAnswers(answers: Answers): Answers {
  return Object.fromEntries(
    Object.entries(answers).map(([k, v]) => [k, typeof v === "string" ? v.trim() : v]),
  );
}

/** Valeurs initiales vides pour chaque question. */
export function emptyAnswers(): Answers {
  const a: Answers = {};
  for (const s of briefSteps) {
    if (s.choice) a[s.choice.name] = s.choice.multiple ? [] : "";
    for (const f of s.fields ?? []) a[f.name] = "";
  }
  return a;
}

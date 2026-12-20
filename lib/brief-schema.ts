import { z } from "zod";
import {
  briefCopy,
  briefSteps,
  type BriefStep,
  type ChoiceGroup,
  type Field,
} from "@/content/brief";

/**
 * Schémas zod générés à partir de `content/brief.ts`, partagés entre le
 * navigateur (validation étape par étape) et la route API (validation finale).
 */

export type Answers = Record<string, string | string[]>;

/** Délai minimal entre l’affichage du formulaire et l’envoi (anti-bot). */
export const MIN_FILL_TIME_MS = 3000;

const E = briefCopy.errors;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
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

const fieldSchema = (f: Field) =>
  z.preprocess(
    (v) => (v === undefined || v === null ? "" : v),
    z
      .string()
      .max(f.maxLength + 50)
      .transform((v) => v.trim())
      .superRefine((v, ctx) => {
        const msg = fieldError(f, v);
        if (msg) ctx.addIssue({ code: "custom", message: msg });
      }),
  );

const choiceSchema = (g: ChoiceGroup) => {
  const base = g.multiple ? z.array(z.string().max(60)).max(g.options.length) : z.string().max(60);
  return z.preprocess(
    (v) => (v === undefined || v === null ? (g.multiple ? [] : "") : v),
    base.superRefine((v, ctx) => {
      const msg = choiceError(g, v);
      if (msg) ctx.addIssue({ code: "custom", message: msg });
    }),
  );
};

export function stepShape(step: BriefStep) {
  const shape: Record<string, z.ZodType<string | string[]>> = {};
  if (step.choice) shape[step.choice.name] = choiceSchema(step.choice);
  for (const f of step.fields ?? []) shape[f.name] = fieldSchema(f);
  return shape;
}

export const stepSchemas = briefSteps.map((s) => z.object(stepShape(s)));

export const answersSchema = z.object(
  Object.assign({}, ...briefSteps.map(stepShape)),
) as z.ZodType<Answers>;

export const consentSchema = z.literal(true, { error: E.consent });

/** Enveloppe envoyée à l’API. */
export const briefRequestSchema = z.object({
  answers: answersSchema,
  consent: consentSchema,
  /** Honeypot : doit rester vide. */
  website: z.string().max(200).optional().default(""),
  /** Horodatage (ms) de l’affichage du formulaire. */
  startedAt: z.number().int().positive(),
});

/** Valeurs initiales vides pour chaque question. */
export function emptyAnswers(): Answers {
  const a: Answers = {};
  for (const s of briefSteps) {
    if (s.choice) a[s.choice.name] = s.choice.multiple ? [] : "";
    for (const f of s.fields ?? []) a[f.name] = "";
  }
  return a;
}

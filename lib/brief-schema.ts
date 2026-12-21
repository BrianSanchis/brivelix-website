import { z } from "zod";
import {
  briefCopy,
  briefSteps,
  type BriefStep,
  type ChoiceGroup,
  type Field,
} from "@/content/brief";
import { choiceError, fieldError } from "./brief-rules";

/**
 * Schémas zod générés à partir de `content/brief.ts`, pour la validation finale
 * côté serveur (route API). Le navigateur valide avec `brief-rules.ts`, sans zod,
 * pour ne pas embarquer la bibliothèque : les règles sont les mêmes.
 */

export {
  choiceError,
  emptyAnswers,
  fieldError,
  MIN_FILL_TIME_MS,
  type Answers,
} from "./brief-rules";
import type { Answers } from "./brief-rules";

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

export const consentSchema = z.literal(true, { error: briefCopy.errors.consent });

/** Enveloppe envoyée à l’API. */
export const briefRequestSchema = z.object({
  answers: answersSchema,
  consent: consentSchema,
  /** Honeypot : doit rester vide. */
  website: z.string().max(200).optional().default(""),
  /** Jeton anti-robot signé par le serveur (GET /api/brief/token). */
  token: z.string().max(200),
});

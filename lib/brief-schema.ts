import { z } from "zod";
import { budgets, features, projectTypes, stages, timelines } from "@/content/brief";

const ids = <T extends readonly { id: string }[]>(list: T) =>
  list.map((o) => o.id) as [T[number]["id"], ...T[number]["id"][]];

export const LIMITS = {
  description: { min: 20, max: 3000 },
  name: 100,
  company: 120,
  email: 200,
} as const;

/** Délai minimal entre l’affichage du formulaire et l’envoi (anti-bot). */
export const MIN_FILL_TIME_MS = 3000;

export const stepSchemas = {
  projectTypes: z
    .array(z.enum(ids(projectTypes)))
    .min(1)
    .max(projectTypes.length),
  stage: z.enum(ids(stages)),
  features: z
    .array(z.enum(ids(features)))
    .min(1)
    .max(features.length),
  budget: z.enum(ids(budgets)),
  timeline: z.enum(ids(timelines)),
  description: z
    .string()
    .trim()
    .min(
      LIMITS.description.min,
      `Décrivez votre projet en au moins ${LIMITS.description.min} caractères.`,
    )
    .max(LIMITS.description.max, `${LIMITS.description.max} caractères maximum.`),
  name: z
    .string()
    .trim()
    .min(1, "Indiquez votre nom.")
    .max(LIMITS.name, `${LIMITS.name} caractères maximum.`),
  company: z.string().trim().max(LIMITS.company, `${LIMITS.company} caractères maximum.`),
  email: z
    .email("Indiquez un email valide.")
    .trim()
    .max(LIMITS.email, `${LIMITS.email} caractères maximum.`),
};

export const briefSchema = z.object({
  ...stepSchemas,
  company: stepSchemas.company.optional().default(""),
});

export type Brief = z.infer<typeof briefSchema>;

/** Enveloppe envoyée à l’API : brief + champs anti-spam. */
export const briefRequestSchema = z.object({
  brief: briefSchema,
  /** Honeypot : doit rester vide. */
  website: z.string().max(200).optional().default(""),
  /** Horodatage (ms) de l’affichage du formulaire. */
  startedAt: z.number().int().positive(),
});

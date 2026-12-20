import { briefCopy, briefSteps } from "@/content/brief";
import type { Answers } from "./brief-schema";

export type RecapSection = {
  stepIndex: number;
  title: string;
  rows: { label: string; value: string }[];
};

/** Regroupe les réponses par étape, avec des libellés lisibles (récapitulatif + email). */
export function briefToSections(answers: Answers): RecapSection[] {
  return briefSteps.map((step, stepIndex) => {
    const rows: RecapSection["rows"] = [];
    if (step.choice) {
      const raw = answers[step.choice.name];
      const ids = Array.isArray(raw) ? raw : raw ? [raw] : [];
      const labels = ids.map((id) => step.choice!.options.find((o) => o.id === id)?.label ?? id);
      rows.push({ label: step.choice.legend, value: labels.join(", ") || briefCopy.recap.empty });
    }
    for (const f of step.fields ?? []) {
      const v = answers[f.name];
      rows.push({
        label: f.label,
        value: (typeof v === "string" && v.trim()) || briefCopy.recap.empty,
      });
    }
    return { stepIndex, title: step.recap, rows };
  });
}

export function firstName(answers: Answers): string {
  const name = answers.name;
  return typeof name === "string" ? (name.trim().split(/\s+/)[0] ?? "") : "";
}

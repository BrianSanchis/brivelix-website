import { budgets, features, projectTypes, stages, timelines, type Option } from "@/content/brief";
import type { Brief } from "./brief-schema";

const label = (list: readonly Option[], id: string) => list.find((o) => o.id === id)?.label ?? id;

/** Transforme un brief en paires libellé / valeur lisibles (email + récapitulatif). */
export function briefToRows(brief: Brief): { label: string; value: string }[] {
  return [
    {
      label: "Type de projet",
      value: brief.projectTypes.map((id) => label(projectTypes, id)).join(", "),
    },
    { label: "Avancement", value: label(stages, brief.stage) },
    { label: "Fonctionnalités", value: brief.features.map((id) => label(features, id)).join(", ") },
    { label: "Budget", value: label(budgets, brief.budget) },
    { label: "Calendrier", value: label(timelines, brief.timeline) },
    { label: "Nom", value: brief.name },
    { label: "Entreprise", value: brief.company || "—" },
    { label: "Email", value: brief.email },
    { label: "Description", value: brief.description },
  ];
}

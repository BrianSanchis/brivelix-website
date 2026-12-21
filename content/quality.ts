import type { IconName } from "@/components/ui/Icons";

export const qualitySection = {
  eyebrow: "Qualité de code",
  title: "Un code propre, mesuré à chaque commit.",
  text: "Chaque modification passe par une analyse SonarQube. Si la quality gate n’est pas verte, rien ne part en production. Vous recevez un code lisible, testé et maintenable, que n’importe quel développeur pourra reprendre.",
} as const;

export const qualityItems: { title: string; text: string; icon: IconName }[] = [
  {
    title: "Quality gate SonarQube",
    text: "Bugs, vulnérabilités et duplications bloquent la mise en production.",
    icon: "gauge",
  },
  {
    title: "Tests automatisés",
    text: "Chaque commit est testé avant d’être fusionné.",
    icon: "flask",
  },
  {
    title: "Revue de code",
    text: "Chaque modification est relue et analysée avant la mise en production.",
    icon: "review",
  },
  {
    title: "Dépendances surveillées",
    text: "Mises à jour et failles connues suivies en continu.",
    icon: "package",
  },
];

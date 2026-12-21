export const methodSection = {
  eyebrow: "Méthode",
  title: "De l’idée à la mise en production, en quatre étapes.",
} as const;

export const steps: { number: string; title: string; text: string }[] = [
  {
    number: "01",
    title: "Cadrage",
    text: "On comprend votre marché, vos utilisateurs et vos priorités pour définir le bon périmètre.",
  },
  {
    number: "02",
    title: "Design",
    text: "Parcours, maquettes et architecture technique validés avec vous avant d’écrire le code.",
  },
  {
    number: "03",
    title: "Développement",
    text: "Sprints courts, démos régulières, code testé et analysé par SonarQube, déployé en continu.",
  },
  {
    number: "04",
    title: "Lancement & suivi",
    text: "Mise en production, supervision et évolutions au rythme de votre croissance.",
  },
];

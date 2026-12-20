export const projectsSection = {
  eyebrow: "Projets",
  title: "Quelques produits que nous avons construits.",
  link: "Discuter du vôtre →",
} as const;

export type Project = {
  category: string;
  year: string;
  name: string;
  description: string;
  /** Capture dans /public (ex. "/projects/mon-projet.jpg"). Sans image : dégradé violet. */
  image?: string;
  imageAlt?: string;
};

export const projects: Project[] = [
  {
    category: "[CATÉGORIE]",
    year: "[ANNÉE]",
    name: "[NOM DU PROJET]",
    description: "[Une phrase sur le problème résolu et le résultat pour le client.]",
  },
  {
    category: "[CATÉGORIE]",
    year: "[ANNÉE]",
    name: "[NOM DU PROJET]",
    description: "[Une phrase sur le problème résolu et le résultat pour le client.]",
  },
  {
    category: "[CATÉGORIE]",
    year: "[ANNÉE]",
    name: "[NOM DU PROJET]",
    description: "[Une phrase sur le problème résolu et le résultat pour le client.]",
  },
];

export const projectsSection = {
  eyebrow: "Projets",
  title: "Un projet récent.",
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
  /** Dimensions réelles de la capture (évite le recadrage). */
  imageSize?: { width: number; height: number };
  /** Pastilles : périmètre ou technologies. */
  tags?: string[];
};

export const projects: Project[] = [
  {
    category: "Application bancaire",
    year: "2026",
    name: "ABAJ",
    description:
      "Interface d’une banque en ligne\u00A0: tableau de bord, comptes, virements, épargne et conversion de devises. Projet mené en équipe\u00A0: Brian Sanchis a réalisé le frontend, ainsi qu’une petite partie des microservices en Spring Boot.",
    image: "/projects/abaj.jpg",
    imageAlt:
      "Tableau de bord de l’application bancaire ABAJ\u00A0: solde total, graphique d’évolution et dernières opérations",
    imageSize: { width: 1912, height: 836 },
    tags: ["Frontend", "Microservices Spring Boot"],
  },
];

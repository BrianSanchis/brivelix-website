export type ServiceIcon = "screen" | "bolt" | "cloud" | "shield";

export const servicesSection = {
  eyebrow: "Services",
  title: "Tout ce qu’il faut pour lancer un SaaS solide.",
} as const;

export const services: { title: string; text: string; icon: ServiceIcon }[] = [
  {
    title: "SaaS sur-mesure",
    text: "Applications web multi-tenant, tableaux de bord, espaces clients et back-offices, pensés pour vos utilisateurs.",
    icon: "screen",
  },
  {
    title: "MVP & prototypage",
    text: "Valider votre idée vite : un produit utilisable en quelques semaines, prêt à montrer à vos premiers clients.",
    icon: "bolt",
  },
  {
    title: "Cloud & DevOps",
    text: "CI/CD, conteneurs, déploiements automatisés et monitoring pour livrer souvent, sans stress.",
    icon: "cloud",
  },
  {
    title: "Sécurité by design",
    text: "Authentification, gestion des accès, durcissement et revue de sécurité intégrés dès la conception.",
    icon: "shield",
  },
];

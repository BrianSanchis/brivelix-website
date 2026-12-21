/**
 * Textes généraux du site.
 * Typographie française : espace insécable ( ) avant ? ! : ; et apostrophes typographiques (’).
 */
export const site = {
  name: "Solvix",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://solvix.fr",
  title: "Solvix — Studio de développement SaaS à Lyon",
  description:
    "Solvix conçoit, code et fait grandir votre SaaS : applications web sur-mesure, MVP, cloud & DevOps et sécurité by design, pour startups et PME, depuis Lyon.",
  email: "[VOTRE EMAIL]",
  linkedin: "https://www.linkedin.com/in/brian-sanchis-641201206/",
  github: "[LIEN GITHUB]",
  responseDelay: "[DÉLAI DE RÉPONSE]",
} as const;

export const nav = [
  { label: "Services", href: "/#services" },
  { label: "Sécurité", href: "/#securite" },
  { label: "Méthode", href: "/#methode" },
  { label: "Tarifs", href: "/#tarifs" },
  { label: "Projets", href: "/#projets" },
  { label: "Stack", href: "/#stack" },
  { label: "Parcours", href: "/#parcours" },
] as const;

export const cta = {
  start: "Démarrer un projet",
} as const;

export const hero = {
  badge: "Studio de développement SaaS · Lyon",
  titleStart: "On conçoit, code et fait grandir ",
  titleHighlight: "votre SaaS.",
  text: "Solvix accompagne startups et PME de l’idée au produit en production : applications web sur-mesure, API robustes, infrastructure cloud et sécurité pensée dès la première ligne de code.",
  primary: "Parlons de votre projet",
  secondary: "Voir nos réalisations",
} as const;

export const security = {
  eyebrow: "Sécurité",
  titleStart: "Vos données, ",
  titleHighlight: "chiffrées",
  titleEnd: " de bout en bout.",
  text: "Chiffrement, gestion des accès et durcissement sont intégrés dès la conception de chaque SaaS que nous livrons.",
  cta: "Notre approche sécurité",
} as const;

export const contact = {
  title: "Un projet SaaS en tête ?",
  text: "Racontez-nous votre idée. On revient vers vous avec une première estimation et un plan de lancement.",
  cta: "Démarrer le questionnaire",
} as const;

/**
 * Textes généraux du site.
 * Typographie française : espace insécable ( ) avant ? ! : ; et apostrophes typographiques (’).
 */
export const site = {
  name: "Brivelix",
  // `||` et non `??` : une variable vide (SITE_URL absente en CI) ne doit pas casser le build.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://brivelix.fr",
  title: "Brivelix — Développement web et SaaS à Lyon",
  description:
    "Studio de développement web à Lyon\u00A0: SaaS sur mesure, sites vitrines et missions freelance. Sécurité dès la conception, hébergement en Europe.",
  email: "brian.sanchis@icloud.com",
  linkedin: "https://www.linkedin.com/in/brian-sanchis-641201206/",
  github: "https://github.com/BrianSanchis",
  responseDelay: "24\u00A0heures",
  /** Signature du pied de page. */
  tagline: "Développement web & SaaS · Lyon",
} as const;

export const nav = [
  { label: "Offres", href: "/#offres" },
  { label: "Sécurité", href: "/#securite" },
  { label: "Méthode", href: "/#methode" },
  { label: "Projets", href: "/#projets" },
  { label: "Stack", href: "/#stack" },
  { label: "Parcours", href: "/#parcours" },
] as const;

export const cta = {
  start: "Démarrer un projet",
} as const;

export const hero = {
  badge: "Studio de développement web & SaaS · Lyon",
  titleStart: "Nous concevons, codons et faisons grandir ",
  titleHighlight: "votre SaaS.",
  text: "Studio lyonnais fondé par Brian Sanchis, Brivelix accompagne startups, PME et indépendants de l’idée à la mise en ligne\u00A0: SaaS et applications web sur mesure, sites vitrines, API documentées et testées, hébergement en Europe et sécurité pensée dès la première ligne de code.",
  primary: "Démarrer un projet",
  secondary: "Voir le projet",
} as const;

export const security = {
  eyebrow: "Sécurité",
  titleStart: "Vos données, ",
  titleHighlight: "protégées",
  titleEnd: " à chaque étape.",
  text: "Chiffrement, gestion des accès et durcissement sont intégrés dès la conception de chaque projet.",
  cta: "Notre approche sécurité",
} as const;

export const contact = {
  title: "Un projet en tête\u00A0?",
  text: `Racontez-nous votre idée. Nous vous répondons sous ${site.responseDelay} avec une première estimation et un plan de lancement.`,
  cta: "Démarrer un projet",
} as const;

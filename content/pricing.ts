/** Tarifs indicatifs (HT). Modifiez librement textes, prix et inclusions. */
export const pricingSection = {
  eyebrow: "Offres & tarifs",
  title: "Ce que nous faisons, et combien ça coûte.",
  text: "Chaque projet est chiffré sur devis après un premier échange. Ces prix de départ vous donnent un ordre de grandeur.",
  included: {
    label: "Inclus dans chaque projet\u00A0:",
    items: [
      "Sécurité dès la conception",
      "Déploiement automatisé (CI/CD)",
      "Analyse SonarQube",
      "Hébergement en Europe",
      "Code source livré",
    ],
  },
  note: {
    strong: "Prix indicatifs.",
    text: " Le tarif final varie selon votre projet : périmètre, nombre de pages ou de fonctionnalités, intégrations et délais. Vous recevez un devis gratuit et détaillé après un premier échange.",
  },
  hosting: {
    title: "Hébergement & maintenance",
    price: "environ 300 €/an HT",
    scope: "sites vitrines et SaaS · offert pour les portfolios",
    text: "Hébergement en Europe chez Hetzner (Allemagne ou Finlande), nom de domaine, certificat HTTPS, mises à jour de sécurité et sauvegardes, pour que votre site reste en ligne et protégé.",
    link: { label: "En savoir plus →", href: "/securite#infrastructure" },
  },
  /** Mention de TVA selon votre statut (ex. « TVA non applicable, art. 293 B du CGI »). */
  vat: "[MENTION TVA]",
} as const;

export type Plan = {
  title: string;
  text: string;
  price: string;
  /** Unité affichée en petit après le prix, avant « HT » (ex. « / jour »). */
  unit?: string;
  features: string[];
  cta: { label: string; href: string };
  featured?: boolean;
  badge?: string;
};

export const plans: Plan[] = [
  {
    title: "Portfolio",
    text: "Une page élégante pour présenter votre parcours, vos projets et vos liens.",
    price: "50–100 €",
    features: [
      "One-page responsive",
      "Parcours, projets et compétences",
      "Liens LinkedIn, GitHub et CV",
      "Hébergement offert, nom de domaine en option",
    ],
    cta: { label: "Demander un devis", href: "/demarrer" },
  },
  {
    title: "Site vitrine",
    text: "Pour présenter votre activité avec un site rapide, sur-mesure et à votre image.",
    price: "500–1 000 €",
    features: [
      "Design sur-mesure, responsive",
      "Jusqu’à 5 pages ou one-page animé",
      "Formulaire de contact sécurisé",
      "SEO de base et mise en ligne",
    ],
    cta: { label: "Demander un devis", href: "/demarrer" },
  },
  {
    title: "SaaS sur-mesure",
    text: "Votre application web pensée pour vos utilisateurs, sécurisée dès la conception et prête à évoluer.",
    price: "dès 2 500 €",
    features: [
      "Cadrage et maquettes",
      "Comptes, rôles et authentification",
      "Tableaux de bord, API et intégrations",
      "Déploiement, monitoring et revue de sécurité",
    ],
    cta: { label: "Démarrer un projet", href: "/demarrer" },
    featured: true,
    badge: "Notre cœur de métier",
  },
  {
    title: "Aide au développement",
    text: "Vous avez déjà un projet ? J’interviens sur votre code pour débloquer, corriger ou faire avancer une fonctionnalité.",
    price: "dès 300 €",
    unit: "/ jour",
    features: [
      "Correction de bugs et dette technique",
      "Nouvelles fonctionnalités, front ou back",
      "Revue de code et bonnes pratiques de sécurité",
      "À la demi-journée ou à la journée, à distance",
    ],
    cta: { label: "Demander un devis", href: "/demarrer" },
  },
];

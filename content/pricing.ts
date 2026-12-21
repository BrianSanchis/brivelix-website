/** Tarifs indicatifs (TVA non applicable, micro-entreprise). Modifiez librement textes, prix et inclusions. */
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
    price: "environ 300\u00A0€/an",
    scope: "sites vitrines et SaaS · offert pour les portfolios",
    text: "Hébergement en Europe chez Hetzner (Allemagne ou Finlande), nom de domaine, certificat HTTPS, mises à jour de sécurité et sauvegardes, pour que votre site reste en ligne et protégé.",
    link: { label: "En savoir plus sur l’hébergement →", href: "/securite#infrastructure" },
  },
  /** Mention de TVA selon votre statut (franchise en base de TVA). */
  vat: "TVA non applicable, art.\u00A0293\u00A0B du CGI.",
} as const;

export type Plan = {
  title: string;
  text: string;
  price: string;
  /** Unité affichée en petit après le prix (ex. « / jour »). */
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
    price: "50 – 100\u00A0€",
    features: [
      "One-page responsive",
      "Parcours, projets et compétences",
      "Liens LinkedIn, GitHub et CV",
      "Hébergement offert, nom de domaine en option",
    ],
    cta: { label: "Demander un devis", href: "/demarrer?type=website" },
  },
  {
    title: "Site vitrine",
    text: "Pour présenter votre activité avec un site rapide, sur mesure et à votre image.",
    price: "500 – 1\u00A0000\u00A0€",
    features: [
      "Design sur mesure, responsive",
      "Jusqu’à 5 pages ou one-page animé",
      "Formulaire de contact sécurisé",
      "SEO de base et mise en ligne",
    ],
    cta: { label: "Demander un devis", href: "/demarrer?type=website" },
  },
  {
    title: "SaaS sur mesure",
    text: "Votre application web pensée pour vos utilisateurs, sécurisée dès la conception et prête à évoluer.",
    price: "dès 2\u00A0500\u00A0€",
    features: [
      "Cadrage et maquettes",
      "Comptes, rôles et authentification",
      "Tableaux de bord, API et intégrations",
      "Déploiement, monitoring et revue de sécurité",
    ],
    cta: { label: "Démarrer un projet", href: "/demarrer?type=saas" },
    featured: true,
    badge: "Notre cœur de métier",
  },
  {
    title: "Mission freelance",
    text: "Besoin d’un développeur en renfort\u00A0? Nous intervenons en freelance sur votre code pour débloquer, corriger ou livrer une fonctionnalité.",
    price: "TJM 300\u00A0€",
    features: [
      "Renfort ponctuel ou mission de plusieurs semaines",
      "Front et back\u00A0: TypeScript, Java, C#",
      "Revue de code et bonnes pratiques de sécurité",
      "À distance ou sur site à Lyon",
    ],
    cta: { label: "Nous contacter", href: "/demarrer?type=dev-help" },
  },
];

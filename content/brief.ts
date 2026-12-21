/**
 * Configuration complète du questionnaire « Démarrer un projet ».
 *
 * Pour ajouter / modifier une question, éditez `briefSteps` : la validation
 * (client ET serveur), l’affichage, le récapitulatif et l’email en découlent.
 * Les `name` (champs, groupes de choix) et `id` (options) servent de clés :
 * gardez-les uniques et stables. Les libellés peuvent changer librement.
 */

export type Option = { id: string; label: string; hint?: string; exclusive?: boolean };

export type ChoiceGroup = {
  name: string;
  legend: string;
  multiple: boolean;
  /** Au moins un choix requis (vrai par défaut). */
  required?: boolean;
  options: Option[];
};

export type FieldType = "text" | "email" | "tel" | "url" | "textarea";

export type Field = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  minLength?: number;
  maxLength: number;
  placeholder?: string;
  autoComplete?: string;
  rows?: number;
  /** Compteur de caractères sous le champ. */
  counter?: boolean;
};

export type BriefStep = {
  id: string;
  /** Nom court affiché à côté de « Étape X / N ». */
  short: string;
  title: string;
  help: string;
  /** Titre du bloc dans le récapitulatif et l’email. */
  recap: string;
  choice?: ChoiceGroup;
  fields?: Field[];
};

// « Vous » est en dernier : on parle du projet d’abord, l’identité ensuite (moins d’abandons).
export const briefSteps: BriefStep[] = [
  {
    id: "type",
    short: "Type de projet",
    title: "Quel type de projet ?",
    help: "Plusieurs choix possibles.",
    recap: "Type de projet",
    choice: {
      name: "projectTypes",
      legend: "Type de projet",
      multiple: true,
      options: [
        {
          id: "website",
          label: "Site vitrine / portfolio",
          hint: "Présenter votre activité ou votre parcours",
        },
        { id: "saas", label: "SaaS sur mesure", hint: "Une application web complète" },
        { id: "redesign", label: "Refonte / évolution", hint: "Améliorer un produit existant" },
        { id: "cloud", label: "Cloud & DevOps", hint: "CI/CD, conteneurs, hébergement" },
        {
          id: "dev-help",
          label: "Mission freelance",
          hint: "Un développeur en renfort, au TJM",
        },
      ],
    },
  },
  {
    id: "avancement",
    short: "Avancement",
    title: "Où en êtes-vous ?",
    help: "Un seul choix. Partagez un lien si quelque chose existe déjà.",
    recap: "Avancement",
    choice: {
      name: "stage",
      legend: "Avancement du projet",
      multiple: false,
      options: [
        { id: "idea", label: "Une idée", hint: "Rien n’est encore formalisé" },
        { id: "specs", label: "Un cahier des charges", hint: "Le besoin est décrit" },
        { id: "prototype", label: "Un prototype", hint: "Maquette ou première version" },
        { id: "live", label: "Un produit en ligne", hint: "Des utilisateurs l’utilisent déjà" },
      ],
    },
    fields: [
      {
        name: "existingUrl",
        label: "Lien vers l’existant (site, maquette, dépôt)",
        type: "url",
        maxLength: 300,
        placeholder: "https://…",
        autoComplete: "url",
      },
    ],
  },
  {
    id: "description",
    short: "Description",
    title: "Décrivez votre projet",
    help: "Avec vos mots, sans jargon. C’est la partie la plus importante.",
    recap: "Description",
    fields: [
      {
        name: "description",
        label: "Le projet et le problème qu’il résout",
        type: "textarea",
        required: true,
        minLength: 30,
        maxLength: 3000,
        rows: 6,
        counter: true,
        placeholder:
          "Ex. : nos techniciens planifient leurs interventions sur Excel et perdent 2 h par jour. Nous voulons une application web pour planifier, suivre et facturer les interventions.",
      },
      {
        name: "users",
        label: "Qui sont vos utilisateurs",
        type: "textarea",
        maxLength: 1500,
        rows: 3,
        placeholder: "Types d’utilisateurs, nombre estimé, B2B ou B2C…",
      },
      {
        name: "references",
        label: "Références ou concurrents",
        type: "textarea",
        maxLength: 1500,
        rows: 3,
        placeholder: "Produits qui vous inspirent, ce que vous voulez faire mieux…",
      },
    ],
  },
  {
    id: "fonctionnalites",
    short: "Fonctionnalités",
    title: "Quelles fonctionnalités clés ?",
    help: "Plusieurs choix possibles, ou «\u00A0Aucune\u00A0» pour un site vitrine ou un portfolio.",
    recap: "Fonctionnalités",
    choice: {
      name: "features",
      legend: "Fonctionnalités clés",
      multiple: true,
      options: [
        { id: "auth", label: "Comptes & connexion", hint: "Inscription, rôles, mots de passe" },
        {
          id: "payments",
          label: "Paiements & abonnements",
          hint: "Stripe, facturation récurrente",
        },
        { id: "dashboard", label: "Tableau de bord", hint: "Indicateurs et graphiques" },
        { id: "api", label: "API & intégrations", hint: "Connecter d’autres outils" },
        { id: "multitenant", label: "Multi-entreprises", hint: "Plusieurs clients isolés" },
        { id: "admin", label: "Back-office admin", hint: "Gérer contenus et utilisateurs" },
        { id: "notifications", label: "Notifications", hint: "Emails, SMS, push" },
        { id: "mobile", label: "Application mobile", hint: "iOS / Android" },
        {
          id: "none",
          label: "Aucune",
          hint: "Site vitrine ou portfolio",
          exclusive: true,
        },
      ],
    },
    fields: [
      {
        name: "featuresOther",
        label: "Autre chose d’important",
        type: "textarea",
        maxLength: 1500,
        rows: 3,
      },
    ],
  },
  {
    id: "contraintes",
    short: "Contraintes",
    title: "Des contraintes particulières ?",
    help: "Plusieurs choix possibles.",
    recap: "Contraintes",
    choice: {
      name: "constraints",
      legend: "Contraintes",
      multiple: true,
      options: [
        { id: "hosting-eu", label: "Hébergement France / UE", hint: "Souveraineté des données" },
        { id: "sensitive", label: "Données sensibles", hint: "Finance, RH, RGPD renforcé" },
        { id: "sso", label: "SSO d’entreprise", hint: "Entra, Google, Okta" },
        { id: "si", label: "Intégration au SI", hint: "ERP, CRM, annuaire" },
        { id: "a11y", label: "Accessibilité", hint: "RGAA / WCAG" },
        {
          id: "none",
          label: "Aucune en particulier",
          hint: "Pas de contrainte connue",
          exclusive: true,
        },
      ],
    },
    fields: [
      {
        name: "techStack",
        label: "Technologies imposées ou existantes",
        type: "text",
        maxLength: 300,
        placeholder: "Ex. : .NET, Azure, PostgreSQL…",
      },
    ],
  },
  {
    id: "budget",
    short: "Budget",
    title: "Quel budget envisagez-vous ?",
    help: "Un ordre de grandeur suffit pour proposer le bon périmètre.",
    recap: "Budget",
    choice: {
      name: "budget",
      legend: "Budget",
      multiple: false,
      // Fourchettes alignées sur les offres (content/pricing.ts).
      options: [
        { id: "b1", label: "Moins de 500\u00A0€", hint: "Portfolio ou petit site" },
        { id: "b2", label: "500 – 1\u00A0500\u00A0€", hint: "Site vitrine" },
        { id: "b3", label: "1\u00A0500 – 5\u00A0000\u00A0€", hint: "Application ou premier SaaS" },
        { id: "b4", label: "Plus de 5\u00A0000\u00A0€", hint: "SaaS complet" },
        { id: "unknown", label: "Je ne sais pas encore", hint: "On vous aide à estimer" },
      ],
    },
    fields: [
      {
        name: "funding",
        label: "Financement",
        type: "text",
        maxLength: 200,
        placeholder: "Fonds propres, levée en cours, subvention…",
      },
    ],
  },
  {
    id: "delai",
    short: "Calendrier",
    title: "Pour quand ?",
    help: "Un seul choix.",
    recap: "Délai",
    choice: {
      name: "timeline",
      legend: "Échéance",
      multiple: false,
      options: [
        { id: "asap", label: "Dès que possible", hint: "Le projet est prioritaire" },
        { id: "1-3", label: "D’ici 1 à 3 mois", hint: "Démarrage prochain" },
        { id: "3-6", label: "D’ici 3 à 6 mois", hint: "On anticipe" },
        { id: "none", label: "Pas de date fixée", hint: "On en discute" },
      ],
    },
    fields: [
      {
        name: "keyDate",
        label: "Une date clé",
        type: "text",
        maxLength: 120,
        placeholder: "Salon, levée de fonds, lancement…",
      },
      {
        name: "source",
        label: "Comment nous avez-vous connus",
        type: "text",
        maxLength: 200,
        placeholder: "LinkedIn, bouche-à-oreille, recherche…",
      },
    ],
  },
  {
    id: "vous",
    short: "Vous",
    title: "Qui êtes-vous ?",
    help: "Pour savoir à qui nous parlons et comment vous recontacter.",
    recap: "Vous",
    choice: {
      name: "structure",
      legend: "Votre structure",
      multiple: false,
      options: [
        { id: "startup", label: "Startup", hint: "En création ou en croissance" },
        { id: "pme", label: "PME / ETI", hint: "Entreprise établie" },
        { id: "groupe", label: "Grand groupe", hint: "Direction métier ou DSI" },
        { id: "independant", label: "Indépendant·e", hint: "Porteur de projet solo" },
        { id: "public", label: "Association / public", hint: "Collectivité, école, ONG" },
      ],
    },
    fields: [
      {
        name: "name",
        label: "Nom et prénom",
        type: "text",
        required: true,
        maxLength: 100,
        autoComplete: "name",
      },
      {
        name: "email",
        label: "E-mail professionnel",
        type: "email",
        required: true,
        maxLength: 200,
        autoComplete: "email",
      },
      {
        name: "company",
        label: "Entreprise",
        type: "text",
        maxLength: 120,
        autoComplete: "organization",
      },
      {
        name: "role",
        label: "Votre rôle",
        type: "text",
        maxLength: 100,
        autoComplete: "organization-title",
        placeholder: "Fondateur, CTO, chef de produit…",
      },
      { name: "phone", label: "Téléphone", type: "tel", maxLength: 30, autoComplete: "tel" },
    ],
  },
];

export const briefCopy = {
  meta: {
    title: "Démarrer un projet",
    description:
      "Décrivez votre projet (SaaS, site vitrine, mission) en 8\u00A0étapes et environ 5\u00A0minutes. Première estimation gratuite sous 24\u00A0heures. Studio à Lyon.",
  },
  eyebrow: "Démarrer un projet",
  title: "Parlez-nous de votre projet.",
  subtitle:
    "8 étapes, environ 5 minutes. Plus vous êtes précis, plus notre première estimation sera juste.",
  back: "← Retour au site",
  prev: "Précédent",
  next: "Suivant →",
  submit: "Envoyer ma demande",
  sending: "Envoi en cours…",
  required: "(obligatoire)",
  optional: "(facultatif)",
  recap: {
    short: "Récapitulatif",
    title: "Récapitulatif",
    help: "Vérifiez vos réponses avant l’envoi.",
    edit: "Modifier",
    empty: "—",
    consent:
      "J’accepte que Brivelix utilise ces informations pour me recontacter au sujet de mon projet. Elles ne sont ni revendues ni partagées.",
    privacy: "Politique de confidentialité",
    privacyHref: "/mentions-legales#donnees-personnelles",
  },
  errors: {
    required: (label: string) => `Complétez le champ «\u00A0${label}\u00A0».`,
    min: (label: string, n: number) =>
      `Le champ «\u00A0${label}\u00A0» doit contenir au moins ${n}\u00A0caractères.`,
    max: (label: string, n: number) =>
      `Le champ «\u00A0${label}\u00A0» ne peut pas dépasser ${n}\u00A0caractères.`,
    email: (label: string) => `Indiquez une adresse e-mail valide dans «\u00A0${label}\u00A0».`,
    url: (label: string) => `Indiquez une adresse web valide dans «\u00A0${label}\u00A0».`,
    tel: (label: string) => `Indiquez un numéro valide dans «\u00A0${label}\u00A0».`,
    pickOne: (legend: string) => `Choisissez une option dans «\u00A0${legend}\u00A0».`,
    pickMany: (legend: string) => `Choisissez au moins une option dans «\u00A0${legend}\u00A0».`,
    consent: "Cochez la case pour accepter d’être recontacté.",
    server:
      "Oups, l’envoi a échoué. Vos réponses sont conservées\u00A0: réessayez dans un instant.",
    rateLimited: "Trop de demandes envoyées. Réessayez dans quelques minutes.",
  },
  success: {
    title: (firstName: string) => `Merci${firstName ? ` ${firstName}` : ""}, c’est envoyé\u00A0!`,
    text: (delay: string) =>
      `Nous étudions votre projet et revenons vers vous sous ${delay} avec une première estimation et des questions complémentaires si besoin.`,
    back: "← Retour au site",
  },
} as const;

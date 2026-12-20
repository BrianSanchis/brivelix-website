/**
 * Questionnaire « Démarrer un projet ».
 * Les `id` sont utilisés pour la validation (client + serveur) : ne les modifiez pas
 * sans raison ; les `label` / `hint` peuvent être changés librement.
 */
export type Option = { id: string; label: string; hint?: string };

export const projectTypes = [
  { id: "saas", label: "SaaS sur-mesure", hint: "Une application web complète" },
  { id: "mvp", label: "MVP", hint: "Valider une idée rapidement" },
  { id: "redesign", label: "Refonte / évolution", hint: "Améliorer un produit existant" },
  { id: "cloud", label: "Cloud & DevOps", hint: "CI/CD, conteneurs, hébergement" },
  { id: "security", label: "Audit sécurité", hint: "Revue et durcissement" },
] as const satisfies readonly Option[];

export const stages = [
  { id: "idea", label: "Une idée", hint: "Rien n’est encore formalisé" },
  { id: "specs", label: "Un cahier des charges", hint: "Le besoin est décrit" },
  { id: "live", label: "Un produit en ligne", hint: "Des utilisateurs l’utilisent déjà" },
] as const satisfies readonly Option[];

export const features = [
  { id: "auth", label: "Comptes & connexion" },
  { id: "payments", label: "Paiements & abonnements" },
  { id: "dashboard", label: "Tableau de bord" },
  { id: "api", label: "API & intégrations" },
  { id: "multitenant", label: "Multi-entreprises" },
  { id: "admin", label: "Back-office admin" },
] as const satisfies readonly Option[];

/** Fourchettes de budget : remplacez les libellés entre crochets. */
export const budgets = [
  { id: "b1", label: "[MOINS DE X k€]" },
  { id: "b2", label: "[X – Y k€]" },
  { id: "b3", label: "[Y – Z k€]" },
  { id: "b4", label: "[PLUS DE Z k€]" },
  { id: "unknown", label: "Je ne sais pas encore" },
] as const satisfies readonly Option[];

export const timelines = [
  { id: "asap", label: "Dès que possible" },
  { id: "1-3", label: "D’ici 1 à 3 mois" },
  { id: "3-6", label: "D’ici 3 à 6 mois" },
  { id: "none", label: "Pas de date fixée" },
] as const satisfies readonly Option[];

export const briefCopy = {
  eyebrow: "Démarrer un projet",
  title: "Parlez-nous de votre SaaS.",
  subtitle:
    "Quelques questions, environ 2 minutes. On revient vers vous avec une première estimation.",
  back: "← Retour au site",
  steps: [
    {
      name: "Type de projet",
      question: "Quel type de projet ?",
      hint: "Plusieurs choix possibles.",
    },
    { name: "Avancement", question: "Où en êtes-vous ?", hint: "Un seul choix." },
    {
      name: "Fonctionnalités",
      question: "Quelles fonctionnalités clés ?",
      hint: "Plusieurs choix possibles.",
    },
    { name: "Budget", question: "Quel budget envisagez-vous ?", hint: "Un seul choix." },
    { name: "Calendrier", question: "Pour quand ?", hint: "Un seul choix." },
    { name: "Votre projet", question: "Décrivez votre projet", hint: "Quelques lignes suffisent." },
  ],
  prev: "Précédent",
  next: "Suivant →",
  submit: "Envoyer ma demande",
  sending: "Envoi en cours…",
  errors: {
    pick: "Choisissez au moins une réponse pour continuer.",
    pickOne: "Choisissez une réponse pour continuer.",
    server: "Oups, l’envoi a échoué. Vos réponses sont conservées : réessayez dans un instant.",
    rateLimited: "Trop de demandes envoyées. Réessayez dans quelques minutes.",
  },
  fields: {
    description: "Votre projet",
    descriptionPlaceholder: "Le problème à résoudre, vos utilisateurs, ce qui existe déjà…",
    name: "Nom",
    company: "Entreprise",
    optional: "(optionnel)",
    email: "Email professionnel",
  },
  success: {
    title: "Merci, c’est envoyé !",
    recap: "Récapitulatif de votre demande",
    back: "← Retour au site",
  },
} as const;

import type { IconName } from "@/components/ui/Icons";

/** Page « Notre approche sécurité » (/securite). */
export const securityPage = {
  meta: {
    title: "Notre approche sécurité",
    description:
      "Secure by design, défense en profondeur, moindre privilège : comment Brivelix sécurise votre SaaS, de la conception à la production, avec un hébergement en Europe.",
  },
  hero: {
    eyebrow: "Notre approche sécurité",
    titleStart: "Comment nous sécurisons ",
    titleHighlight: "votre SaaS.",
    text: "La sécurité ne s’ajoute pas à la fin. Elle se décide dès la conception, se vérifie à chaque ligne de code et se surveille une fois en production. Voici, étape par étape, ce que nous mettons en place.",
  },
  principlesTitle: "Trois principes",
  principles: [
    {
      tag: "01 · Secure by design",
      title: "Penser sécurité dès la conception",
      text: "Les risques sont identifiés avant d’écrire le code, pas découverts après une fuite.",
    },
    {
      tag: "02 · Défense en profondeur",
      title: "Plusieurs barrières, jamais une seule",
      text: "Si une protection cède, la suivante prend le relais : code, accès, données, réseau, supervision.",
    },
    {
      tag: "03 · Moindre privilège",
      title: "Chacun n’accède qu’au nécessaire",
      text: "Utilisateurs, services et administrateurs n’ont que les droits dont ils ont réellement besoin.",
    },
  ],
  layersEyebrow: "Six couches de protection",
  layersTitle: "De la conception à la production.",
  layers: [
    {
      id: "conception",
      title: "Conception",
      text: "On cartographie ce qui doit être protégé et contre quoi, avant la première ligne de code.",
      points: [
        "Analyse des menaces (modèle STRIDE)",
        "Classification des données sensibles",
        "Exigences RGPD prises en compte",
        "Choix d’architecture justifiés",
      ],
    },
    {
      id: "developpement",
      title: "Développement",
      text: "Le code est écrit selon les bonnes pratiques OWASP et vérifié automatiquement à chaque modification.",
      points: [
        "Analyse SonarQube et quality gate",
        "Dépendances analysées (CVE connues)",
        "Détection de secrets dans le code",
        "Revue de code systématique",
      ],
    },
    {
      id: "identite",
      title: "Identité & accès",
      text: "Qui est l’utilisateur, et qu’a-t-il le droit de faire : deux questions traitées avec soin.",
      points: [
        "Authentification OIDC (ex. Keycloak)",
        "Double authentification (MFA)",
        "Rôles et permissions (RBAC)",
        "Sessions et jetons à durée limitée",
      ],
    },
    {
      id: "donnees",
      title: "Données",
      text: "Les données sont protégées en transit, au repos, et isolées entre vos clients.",
      points: [
        "HTTPS / TLS partout",
        "Chiffrement des données au repos",
        "Isolation entre clients (multi-tenant)",
        "Sauvegardes chiffrées et testées",
      ],
    },
    {
      id: "infrastructure",
      title: "Infrastructure",
      text: "Vos serveurs tournent en Europe chez Hetzner, durcis, segmentés et configurés comme du code.",
      points: [
        "Serveurs en Allemagne ou en Finlande (Hetzner), données dans l’UE",
        "Conteneurs minimaux et à jour",
        "Réseau segmenté, ports au strict minimum",
        "Secrets dans un coffre dédié",
        "Infrastructure versionnée (IaC)",
      ],
    },
    {
      id: "production",
      title: "Production",
      text: "Une fois en ligne, on surveille, on alerte et on sait réagir.",
      points: [
        "Journaux centralisés",
        "Monitoring et alertes",
        "Mises à jour de sécurité régulières",
        "Procédure de réponse à incident",
      ],
    },
  ],
  deliverables: {
    title: "Ce que vous recevez",
    text: "La sécurité doit pouvoir se vérifier. À la livraison, vous avez entre les mains de quoi le faire.",
    items: [
      { label: "Rapport SonarQube de fin de projet", icon: "gauge" },
      { label: "Documentation d’architecture et des accès", icon: "file" },
      { label: "Liste des dépendances et de leurs versions", icon: "package" },
      { label: "Procédures de sauvegarde et de restauration", icon: "server" },
    ] satisfies { label: string; icon: IconName }[],
  },
  cta: {
    title: "Un projet sensible ?",
    text: "Données de santé, données financières, exigences clients : parlons de vos contraintes dès le départ.",
    button: "Démarrer le questionnaire",
  },
} as const;

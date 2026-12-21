import { site } from "./site";

export const parcoursSection = {
  eyebrow: "Parcours",
  title: "Un développeur qui pense sécurité.",
  text: "J’ai fondé Brivelix avec une conviction : un bon SaaS est un SaaS auquel on peut faire confiance. Mon parcours mêle développement logiciel et sécurité opérationnelle. Je construis vos produits en sachant comment on les attaque, et comment on les défend.",
} as const;

export const profile = {
  name: "Brian Sanchis",
  role: "Fondateur · Développeur, élève ingénieur en cybersécurité",
  /** Photo portrait (4/5) à déposer dans /public. Sans fichier : placeholder dégradé. */
  photo: "/brian.jpg",
  tags: ["Dev Java · C#", "Cybersécurité · SOC", "Infra & réseau", "Cloud & DevOps"],
  links: [
    { label: "LinkedIn →", href: site.linkedin },
    { label: "GitHub →", href: site.github },
  ],
} as const;

export const timeline: { date: string; title: string; text: string }[] = [
  {
    date: "Aujourd’hui",
    title: "Fondateur de Brivelix",
    text: "Conception et développement de SaaS pour startups et PME, de l’idée à la mise en production.",
  },
  {
    date: "Sept.\u00A02026 – aujourd’hui",
    title: "Alternant développeur · Sopra Steria",
    text: "Développement d’applications en Java / Spring Boot pour les logiciels TER de la SNCF.",
  },
  {
    date: "Août\u00A02025 – juil.\u00A02026",
    title: "Alternant ingénieur sécurité des SI · Clayens NP",
    text: "Matrices de flux des pare-feux, routines de cybersécurité et réponse à incident (SOC) sur FortiGate, SentinelOne, Netskope et bastion Wallix, pour un groupe industriel international.",
  },
  {
    date: "Sept.\u00A02024 – août\u00A02027",
    title: "Élève ingénieur · CPE Lyon",
    text: "Diplôme d’ingénieur en informatique et cybersécurité\u00A0: majeure DevOps, mineure programmation réseau / DevNet.",
  },
  {
    date: "Sept.\u00A02022 – juin\u00A02024",
    title: "BTS SIO option SLAM · Institution des Chartreux",
    text: "Solutions logicielles et applications métiers, obtenu avec mention bien.",
  },
  {
    date: "En continu",
    title: "Homelab",
    text: "Cluster Proxmox, réseau segmenté par VLAN derrière FortiGate et stack SOC (Wazuh, Suricata, TheHive) pour tester en conditions réelles.",
  },
];

import { site } from "./site";

export const parcoursSection = {
  eyebrow: "Parcours",
  title: "Un développeur qui pense sécurité.",
  text: "J’ai fondé Brivelix avec une conviction : un bon SaaS est un SaaS auquel on peut faire confiance. Mon parcours mêle développement logiciel et sécurité opérationnelle. Je construis vos produits en sachant comment on les attaque, et comment on les défend.",
} as const;

export const profile = {
  name: "Brian Sanchis",
  role: "Fondateur · Développeur & ingénieur cybersécurité",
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
    date: "Depuis sept. 2026",
    title: "Alternant développeur · Sopra Steria",
    text: "Développement d’applications métier en Java et C# au sein d’une ESN.",
  },
  {
    date: "[DATES]",
    title: "Alternant SOC & sécurité réseau · Clayens NP",
    text: "Analyse d’incidents (niveau 2), SIEM / SOAR, administration FortiGate, SentinelOne, Netskope et bastion Wallix pour un groupe industriel international.",
  },
  {
    date: "[DATES]",
    title: "Élève ingénieur · CPE Lyon",
    text: "Cycle ingénieur en informatique et cybersécurité.",
  },
  {
    date: "En continu",
    title: "Homelab",
    text: "Cluster Proxmox, réseau segmenté par VLAN derrière FortiGate et stack SOC (Wazuh, Suricata, TheHive) pour tester en conditions réelles.",
  },
];

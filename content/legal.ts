import { site } from "./site";

/**
 * Mentions légales et politique de confidentialité (/mentions-legales).
 *
 * À COMPLÉTER avant d’indexer la page : renseignez `publisher` ci-dessous, puis
 * passez `ready` à `true` (la page sort alors du noindex et entre dans le sitemap).
 */
export const legal = {
  ready: false,
  publisher: {
    name: "Brian Sanchis",
    status: "Entrepreneur individuel (micro-entreprise)",
    siret: "[SIRET À COMPLÉTER]",
    address: "[ADRESSE OU DOMICILIATION À COMPLÉTER], Lyon",
  },
  /** Durée de conservation des demandes reçues via le questionnaire (recommandation CNIL pour les prospects). */
  retention: "3\u00A0ans à compter de notre dernier échange",
  meta: {
    title: "Mentions légales",
    description:
      "Mentions légales et politique de confidentialité du site Brivelix, studio de développement web à Lyon.",
  },
  eyebrow: "Informations",
  title: "Mentions légales",
} as const;

const p = legal.publisher;

export const legalSections: { id?: string; title: string; body: string }[] = [
  {
    title: "Éditeur du site",
    body: `${site.name} est la marque commerciale de ${p.name}, ${p.status}. SIRET\u00A0: ${p.siret}. Adresse\u00A0: ${p.address}. TVA non applicable, art.\u00A0293\u00A0B du CGI.`,
  },
  { title: "Directeur de la publication", body: p.name },
  { title: "Contact", body: `E-mail\u00A0: ${site.email}` },
  {
    title: "Hébergement",
    body: "Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis — vercel.com.",
  },
  {
    id: "donnees-personnelles",
    title: "Données personnelles et confidentialité",
    body: `Les informations transmises via le questionnaire «\u00A0Démarrer un projet\u00A0» sont traitées par ${p.name}, sur la base de votre consentement, uniquement pour répondre à votre demande. Elles ne sont jamais cédées à des tiers et sont conservées ${legal.retention}. Elles transitent par nos sous-traitants techniques, Vercel (hébergement du site) et Resend (envoi des e-mails), situés aux États-Unis et engagés dans le cadre de protection des données UE–États-Unis. Conformément au RGPD, vous disposez d’un droit d’accès, de rectification, d’effacement et d’opposition, ainsi que du droit de retirer votre consentement\u00A0: écrivez-nous à l’adresse ci-dessus. Vous pouvez aussi introduire une réclamation auprès de la CNIL (cnil.fr).`,
  },
  {
    title: "Cookies",
    body: "Ce site n’utilise aucun cookie de suivi ni outil de mesure d’audience tiers.",
  },
  {
    title: "Propriété intellectuelle",
    body: `L’ensemble des contenus de ce site (textes, visuels, logo) est la propriété de ${site.name}, sauf mention contraire. Toute reproduction sans autorisation est interdite.`,
  },
];

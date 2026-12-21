import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { SimpleHeader } from "@/components/layout/SimpleHeader";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  alternates: { canonical: "/mentions-legales" },
};

const sections: { id?: string; title: string; body: string }[] = [
  {
    title: "Éditeur du site",
    body: "[RAISON SOCIALE] — [FORME JURIDIQUE] au capital de [CAPITAL] €. Siège social : [ADRESSE], Lyon. RCS : [NUMÉRO RCS]. SIRET : [SIRET]. TVA intracommunautaire : [NUMÉRO TVA].",
  },
  { title: "Directeur de la publication", body: "[NOM DU DIRECTEUR DE LA PUBLICATION]" },
  { title: "Contact", body: `Email : ${site.email}` },
  {
    title: "Hébergement",
    body: "Hetzner Online GmbH, Industriestr. 25, 91710 Gunzenhausen, Allemagne — hetzner.com. Serveurs situés dans l’Union européenne (Allemagne ou Finlande).",
  },
  {
    id: "donnees-personnelles",
    title: "Données personnelles et confidentialité",
    body: "Les informations transmises via le questionnaire « Démarrer un projet » sont utilisées uniquement pour répondre à votre demande et ne sont jamais cédées à des tiers. Conformément au RGPD, vous disposez d’un droit d’accès, de rectification et de suppression de vos données : écrivez-nous à l’adresse ci-dessus. [DURÉE DE CONSERVATION À PRÉCISER]",
  },
  {
    title: "Cookies",
    body: "Ce site n’utilise aucun cookie de suivi ni outil de mesure d’audience tiers.",
  },
  {
    title: "Propriété intellectuelle",
    body: "L’ensemble des contenus de ce site (textes, visuels, logo) est la propriété de Brivelix, sauf mention contraire. Toute reproduction sans autorisation est interdite.",
  },
];

export default function LegalPage() {
  return (
    <>
      <SimpleHeader />
      <main id="contenu" className="container-site max-w-[760px] pt-8">
        <p className="eyebrow">Informations</p>
        <h1 className="mt-4 font-mono text-[36px] leading-tight font-extrabold sm:text-[48px]">
          Mentions légales
        </h1>
        <div className="mt-10 space-y-8">
          {sections.map((s) => (
            <section key={s.title} id={s.id} className="scroll-mt-28">
              <h2 className="font-mono text-xl font-bold">{s.title}</h2>
              <p className="text-muted mt-3 leading-relaxed">{s.body}</p>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}

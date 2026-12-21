import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Contact } from "@/components/home/Contact";
import { Hero } from "@/components/home/Hero";
import { Pricing } from "@/components/home/Pricing";
import { Quality } from "@/components/home/Quality";
import { Parcours } from "@/components/home/Parcours";
import { Method } from "@/components/home/Method";
import { Projects } from "@/components/home/Projects";
import { Security } from "@/components/home/Security";
import { Stack } from "@/components/home/Stack";
import { site } from "@/content/site";
import { profile } from "@/content/timeline";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ title: null, description: site.description, path: "/" });

/** Données structurées : uniquement des faits présents dans content/. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  url: site.url,
  logo: `${site.url}/brivelix-mark.svg`,
  image: `${site.url}/opengraph-image`,
  description: site.description,
  email: site.email,
  address: { "@type": "PostalAddress", addressLocality: "Lyon", addressCountry: "FR" },
  areaServed: [
    { "@type": "City", name: "Lyon" },
    { "@type": "Country", name: "France" },
  ],
  founder: { "@type": "Person", name: profile.name, sameAs: [site.linkedin, site.github] },
  sameAs: [site.linkedin, site.github],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Header />
      <main id="contenu">
        <Hero />
        <Pricing />
        <Security />
        <Method />
        <Quality />
        <Projects />
        <Stack />
        <Parcours />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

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
import { Services } from "@/components/home/Services";
import { Stack } from "@/components/home/Stack";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="contenu">
        <Hero />
        <Services />
        <Security />
        <Method />
        <Quality />
        <Pricing />
        <Projects />
        <Stack />
        <Parcours />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

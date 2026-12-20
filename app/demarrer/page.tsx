import type { Metadata } from "next";
import { BriefForm } from "@/components/brief/BriefForm";
import { SimpleHeader } from "@/components/layout/SimpleHeader";
import { briefCopy } from "@/content/brief";

export const metadata: Metadata = {
  title: "Démarrer un projet",
  description:
    "Parlez-nous de votre SaaS : quelques questions, environ 2 minutes, et une première estimation.",
  alternates: { canonical: "/demarrer" },
};

export default function StartPage() {
  return (
    <>
      <SimpleHeader backLabel={briefCopy.back} />
      <main id="contenu" className="container-site max-w-[760px] pt-6 pb-24">
        <p className="eyebrow">{briefCopy.eyebrow}</p>
        <h1 className="mt-4 font-mono text-[36px] leading-[1.1] font-extrabold tracking-tight sm:text-[48px]">
          {briefCopy.title}
        </h1>
        <p className="text-muted mt-4 text-lg leading-relaxed">{briefCopy.subtitle}</p>
        <BriefForm />
      </main>
    </>
  );
}

import { Footer } from "@/components/layout/Footer";
import { SimpleHeader } from "@/components/layout/SimpleHeader";
import { legal, legalSections } from "@/content/legal";
import { pageMetadata } from "@/lib/metadata";

// Non indexée tant que les informations de l’éditeur ne sont pas complétées.
export const metadata = pageMetadata({
  ...legal.meta,
  path: "/mentions-legales",
  index: legal.ready,
});

export default function LegalPage() {
  return (
    <>
      <SimpleHeader />
      <main id="contenu" className="container-site max-w-[760px] pt-8">
        <p className="eyebrow">{legal.eyebrow}</p>
        <h1 className="mt-4 font-mono text-[36px] leading-tight font-extrabold sm:text-[48px]">
          {legal.title}
        </h1>
        <div className="mt-10 space-y-8">
          {legalSections.map((s) => (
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

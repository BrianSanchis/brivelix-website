import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { SimpleHeader } from "@/components/layout/SimpleHeader";
import { CheckIcon } from "@/components/ui/Icons";
import { IconBadge } from "@/components/ui/IconBadge";
import { Lock } from "@/components/ui/Lock";
import { securityPage as c } from "@/content/security";

export const metadata: Metadata = {
  title: c.meta.title,
  description: c.meta.description,
  alternates: { canonical: "/securite" },
};

export default function SecurityPage() {
  return (
    <>
      <SimpleHeader showCta />
      <main id="contenu">
        {/* Hero */}
        <section
          aria-labelledby="securite-title"
          className="container-site grid items-center gap-14 pt-8 pb-[60px] md:grid-cols-[1.3fr_1fr]"
        >
          <div>
            <p className="eyebrow">{c.hero.eyebrow}</p>
            <h1
              id="securite-title"
              className="mt-5 font-mono text-[clamp(36px,4.6vw,56px)] leading-[1.08] font-extrabold tracking-tight text-balance"
            >
              {c.hero.titleStart}
              <span className="text-indigo-accent">{c.hero.titleHighlight}</span>
            </h1>
            <p className="text-muted mt-6 max-w-xl text-[19px] leading-relaxed">{c.hero.text}</p>
          </div>
          <div className="relative flex justify-center py-6">
            <div
              aria-hidden
              className="absolute top-1/2 left-1/2 size-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.45),transparent_70%)] blur-2xl"
            />
            <div className="animate-float">
              <Lock className="w-[150px] md:w-[180px]" />
            </div>
          </div>
        </section>

        {/* Principes */}
        <section aria-labelledby="principes-title" className="container-site py-[60px]">
          <h2 id="principes-title" className="sr-only">
            {c.principlesTitle}
          </h2>
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-5">
            {c.principles.map((p) => (
              <li key={p.tag} className="glass gloss rounded-[28px] p-7">
                <p className="text-lilac font-mono text-[13px] font-semibold">{p.tag}</p>
                <h3 className="mt-3 font-mono text-xl font-bold">{p.title}</h3>
                <p className="text-muted mt-3 leading-relaxed">{p.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Couches */}
        <section aria-labelledby="couches-title" className="container-site py-[60px]">
          <p className="eyebrow">{c.layersEyebrow}</p>
          <h2
            id="couches-title"
            className="mt-4 font-mono text-[32px] leading-[1.15] font-extrabold tracking-tight sm:text-[42px]"
          >
            {c.layersTitle}
          </h2>
          <ol className="mt-12 space-y-5">
            {c.layers.map((layer, i) => (
              <li
                key={layer.id}
                id={layer.id}
                className="grid scroll-mt-28 gap-6 rounded-[28px] border border-white/10 bg-white/[0.035] p-6 sm:p-8 md:grid-cols-[96px_1fr]"
              >
                <span
                  aria-hidden
                  className="bg-[linear-gradient(180deg,#fff,#A78BFA)] bg-clip-text font-mono text-[48px] leading-none font-extrabold text-transparent"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-mono text-[22px] font-bold">
                    <span className="sr-only">Couche {i + 1} : </span>
                    {layer.title}
                  </h3>
                  <p className="text-muted mt-2 max-w-3xl leading-relaxed">{layer.text}</p>
                  <ul className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                    {layer.points.map((pt) => (
                      <li key={pt} className="flex gap-2.5 text-[15px] leading-snug text-white/90">
                        <CheckIcon
                          width={18}
                          height={18}
                          strokeWidth={2.5}
                          className="mt-0.5 shrink-0 text-[#A78BFA]"
                        />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Livrables */}
        <section aria-labelledby="livrables-title" className="container-site py-[60px]">
          <div className="glass gloss rounded-[32px] p-6 sm:p-10 lg:p-14">
            <h2
              id="livrables-title"
              className="font-mono text-[28px] leading-tight font-extrabold sm:text-[36px]"
            >
              {c.deliverables.title}
            </h2>
            <p className="text-muted mt-4 max-w-2xl text-lg leading-relaxed">
              {c.deliverables.text}
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {c.deliverables.items.map((item) => (
                <li
                  key={item.label}
                  className="flex items-center gap-4 rounded-[20px] border border-white/10 bg-white/[0.04] p-4"
                >
                  <IconBadge name={item.icon} size={40} />
                  <span className="font-medium">{item.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* CTA */}
        <section aria-labelledby="securite-cta-title" className="container-site py-[60px]">
          <div className="brand-bg grain gloss flex flex-col gap-8 rounded-[40px] border border-white/28 p-8 shadow-[0_40px_90px_rgba(88,28,135,0.55)] sm:p-12 md:flex-row md:items-center md:justify-between md:p-16">
            <div className="max-w-xl">
              <h2
                id="securite-cta-title"
                className="font-mono text-[32px] leading-[1.15] font-extrabold tracking-tight sm:text-[42px]"
              >
                {c.cta.title}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-white/90">{c.cta.text}</p>
            </div>
            <Link href="/demarrer" className="btn btn-white gloss shrink-0">
              {c.cta.button}
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

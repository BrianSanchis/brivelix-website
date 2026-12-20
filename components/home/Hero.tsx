import Link from "next/link";
import { hero } from "@/content/site";
import { BrandBlock } from "@/components/ui/BrandBlock";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="container-site grid items-center gap-16 pt-10 pb-[60px] md:grid-cols-[1.15fr_1fr] md:pt-16"
    >
      <div>
        <p className="glass inline-flex min-h-9 items-center rounded-full px-4 font-mono text-sm text-white/90">
          {hero.badge}
        </p>
        <h1
          id="hero-title"
          className="mt-6 font-mono text-[clamp(40px,5vw,62px)] leading-[1.08] font-extrabold tracking-tight text-balance"
        >
          {hero.titleStart}
          <span className="text-gradient">{hero.titleHighlight}</span>
        </h1>
        <p className="text-muted mt-6 max-w-xl text-[19px] leading-relaxed">{hero.text}</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link href="/demarrer" className="btn btn-primary gloss gloss-soft">
            {hero.primary}
          </Link>
          <a href="#projets" className="btn btn-glass glass gloss">
            {hero.secondary}
          </a>
        </div>
      </div>
      <BrandBlock />
    </section>
  );
}

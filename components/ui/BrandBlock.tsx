import { BrivelixMark } from "./BrivelixMark";

/** Bloc carré de marque : logo + « Brivelix » sur le dégradé granuleux. */
export function BrandBlock() {
  return (
    // Décoratif : le nom est déjà annoncé par le logo de l’en-tête.
    <div aria-hidden className="relative mx-auto w-full max-w-[260px] md:max-w-[380px]">
      {/* Halo violet flouté */}
      <div
        aria-hidden
        className="absolute -inset-4 -z-10 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.55),transparent_65%)] sm:-inset-10 md:blur-2xl"
      />
      <div className="animate-float">
        <div className="brand-bg grain gloss flex aspect-square w-full flex-col items-center justify-center gap-4 rounded-[88px] border border-white/30 shadow-[0_40px_90px_rgba(88,28,135,0.6)]">
          <BrivelixMark className="aspect-square h-auto w-[46%]" />
          <span className="font-mono text-[clamp(40px,12vw,54px)] leading-none font-bold text-[#F1EDFF]">
            Brivelix
          </span>
        </div>
      </div>
      {/* Ombre elliptique au sol */}
      <div
        aria-hidden
        className="animate-float-shadow mx-auto mt-8 h-6 w-[70%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(20,6,48,0.9),transparent)] blur-[6px]"
      />
    </div>
  );
}

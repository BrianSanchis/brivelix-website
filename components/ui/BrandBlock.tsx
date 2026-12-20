import Image from "next/image";

/** Bloc carré de marque : logo + « Solvix » sur le dégradé granuleux. */
export function BrandBlock() {
  return (
    <div className="relative mx-auto w-full max-w-[380px]">
      {/* Halo violet flouté */}
      <div
        aria-hidden
        className="absolute -inset-4 -z-10 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.55),transparent_65%)] blur-2xl sm:-inset-10"
      />
      <div className="animate-float">
        <div className="brand-bg grain gloss flex aspect-square w-full flex-col items-center justify-center gap-4 rounded-[88px] border border-white/30 shadow-[0_40px_90px_rgba(88,28,135,0.6)]">
          <Image
            src="/solvix-mark.png"
            alt=""
            aria-hidden
            width={176}
            height={176}
            priority
            className="h-auto w-[46%]"
          />
          <span className="font-mono text-[clamp(40px,12vw,54px)] leading-none font-bold text-[#F1EDFF]">
            Solvix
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

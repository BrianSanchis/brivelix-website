import Link from "next/link";
import { security } from "@/content/site";
import { Lock } from "@/components/ui/Lock";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CipherSphere } from "./CipherSphere";

export function Security() {
  return (
    <section
      id="securite"
      aria-labelledby="securite-title"
      className="starfield relative overflow-hidden py-[60px]"
    >
      <div className="container-site">
        <SectionHeading
          centered
          id="securite-title"
          eyebrow={security.eyebrow}
          title={
            <>
              {security.titleStart}
              <span className="text-indigo-accent">{security.titleHighlight}</span>
              {security.titleEnd}
            </>
          }
        >
          <p className="text-muted mx-auto mt-5 max-w-2xl text-lg leading-relaxed">
            {security.text}
          </p>
        </SectionHeading>
      </div>

      <div className="relative mx-auto mt-6 flex h-[520px] max-w-[1000px] items-center justify-center md:h-[760px]">
        <div
          aria-hidden
          className="absolute top-1/2 left-1/2 size-[min(90vw,640px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.34),transparent_70%)] blur-2xl"
        />
        <CipherSphere />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-6">
          <Lock className="h-[136px] w-[110px] drop-shadow-[0_0_24px_rgba(139,92,246,0.75)] md:h-[186px] md:w-[150px]" />
          <Link
            href="/demarrer"
            className="inline-flex min-h-11 items-center rounded-full border border-white/15 bg-[rgba(14,9,32,0.78)] px-5 text-sm font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-md hover:border-white/30"
          >
            {security.cta}{" "}
            <span aria-hidden className="text-lilac ml-2">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

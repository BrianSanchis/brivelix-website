import Link from "next/link";
import { security } from "@/content/site";
import { Lock } from "@/components/ui/Lock";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EncryptionVideo } from "./EncryptionVideo";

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

      <div className="relative mx-auto mt-6 flex h-[440px] max-w-[1280px] items-center justify-center overflow-hidden md:h-[720px]">
        <div
          aria-hidden
          className="absolute top-1/2 left-1/2 size-[min(90vw,640px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.34),transparent_70%)] md:blur-2xl"
        />
        <EncryptionVideo />
        <div className="absolute inset-0 flex items-center justify-center">
          <Link
            href="/securite"
            className="group flex flex-col items-center gap-6 rounded-3xl focus-visible:outline-offset-8"
          >
            <Lock className="w-[110px] md:w-[150px]" />
            <span className="inline-flex min-h-11 items-center rounded-full border border-white/15 bg-[rgba(14,9,32,0.78)] px-5 text-sm font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-md transition-colors group-hover:border-white/30">
              {security.cta}{" "}
              <span aria-hidden className="text-lilac ml-2">
                →
              </span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

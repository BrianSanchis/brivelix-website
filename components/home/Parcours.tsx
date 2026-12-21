import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { parcoursSection, profile, timeline } from "@/content/timeline";
import { SectionHeading } from "@/components/ui/SectionHeading";

const hasPhoto = existsSync(join(process.cwd(), "public", profile.photo));

export function Parcours() {
  return (
    <section id="parcours" aria-labelledby="parcours-title" className="container-site py-[60px]">
      <SectionHeading
        id="parcours-title"
        eyebrow={parcoursSection.eyebrow}
        title={parcoursSection.title}
      />

      <div className="mt-12 grid items-start gap-10 lg:grid-cols-[minmax(0,420px)_1fr] lg:gap-14">
        <article className="glass gloss w-full max-w-[420px] rounded-[32px] p-6 md:p-7 lg:sticky lg:top-28">
          <div className="flex items-center gap-4 md:gap-5">
            <div className="relative size-20 shrink-0 overflow-hidden rounded-full bg-[linear-gradient(150deg,#7C3AED,#4C1D95_60%,#2E1065)] shadow-[0_0_0_2px_rgba(196,181,253,0.55),0_0_28px_rgba(139,92,246,0.45)] md:size-24">
              {hasPhoto ? (
                <Image
                  src={profile.photo}
                  alt={`Portrait de ${profile.name}`}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              ) : (
                <div aria-hidden className="grain absolute inset-0" />
              )}
            </div>
            <div className="min-w-0">
              <h3 className="font-mono text-xl font-bold md:text-2xl">{profile.name}</h3>
              <p className="text-muted mt-1 leading-snug">{profile.role}</p>
            </div>
          </div>
          <div className="pt-6">
            <ul className="flex flex-wrap gap-2" aria-label="Compétences">
              {profile.tags.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 font-mono text-[13px] text-white/90"
                >
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-4 flex gap-6">
              {profile.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lilac inline-flex min-h-11 items-center font-medium hover:text-white"
                >
                  {l.label}
                  <span className="sr-only"> (nouvel onglet)</span>
                </a>
              ))}
            </div>
          </div>
        </article>

        <div>
          <p className="text-lg leading-relaxed text-white/85">{parcoursSection.text}</p>
          <ol className="relative mt-10 space-y-8 pl-9 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-0.5 before:rounded-full before:bg-[rgba(139,92,246,0.35)]">
            {timeline.map((item, i) => (
              <li key={`${item.title}-${i}`} className="relative">
                <span
                  aria-hidden
                  className={`absolute top-1 -left-9 size-4 rounded-full border-2 ${
                    i === 0
                      ? "border-[#E9D5FF] bg-[#8B5CF6] shadow-[0_0_0_4px_rgba(139,92,246,0.25),0_0_18px_rgba(167,139,250,0.9)]"
                      : "border-[rgba(167,139,250,0.7)] bg-[#1a1033]"
                  }`}
                />
                <p className="text-lilac font-mono text-[13px]">{item.date}</p>
                <h3 className="mt-1 font-mono text-[19px] leading-snug font-bold">{item.title}</h3>
                <p className="text-muted mt-2 leading-relaxed">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

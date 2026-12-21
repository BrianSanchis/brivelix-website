import Image from "next/image";
import Link from "next/link";
import { projects, projectsSection } from "@/content/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Projects() {
  const featured = projects.length === 1;
  return (
    <section id="projets" aria-labelledby="projets-title" className="container-site py-[60px]">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          id="projets-title"
          eyebrow={projectsSection.eyebrow}
          title={projectsSection.title}
        />
        <Link
          href="/demarrer"
          className="text-lilac inline-flex min-h-11 shrink-0 items-center font-medium hover:text-white"
        >
          {projectsSection.link}
        </Link>
      </div>
      <ul
        className={`mt-12 grid gap-6 ${
          featured ? "" : "grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))]"
        }`}
      >
        {projects.map((p, i) => (
          <li
            key={`${p.name}-${i}`}
            className={`glass rounded-[30px] p-3.5 ${
              featured ? "grid items-center gap-2 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]" : ""
            }`}
          >
            {p.image && p.imageSize ? (
              <Image
                src={p.image}
                alt={p.imageAlt ?? p.name}
                width={p.imageSize.width}
                height={p.imageSize.height}
                sizes={
                  featured ? "(min-width: 1024px) 720px, 100vw" : "(min-width: 1200px) 380px, 100vw"
                }
                className="h-auto w-full rounded-[20px] border border-white/10"
              />
            ) : (
              <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] bg-[linear-gradient(135deg,#7C3AED,#4C1D95_60%,#2E1065)]">
                {p.image ? (
                  <Image
                    src={p.image}
                    alt={p.imageAlt ?? p.name}
                    fill
                    sizes="(min-width: 1200px) 380px, (min-width: 700px) 50vw, 100vw"
                    className="object-cover"
                  />
                ) : (
                  <div aria-hidden className="grain absolute inset-0" />
                )}
              </div>
            )}
            <div className={featured ? "px-2.5 pt-5 pb-3 lg:px-6 lg:py-4" : "px-2.5 pt-5 pb-3"}>
              <p className="text-lilac text-[13px] font-medium">
                {p.category} · {p.year}
              </p>
              <h3
                className={`mt-2 font-mono font-bold ${featured ? "text-[28px]" : "text-[22px]"}`}
              >
                {p.name}
              </h3>
              <p className="text-muted mt-2 leading-relaxed">{p.description}</p>
              {p.tags && (
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Périmètre">
                  {p.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 font-mono text-[13px] text-white/90"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

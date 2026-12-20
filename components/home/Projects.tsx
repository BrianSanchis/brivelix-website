import Image from "next/image";
import Link from "next/link";
import { projects, projectsSection } from "@/content/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Projects() {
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
      <ul className="mt-12 grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-6">
        {projects.map((p, i) => (
          <li key={`${p.name}-${i}`} className="glass rounded-[30px] p-3.5">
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
            <div className="px-2.5 pt-5 pb-3">
              <p className="text-lilac text-[13px] font-medium">
                {p.category} · {p.year}
              </p>
              <h3 className="mt-2 font-mono text-[22px] font-bold">{p.name}</h3>
              <p className="text-muted mt-2 leading-relaxed">{p.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

import { stack, stackSection } from "@/content/stack";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Stack() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="container-site py-[60px]">
      <SectionHeading
        centered
        id="stack-title"
        eyebrow={stackSection.eyebrow}
        title={stackSection.title}
      />
      <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-3">
        {stack.map((tech) => (
          <li
            key={tech}
            className="glass rounded-full px-5 py-3 font-mono text-[15px] text-white/90"
          >
            {tech}
          </li>
        ))}
      </ul>
    </section>
  );
}

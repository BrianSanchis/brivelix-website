import { methodSection, steps } from "@/content/method";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Method() {
  return (
    <section id="methode" aria-labelledby="methode-title" className="container-site py-[60px]">
      <SectionHeading
        id="methode-title"
        eyebrow={methodSection.eyebrow}
        title={methodSection.title}
      />
      <ol className="mt-12 grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-5">
        {steps.map((step) => (
          <li key={step.number} className="rounded-3xl border border-white/10 bg-white/[0.035] p-7">
            <span
              aria-hidden
              className="block bg-[linear-gradient(180deg,#fff,#A78BFA)] bg-clip-text font-mono text-[44px] leading-none font-extrabold text-transparent"
            >
              {step.number}
            </span>
            <h3 className="mt-5 font-mono text-xl font-bold">
              <span className="sr-only">
                Étape {step.number}
                {" "}:{" "}
              </span>
              {step.title}
            </h3>
            <p className="text-muted mt-3 leading-relaxed">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

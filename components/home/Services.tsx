import { services, servicesSection } from "@/content/services";
import { IconBadge } from "@/components/ui/IconBadge";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="container-site py-[60px]">
      <SectionHeading
        id="services-title"
        eyebrow={servicesSection.eyebrow}
        title={servicesSection.title}
      />
      <ul className="mt-12 grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-5">
        {services.map((s) => (
          <li key={s.title} className="glass gloss rounded-[28px] p-7">
            <IconBadge name={s.icon} />
            <h3 className="mt-6 font-mono text-xl font-bold">{s.title}</h3>
            <p className="text-muted mt-3 leading-relaxed">{s.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

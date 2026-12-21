import { qualityItems, qualitySection } from "@/content/quality";
import { IconBadge } from "@/components/ui/IconBadge";

export function Quality() {
  return (
    <section id="qualite" aria-labelledby="qualite-title" className="container-site py-[60px]">
      <div className="glass gloss grid gap-10 rounded-[32px] p-6 sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:p-14">
        <div>
          <p className="eyebrow">{qualitySection.eyebrow}</p>
          <h2
            id="qualite-title"
            className="mt-4 font-mono text-[30px] leading-[1.15] font-extrabold tracking-tight text-balance sm:text-[38px]"
          >
            {qualitySection.title}
          </h2>
          <p className="text-muted mt-5 text-lg leading-relaxed">{qualitySection.text}</p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {qualityItems.map((item) => (
            <li
              key={item.title}
              className="rounded-[22px] border border-white/10 bg-white/[0.04] p-5"
            >
              <IconBadge name={item.icon} size={40} />
              <h3 className="mt-4 font-mono text-base font-bold">{item.title}</h3>
              <p className="text-muted mt-2 text-[15px] leading-relaxed">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

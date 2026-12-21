import Link from "next/link";
import { plans, pricingSection } from "@/content/pricing";
import { CheckIcon, Icon } from "@/components/ui/Icons";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Pricing() {
  const { hosting } = pricingSection;
  return (
    <section id="offres" aria-labelledby="offres-title" className="container-site py-[60px]">
      <SectionHeading
        id="offres-title"
        eyebrow={pricingSection.eyebrow}
        title={pricingSection.title}
      >
        <p className="text-muted mt-5 max-w-2xl text-lg leading-relaxed">{pricingSection.text}</p>
      </SectionHeading>

      <ul className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {plans.map((plan) => (
          <li
            key={plan.title}
            className={`flex flex-col rounded-[28px] p-7 ${
              plan.featured
                ? "brand-bg grain gloss border border-white/28 shadow-[0_30px_70px_rgba(88,28,135,0.55)]"
                : "glass gloss"
            }`}
          >
            {plan.badge && (
              <p className="mb-4 self-start rounded-full border border-white/30 bg-black/20 px-3 py-1 font-mono text-xs font-semibold">
                {plan.badge}
              </p>
            )}
            <h3 className="font-mono text-[22px] font-bold">{plan.title}</h3>
            <p className={`mt-3 leading-relaxed ${plan.featured ? "text-white/90" : "text-muted"}`}>
              {plan.text}
            </p>
            <p className="mt-5 flex flex-wrap items-baseline gap-x-1.5 font-mono text-[clamp(22px,2vw,26px)] font-extrabold">
              <span className="whitespace-nowrap">{plan.price}</span>
              {plan.unit && (
                <span
                  className={`text-sm font-semibold ${plan.featured ? "text-white/90" : "text-white/75"}`}
                >
                  {plan.unit}
                </span>
              )}
            </p>
            <ul className="mt-5 mb-7 space-y-2.5">
              {plan.features.map((f) => (
                <li key={f} className="flex gap-2.5 text-[15px] leading-snug">
                  <CheckIcon
                    width={18}
                    height={18}
                    strokeWidth={2.5}
                    className={`mt-0.5 shrink-0 ${plan.featured ? "text-white" : "text-[#A78BFA]"}`}
                  />
                  <span className={plan.featured ? "text-white/95" : "text-white/85"}>{f}</span>
                </li>
              ))}
            </ul>
            <Link
              href={plan.cta.href}
              className={`btn gloss mt-auto w-full px-4 text-center ${
                plan.featured ? "btn-white" : "btn-glass glass"
              }`}
            >
              {plan.cta.label}
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-col gap-3 md:flex-row md:items-center">
        <p className="shrink-0 font-medium">{pricingSection.included.label}</p>
        <ul className="flex flex-wrap gap-2">
          {pricingSection.included.items.map((item) => (
            <li
              key={item}
              className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm text-white/90"
            >
              <CheckIcon width={16} height={16} className="shrink-0 text-[#A78BFA]" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <p className="text-muted mt-6 flex gap-3 text-[15px] leading-relaxed">
        <Icon name="info" width={20} height={20} className="text-lilac mt-0.5 shrink-0" />
        <span>
          <strong className="font-semibold text-white">{pricingSection.note.strong}</strong>
          {pricingSection.note.text}
        </span>
      </p>

      <div className="glass mt-6 flex flex-col gap-4 rounded-[24px] p-6 md:flex-row md:items-center md:justify-between md:gap-10">
        <div>
          <p className="font-mono font-bold">
            {hosting.title} · <span className="text-lilac">{hosting.price}</span>
          </p>
          <p className="mt-1 text-sm text-white/70">{hosting.scope}</p>
          <p className="text-muted mt-3 max-w-3xl leading-relaxed">{hosting.text}</p>
        </div>
        <Link
          href={hosting.link.href}
          className="text-lilac inline-flex min-h-11 shrink-0 items-center font-medium hover:text-white"
        >
          {hosting.link.label}
        </Link>
      </div>

      <p className="mt-4 text-xs text-white/60">{pricingSection.vat}</p>
    </section>
  );
}

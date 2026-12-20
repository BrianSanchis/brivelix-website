import Link from "next/link";
import { contact, site } from "@/content/site";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="container-site py-[60px]">
      <div className="brand-bg grain gloss flex flex-col gap-10 rounded-[40px] border border-white/28 p-8 shadow-[0_40px_90px_rgba(88,28,135,0.55)] sm:p-12 md:flex-row md:items-center md:justify-between md:p-16">
        <div className="max-w-xl">
          <h2
            id="contact-title"
            className="font-mono text-[32px] leading-[1.15] font-extrabold tracking-tight sm:text-[42px]"
          >
            {contact.title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-white/90">{contact.text}</p>
        </div>
        <div className="flex shrink-0 flex-col items-start gap-4 md:items-center">
          <Link href="/demarrer" className="btn btn-white gloss">
            {contact.cta}
          </Link>
          <a
            href={`mailto:${site.email}`}
            className="inline-flex min-h-11 items-center font-medium text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
          >
            {site.email}
          </a>
        </div>
      </div>
    </section>
  );
}

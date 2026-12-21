import Link from "next/link";
import { cacheLife } from "next/cache";
import { site } from "@/content/site";
import { Logo } from "@/components/ui/Logo";

async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  const links = [
    { label: "LinkedIn", href: site.linkedin, external: true },
    { label: "GitHub", href: site.github, external: true },
    { label: "Sécurité", href: "/securite", external: false },
    { label: "Mentions légales", href: "/mentions-legales", external: false },
  ];
  return (
    <footer className="mt-[120px] border-t border-white/10">
      <div className="container-site flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <Logo />
        <p className="text-sm text-white/70">
          © <CurrentYear /> {site.name} · {site.tagline}
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {links.map((l) => (
            <li key={l.label}>
              {l.external ? (
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-white/80 hover:text-white"
                >
                  {l.label}
                  <span className="sr-only"> (nouvel onglet)</span>
                </a>
              ) : (
                <Link
                  href={l.href}
                  className="inline-flex min-h-11 items-center text-white/80 hover:text-white"
                >
                  {l.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

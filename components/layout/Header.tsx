import Link from "next/link";
import { cta, nav } from "@/content/site";
import { Logo } from "@/components/ui/Logo";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[rgba(11,7,22,0.72)] py-3 backdrop-blur-xl">
      <div className="container-site relative flex items-center justify-between gap-4">
        <Logo />

        <nav aria-label="Navigation principale" className="nav:block hidden">
          <ul className="glass flex items-center gap-1 rounded-full p-1.5">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex min-h-11 items-center rounded-full px-3.5 text-[15px] font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href="/demarrer"
          className="btn btn-primary btn-pill gloss gloss-soft nav:inline-flex hidden"
        >
          {cta.start}
        </Link>

        <MobileMenu />
      </div>
    </header>
  );
}

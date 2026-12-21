import Link from "next/link";
import { cta } from "@/content/site";
import { Logo } from "@/components/ui/Logo";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[rgba(11,7,22,0.72)] py-3 backdrop-blur-xl">
      <div className="container-site relative flex items-center justify-between gap-4">
        <Logo />

        <nav aria-label="Navigation principale" className="nav:block hidden">
          <NavLinks />
        </nav>

        <Link
          href="/demarrer"
          className="btn btn-glass glass btn-pill gloss nav:inline-flex hidden"
        >
          {cta.start}
        </Link>

        <MobileMenu />
      </div>
    </header>
  );
}

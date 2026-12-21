import Link from "next/link";
import { cta } from "@/content/site";
import { Logo } from "@/components/ui/Logo";

type Props = { backLabel?: string; showCta?: boolean };

export function SimpleHeader({ backLabel = "← Retour au site", showCta = false }: Props) {
  return (
    <header className="pt-4 pb-6">
      <div className="container-site flex items-center justify-between gap-4">
        <Logo href="/" />
        <div className="flex items-center gap-3 sm:gap-5">
          <Link
            href="/"
            className="text-lilac inline-flex min-h-11 items-center rounded-full px-2 text-[15px] font-medium hover:text-white"
          >
            {backLabel}
          </Link>
          {showCta && (
            <Link
              href="/demarrer"
              className="btn btn-primary btn-pill gloss gloss-soft hidden sm:inline-flex"
            >
              {cta.start}
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

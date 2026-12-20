import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

export function SimpleHeader({ backLabel = "← Retour au site" }: { backLabel?: string }) {
  return (
    <header className="pt-4 pb-6">
      <div className="container-site flex items-center justify-between gap-4">
        <Logo href="/" />
        <Link
          href="/"
          className="text-lilac inline-flex min-h-11 items-center rounded-full px-2 text-[15px] font-medium hover:text-white"
        >
          {backLabel}
        </Link>
      </div>
    </header>
  );
}

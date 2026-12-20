import { SolvixMark } from "./SolvixMark";
import Link from "next/link";

type Props = { href?: string; className?: string };

export function Logo({ href = "/#top", className = "" }: Props) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center gap-2.5 rounded-xl font-mono text-2xl font-bold tracking-tight ${className}`}
    >
      <SolvixMark width={34} height={34} />
      Solvix
    </Link>
  );
}

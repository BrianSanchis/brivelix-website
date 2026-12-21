"use client";

import { useEffect, useState } from "react";
import { nav } from "@/content/site";

/**
 * Liens de navigation de l’accueil, avec mise en évidence de la section
 * visible (aria-current pour les lecteurs d’écran).
 */
export function NavLinks() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const ids = nav.map((item) => item.href.split("#")[1]).filter(Boolean);
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const visible = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target.id);
          else visible.delete(e.target.id);
        }
        // La première section (dans l’ordre de la page) présente dans la bande d’observation.
        setActive(ids.find((id) => visible.has(id)) ?? null);
      },
      // Bande horizontale au tiers haut de l’écran, sous l’en-tête.
      { rootMargin: "-30% 0px -60% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <ul className="glass flex items-center gap-1 rounded-full p-1.5">
      {nav.map((item) => {
        const isActive = active !== null && item.href.endsWith(`#${active}`);
        return (
          <li key={item.href}>
            <a
              href={item.href}
              aria-current={isActive ? "true" : undefined}
              className={`inline-flex min-h-11 items-center rounded-full px-3.5 text-[15px] font-medium transition-colors hover:bg-white/10 hover:text-white ${
                isActive ? "bg-white/12 text-white" : "text-white/85"
              }`}
            >
              {item.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

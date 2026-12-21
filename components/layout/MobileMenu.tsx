"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { cta, nav } from "@/content/site";
import { CloseIcon, MenuIcon } from "@/components/ui/Icons";

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) buttonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;

    panelRef.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab" || !rootRef.current) return;
      // Focus trap simple : bouton burger + éléments du panneau.
      const items = Array.from(rootRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) close(false);
    };
    const onResize = () => {
      if (window.matchMedia("(min-width: 1080px)").matches) close(false);
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("resize", onResize);
    };
  }, [open, close]);

  return (
    <div ref={rootRef} className="nav:hidden">
      <button
        ref={buttonRef}
        type="button"
        className="glass flex size-[52px] items-center justify-center rounded-2xl text-white"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <CloseIcon /> : <MenuIcon />}
      </button>

      <div
        ref={panelRef}
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-5 top-[calc(100%+12px)] max-h-[calc(100dvh-96px)] overflow-y-auto overscroll-contain rounded-[28px] border border-white/15 bg-[linear-gradient(160deg,rgba(46,28,92,0.94),rgba(14,9,32,0.96))] p-4 shadow-[0_30px_70px_rgba(0,0,0,0.5)] backdrop-blur-xl"
      >
        <nav aria-label="Navigation mobile">
          <ul className="flex flex-col">
            {nav.map((item) => (
              <li key={item.href} className="border-b border-white/10 last:border-b-0">
                <a
                  href={item.href}
                  onClick={() => close(false)}
                  className="flex min-h-14 items-center justify-between rounded-xl px-3 font-mono text-xl font-semibold"
                >
                  {item.label}
                  <span aria-hidden className="text-[#A78BFA]">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <Link
          href="/demarrer"
          onClick={() => close(false)}
          className="btn btn-primary gloss gloss-soft mt-4 w-full"
        >
          {cta.start}
        </Link>
      </div>
    </div>
  );
}

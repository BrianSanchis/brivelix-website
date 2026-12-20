"use client";

import { useEffect, useRef } from "react";

const ROWS = 21;
const SEGMENTS = 7;
const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
const LEVELS = ["cipher-hi", "cipher-mid", "cipher-lo"] as const;
const TICK_MS = 140;

type Segment = { text: string; level: (typeof LEVELS)[number] };

/** PRNG déterministe : le rendu serveur et le premier rendu client sont identiques. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeRows(rand: () => number): Segment[][] {
  const pick = () => CHARS[Math.floor(rand() * CHARS.length)];
  return Array.from({ length: ROWS }, () =>
    Array.from({ length: SEGMENTS }, () => {
      const len = 7 + Math.floor(rand() * 9);
      const r = rand();
      return {
        text: Array.from({ length: len }, pick).join(""),
        level: r < 0.22 ? "cipher-hi" : r < 0.6 ? "cipher-mid" : "cipher-lo",
      };
    }),
  );
}

const INITIAL = makeRows(mulberry32(20261221));

export function CipherSphere() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const spans = Array.from(root.querySelectorAll<HTMLSpanElement>("[data-seg]"));
    let timer: number | undefined;

    const tick = () => {
      for (const span of spans) {
        if (Math.random() > 0.18) continue;
        const node = span.firstChild as Text | null;
        if (!node) continue;
        const chars = node.data.split("");
        const body = chars.length - 3; // garde le suffixe « :.. »
        for (let i = 0; i < body; i++) {
          if (Math.random() < 0.35) chars[i] = CHARS[Math.floor(Math.random() * CHARS.length)];
        }
        node.data = chars.join("");
        if (Math.random() < 0.15) {
          span.className = LEVELS[Math.floor(Math.random() * LEVELS.length)];
        }
      }
    };

    const start = () => {
      if (timer === undefined) timer = window.setInterval(tick, TICK_MS);
    };
    const stop = () => {
      window.clearInterval(timer);
      timer = undefined;
    };

    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()), {
      rootMargin: "100px",
    });
    io.observe(root);
    const onVisibility = () => (document.hidden ? stop() : null);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      stop();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden
      className="cipher relative flex w-[min(100%,720px)] flex-col items-center overflow-hidden select-none"
    >
      {INITIAL.map((row, r) => (
        <div key={r} className="flex gap-[1ch]">
          {row.map((seg, s) => (
            <span key={s} data-seg className={seg.level}>
              {seg.text + ":.."}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

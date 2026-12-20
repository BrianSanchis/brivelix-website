"use client";

import { useEffect, useRef } from "react";

const SRC = "/encryption.webm";
/** Image affichée (figée) quand l’utilisateur préfère réduire les animations. */
const STILL_TIME = 1.2;

/**
 * Sphère de texte chiffré (vidéo en boucle).
 * Chargée à l’approche de la section, mise en pause hors écran,
 * figée si `prefers-reduced-motion: reduce`.
 */
export function EncryptionVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const load = () => {
      if (video.getAttribute("src")) return;
      video.src = SRC;
      if (reduce) {
        video.addEventListener("loadedmetadata", () => (video.currentTime = STILL_TIME), {
          once: true,
        });
        video.load();
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          load();
          if (!reduce) video.play().catch(() => {});
        } else if (!video.paused) {
          video.pause();
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      aria-hidden
      muted
      loop
      playsInline
      preload="none"
      disablePictureInPicture
      className="encryption-video pointer-events-none absolute top-1/2 left-1/2 w-[190vw] max-w-none -translate-x-1/2 -translate-y-1/2 select-none md:w-[min(1280px,120vw)]"
    />
  );
}

"use client";

import { useEffect, useRef } from "react";

/** Variantes encodées dans /public (voir README) : 720p sur mobile, MP4 si WebM/VP9 absent. */
const SOURCES = {
  webm: { large: "/encryption.webm", small: "/encryption-720.webm" },
  mp4: { large: "/encryption.mp4", small: "/encryption-720.mp4" },
} as const;
/** Image fixe (extraite à 1,2 s) : affichée avant la lecture, et seule en mouvement réduit. */
const POSTER = "/encryption-poster.jpg";

type NetworkInfo = { saveData?: boolean };

/**
 * Sphère de texte chiffré (vidéo en boucle).
 * Chargée à l’approche de la section, mise en pause hors écran. Jamais
 * chargée en mouvement réduit ni en mode économie de données : l’image fixe suffit.
 */
export function EncryptionVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: NetworkInfo }).connection?.saveData;
    if (reduce || saveData) return;

    const small = window.matchMedia("(max-width: 767px)").matches;
    const format = video.canPlayType('video/webm; codecs="vp9"') ? "webm" : "mp4";
    const src = SOURCES[format][small ? "small" : "large"];

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!video.getAttribute("src")) video.src = src;
          video.play().catch(() => {});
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
      poster={POSTER}
      disablePictureInPicture
      className="encryption-video pointer-events-none absolute top-1/2 left-1/2 w-[190vw] max-w-none -translate-x-1/2 -translate-y-1/2 select-none md:w-[min(1280px,120vw)]"
    />
  );
}

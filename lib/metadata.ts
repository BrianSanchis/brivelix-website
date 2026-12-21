import type { Metadata } from "next";
import { site } from "@/content/site";

/** Image de partage générée par app/opengraph-image.tsx, réutilisée par toutes les pages. */
const ogImage = { url: "/opengraph-image", width: 1200, height: 630, alt: site.title };

/**
 * Métadonnées complètes d’une page. Next.js fusionne `openGraph` et `twitter`
 * de façon superficielle : chaque page doit donc les redéclarer en entier,
 * sinon elle hérite du titre et de l’URL de l’accueil (et perd l’image).
 */
export function pageMetadata({
  title,
  description,
  path,
  index = true,
}: {
  /** Titre de la page ; `null` pour l’accueil (titre par défaut du site). */
  title: string | null;
  description: string;
  path: `/${string}`;
  index?: boolean;
}): Metadata {
  const fullTitle = title ? `${title} · ${site.name}` : site.title;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "fr_FR",
      siteName: site.name,
      title: fullTitle,
      description,
      url: path,
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [ogImage] },
    ...(index ? {} : { robots: { index: false, follow: true } }),
  };
}

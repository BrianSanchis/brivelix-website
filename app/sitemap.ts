import type { MetadataRoute } from "next";
import { legal } from "@/content/legal";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // Les mentions légales n’y entrent qu’une fois complétées (voir content/legal.ts).
  const paths = ["", "/securite", "/demarrer", ...(legal.ready ? ["/mentions-legales"] : [])];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}

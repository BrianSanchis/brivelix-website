import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: "%s · Brivelix",
  },
  description: site.description,
  applicationName: site.name,
  // Open Graph, Twitter et canonical sont définis page par page (lib/metadata.ts).
};

export const viewport: Viewport = {
  themeColor: "#0B0716",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${inter.variable} ${jetbrains.variable}`}>
      <body>
        <a
          href="#contenu"
          className="sr-only rounded-xl bg-white px-4 py-3 font-medium text-[#4C1D95] focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100]"
        >
          Aller au contenu
        </a>
        {children}
      </body>
    </html>
  );
}

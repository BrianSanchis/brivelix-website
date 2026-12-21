import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { gradientSrc, logoSrc } from "@/lib/og-assets";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 72,
        background: "radial-gradient(circle at 80% 0%, #3b1a7a, #0B0716 60%)",
        color: "#fff",
      }}
    >
      <div
        style={{
          width: 380,
          height: 380,
          borderRadius: 88,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 18,
          backgroundImage: `url(${gradientSrc})`,
          backgroundSize: "380px 380px",
          border: "1px solid rgba(255,255,255,.3)",
          boxShadow: "0 40px 90px rgba(88,28,135,.6)",
        }}
      >
        {}
        <img src={logoSrc} width={175} height={175} alt="" />
        <div style={{ fontSize: 54, fontWeight: 700, color: "#F1EDFF" }}>Brivelix</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", maxWidth: 560 }}>
        <div style={{ fontSize: 24, color: "#C4B5FD", letterSpacing: 3 }}>STUDIO SAAS · LYON</div>
        <div style={{ fontSize: 58, fontWeight: 800, lineHeight: 1.1, marginTop: 20 }}>
          On conçoit, code et fait grandir votre SaaS.
        </div>
      </div>
    </div>,
    size,
  );
}

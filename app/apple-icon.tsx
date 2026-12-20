import { ImageResponse } from "next/og";
import { logoSrc } from "@/lib/og-assets";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #7C3AED, #4C1D95)",
      }}
    >
      {}
      <img src={logoSrc} width={120} height={120} alt="" />
    </div>,
    size,
  );
}

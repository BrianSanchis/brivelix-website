import { ImageResponse } from "next/og";
import { logoSrc } from "@/lib/og-assets";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default async function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 16,
        background: "linear-gradient(135deg, #7C3AED, #4C1D95)",
      }}
    >
      {}
      <img src={logoSrc} width={46} height={46} alt="" />
    </div>,
    size,
  );
}

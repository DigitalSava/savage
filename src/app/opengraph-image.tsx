import { ImageResponse } from "next/og";

import { siteConfig } from "@/config/site";

export const alt = siteConfig.ogImageAlt;
export const contentType = "image/png";
export const size = {
  height: 630,
  width: 1200,
};

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "center",
          background: "#000000",
          color: "#f4f4f5",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          justifyContent: "space-between",
          padding: "76px",
          width: "100%",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 32,
            justifyContent: "space-between",
            letterSpacing: "6px",
            textTransform: "uppercase",
            width: "100%",
          }}
        >
          <span>{siteConfig.name}</span>
          <span>Design Studio</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 28, width: "100%" }}>
          <div style={{ fontSize: 104, lineHeight: 0.92 }}>
            Branding con estrategia, carácter y dirección visual.
          </div>
          <div style={{ color: "#a1a1aa", fontSize: 32, maxWidth: 840 }}>
            {siteConfig.description}
          </div>
        </div>
      </div>
    ),
    size,
  );
}

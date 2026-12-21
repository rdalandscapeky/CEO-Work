import { ImageResponse } from "next/og";

import { siteConfig } from "@/lib/site-config";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${siteConfig.name}: ${siteConfig.tagline}`;

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#10140f", color: "white" }}>
        <div style={{ fontSize: 88, color: "#d4b168" }}>{siteConfig.name}</div>
        <div style={{ fontSize: 44, marginTop: 24 }}>Lawn care, landscaping and snow removal in Louisville</div>
        <div style={{ fontSize: 40, marginTop: 48 }}>{`Free estimates · ${siteConfig.phone}`}</div>
      </div>
    ),
    size,
  );
}

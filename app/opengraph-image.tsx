import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#08090b",
          backgroundImage:
            "radial-gradient(circle at 15% 20%, rgba(124,92,255,0.22), transparent 45%)",
          color: "#f4f4f6",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, color: "#7c5cff" }}>
          PORTFOLIO
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 92, fontWeight: 700, lineHeight: 1.05 }}>
            {site.name}
          </div>
          <div style={{ display: "flex", marginTop: 18, fontSize: 42, color: "#c9c9d3" }}>
            {site.role}
          </div>
          <div style={{ display: "flex", marginTop: 36, fontSize: 28, color: "#9a9aa6" }}>
            Java · Spring Boot · PostgreSQL · React
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#9a9aa6" }}>
          {site.url.replace("https://", "")}
        </div>
      </div>
    ),
    { ...size },
  );
}

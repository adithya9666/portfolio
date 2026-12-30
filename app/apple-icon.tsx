import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#08090b",
          backgroundImage: "radial-gradient(circle at 30% 25%, rgba(124,92,255,0.45), transparent 65%)",
          color: "#f4f4f6",
          fontSize: 84,
          fontWeight: 700,
          letterSpacing: -3,
        }}
      >
        AR
      </div>
    ),
    { ...size },
  );
}

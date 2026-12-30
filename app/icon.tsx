import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

// Original monogram: "AR" on the site's dark background with the violet accent.
export default function Icon() {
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
          border: "2px solid #7c5cff",
          borderRadius: 8,
          color: "#f4f4f6",
          fontSize: 15,
          fontWeight: 700,
          letterSpacing: -0.5,
        }}
      >
        AR
      </div>
    ),
    { ...size },
  );
}

import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 16,
          fontWeight: 700,
          background: "#0B0F14",
          color: "#45D0C0",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 7,
          fontFamily: "monospace",
          border: "1px solid #223041",
        }}
      >
        AS
      </div>
    ),
    { ...size }
  );
}

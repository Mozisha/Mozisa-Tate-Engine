import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Mozisha Taste Engine – Human-Led AI Orchestration";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(160deg, #220040 0%, #4c1182 40%, #7D21CD 70%, #a855f7 100%)",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 80,
          height: 80,
          borderRadius: 20,
          background: "rgba(255,255,255,0.15)",
          marginBottom: 32,
        }}
      >
        <span style={{ fontSize: 40, fontWeight: 800, color: "white" }}>M</span>
      </div>
      <div
        style={{
          fontSize: 52,
          fontWeight: 800,
          color: "white",
          textAlign: "center",
          lineHeight: 1.2,
          maxWidth: 800,
        }}
      >
        Mozisha Taste Engine
      </div>
      <div
        style={{
          fontSize: 24,
          color: "rgba(235,213,255,0.8)",
          textAlign: "center",
          marginTop: 16,
          maxWidth: 600,
          lineHeight: 1.4,
        }}
      >
        Turn every AI rejection into a reusable constraint
      </div>
    </div>,
    { ...size }
  );
}

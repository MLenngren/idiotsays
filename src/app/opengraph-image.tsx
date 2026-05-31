import { ImageResponse } from "next/og";

export const runtime = "edge";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 64,
          backgroundColor: "#0f0f0f",
          backgroundImage:
            "radial-gradient(800px 400px at 15% 20%, rgba(249,115,22,0.28), transparent 55%), radial-gradient(700px 350px at 85% 35%, rgba(168,85,247,0.24), transparent 55%)",
          color: "#f5f5f5",
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
          <div style={{ fontSize: 80, fontWeight: 800, letterSpacing: -2 }}>
            idiot
          </div>
          <div style={{ fontSize: 80, fontWeight: 800, letterSpacing: -2, color: "#f97316" }}>
            says
          </div>
        </div>
        <div
          style={{
            marginTop: 18,
            fontSize: 34,
            lineHeight: 1.2,
            color: "#d4d4d4",
            maxWidth: 980,
          }}
        >
          Currently between bad decisions. Something funny is on the way.
        </div>
        <div style={{ marginTop: 28, fontSize: 22, color: "#737373" }}>
          idiotsays.com
        </div>
      </div>
    ),
    size,
  );
}

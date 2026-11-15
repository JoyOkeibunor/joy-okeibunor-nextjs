import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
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
          padding: 90,
          background: "radial-gradient(circle at 80% 20%, #3a2463 0%, #140e1e 55%, #0d0914 100%)",
          color: "#f6f1e7",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ fontSize: 26, letterSpacing: 8, color: "#cdab68", textTransform: "uppercase" }}>
          {profile.eyebrow}
        </div>
        <div style={{ fontSize: 110, marginTop: 24, lineHeight: 1 }}>{profile.name}</div>
        <div style={{ width: 160, height: 2, background: "#cdab68", marginTop: 36 }} />
        <div style={{ fontSize: 36, marginTop: 36, color: "#d3c5f0", maxWidth: 900 }}>{profile.tagline}</div>
      </div>
    ),
    size,
  );
}

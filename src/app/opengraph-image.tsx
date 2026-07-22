import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const runtime = "nodejs";
export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#0a0a0c",
          // background:
          //   "radial-gradient(circle at 20% 0%, rgba(139,92,246,0.35), transparent 50%), radial-gradient(circle at 80% 100%, rgba(59,130,246,0.25), transparent 50%), #0a0a0c",
          color: "white",
          padding: "80px",
          fontFamily: "system-ui, sans-serif"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "white",
              color: "#0a0a0c",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
              fontWeight: 800
            }}
          >
            AQ
          </div>
          <div style={{ fontSize: 22, opacity: 0.8 }}>{site.url.replace("https://", "")}</div>
        </div>

        <div style={{ marginTop: "auto", display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 28, opacity: 0.7, letterSpacing: 4, textTransform: "uppercase" }}>
            {site.shortRole}
          </div>
          <div
            style={{
              marginTop: 24,
              fontSize: 96,
              fontWeight: 700,
              lineHeight: 1.05,
              maxWidth: 1000,
              letterSpacing: -2
            }}
          >
            {site.name}
          </div>
          <div style={{ marginTop: 24, fontSize: 32, opacity: 0.85, maxWidth: 950 }}>
            {site.tagline}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}

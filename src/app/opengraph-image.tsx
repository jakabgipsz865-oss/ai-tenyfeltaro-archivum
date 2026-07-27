import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const runtime = "edge";
export const alt = siteConfig.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "#2a2724",
          color: "#f3ede0",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 6,
              border: "2px solid rgba(255,255,255,0.4)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
              fontWeight: 800,
              fontFamily: "monospace",
              color: "#f3ede0",
            }}
          >
            TA
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: -0.5 }}>
            AI Tényfeltáró Archívum
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 50, fontWeight: 700, lineHeight: 1.2, maxWidth: 980 }}>
            Dokumentumokból összefüggések. Forrásokból ellenőrizhető történetek.
          </div>
          <div style={{ fontSize: 24, color: "#b9ae9b", maxWidth: 900, fontFamily: "sans-serif" }}>
            Mesterséges intelligenciával támogatott civil dokumentumfeldolgozó és
            ügyarchiváló rendszer
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}

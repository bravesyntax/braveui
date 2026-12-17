import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";

const logo = `data:image/png;base64,${readFileSync(join(process.cwd(), "public/brand/logo-on-dark.png")).toString("base64")}`;

export const ogSize = { width: 1200, height: 630 };

/** Shared Open Graph card: dark background, emerald glow, logo and a title. */
export function ogImage({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "radial-gradient(circle at 15% 0%, #065f46 0%, #09090b 55%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} width={325} height={48} alt="" />
          <div
            style={{
              display: "flex",
              fontSize: 26,
              fontWeight: 800,
              padding: "6px 12px",
              borderRadius: 10,
              background: "white",
              color: "#09090b",
              letterSpacing: 2,
            }}
          >
            UI
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 26, color: "#34d399", textTransform: "uppercase", letterSpacing: 4 }}>{eyebrow}</div>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, marginTop: 12, letterSpacing: -2 }}>{title}</div>
          <div style={{ fontSize: 30, color: "#a1a1aa", marginTop: 20, maxWidth: 950 }}>{subtitle}</div>
        </div>
      </div>
    ),
    ogSize,
  );
}

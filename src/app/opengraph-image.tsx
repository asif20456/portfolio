import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const alt = "Asif Web Developer — Modern Web Development";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0F172A",
          padding: "72px",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "56px",
              height: "56px",
              borderRadius: "16px",
              backgroundColor: "#2563EB",
              fontSize: "30px",
              fontWeight: 700,
            }}
          >
            A
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "22px",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.72)",
            }}
          >
            {siteConfig.brand}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div
            style={{
              display: "flex",
              fontSize: "76px",
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              maxWidth: "940px",
            }}
          >
            Modern websites and web applications.
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "rgba(255,255,255,0.62)",
              maxWidth: "880px",
              lineHeight: 1.4,
            }}
          >
            {`${siteConfig.role} · Next.js · React · TypeScript`}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            fontSize: "22px",
            color: "#F5B942",
          }}
        >
          <div
            style={{
              width: "44px",
              height: "4px",
              backgroundColor: "#F5B942",
              borderRadius: "999px",
            }}
          />
          asifwebdeveloper.com
        </div>
      </div>
    ),
    size,
  );
}

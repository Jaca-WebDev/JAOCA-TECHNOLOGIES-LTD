import { ImageResponse } from "next/og";

export const alt = "JAOCA TECHNOLOGIES LTD: ideas into working digital products";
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
          justifyContent: "space-between",
          padding: 72,
          background: "radial-gradient(900px 600px at 85% 15%, #6b1b26, #0E0B0C 65%)",
          color: "#F4EEE6",
        }}
      >
        <svg width="220" height="102" viewBox="0 0 728 338">
          <path d="M405 8h92L281 316c-7 9-16 14-28 14H34C19 330 8 319 8 304v-16c0-15 11-26 26-26h192c9 0 15-4 20-10L405 8Z" fill="#F4EEE6" />
          <path d="M512 56 720 330H624L512 180 400 330H304L512 56Z" fill="#C8323A" />
          <path d="M512 258 563 330H461L512 258Z" fill="#5A1219" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, lineHeight: 1.05, letterSpacing: -1 }}>We turn ideas into working digital products.</div>
          <div style={{ marginTop: 28, fontSize: 26, letterSpacing: 8, color: "#C9A27E" }}>JAOCA TECHNOLOGIES LTD</div>
        </div>
      </div>
    ),
    size,
  );
}

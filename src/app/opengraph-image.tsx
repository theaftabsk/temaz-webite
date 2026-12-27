import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "TEAMZ — Digital Product Development";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 84px",
          background: "linear-gradient(135deg, #0A172A 0%, #10233E 55%, #1D4A82 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Row: Abstract T Monogram + TEAMZ Wordmark */}
        <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
          <svg
            width="76"
            height="76"
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect width="36" height="36" rx="9" fill="#FFFFFF" />
            <path
              d="M8.5 11C8.5 10.1716 9.17157 9.5 10 9.5H20.5V14H19.5V25C19.5 25.8284 18.8284 26.5 18 26.5H15.5C14.6716 26.5 14 25.8284 14 25V14H10C9.17157 14 8.5 13.3284 8.5 12.5V11Z"
              fill="#10233E"
            />
            <path
              d="M21.5 9.5H26C26.8284 9.5 27.5 10.1716 27.5 11V12.5C27.5 13.3284 26.8284 14 26 14H21.5V9.5Z"
              fill="#368BD0"
            />
          </svg>

          <div
            style={{
              display: "flex",
              fontSize: "52px",
              fontWeight: 800,
              letterSpacing: "-0.03em",
            }}
          >
            <span>TEAM</span>
            <span style={{ color: "#368BD0" }}>Z</span>
          </div>
        </div>

        {/* Middle: Tagline & Core Message */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "22px",
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: "#368BD0",
              textTransform: "uppercase",
            }}
          >
            DIGITAL PRODUCT DEVELOPMENT
          </div>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 800,
              lineHeight: 1.1,
              color: "#FFFFFF",
            }}
          >
            Ideas to Digital Reality.
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#CBD5E1",
              fontWeight: 500,
            }}
          >
            We Understand. We Design. We Develop.
          </div>
        </div>

        {/* Bottom: 3 Services */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "24px",
            fontSize: "22px",
            fontWeight: 600,
            color: "#EAF4FC",
            borderTop: "1px solid rgba(255,255,255,0.16)",
            paddingTop: "24px",
          }}
        >
          <span>Custom Software Development</span>
          <span style={{ color: "#368BD0" }}>•</span>
          <span>UI/UX Design</span>
          <span style={{ color: "#368BD0" }}>•</span>
          <span>App Development</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

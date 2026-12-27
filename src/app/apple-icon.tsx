import { ImageResponse } from "next/og";

export const runtime = "edge";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#10233E",
          borderRadius: "36px",
        }}
      >
        <svg
          width="112"
          height="112"
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M8.5 11C8.5 10.1716 9.17157 9.5 10 9.5H20.5V14H19.5V25C19.5 25.8284 18.8284 26.5 18 26.5H15.5C14.6716 26.5 14 25.8284 14 25V14H10C9.17157 14 8.5 13.3284 8.5 12.5V11Z"
            fill="#FFFFFF"
          />
          <path
            d="M21.5 9.5H26C26.8284 9.5 27.5 10.1716 27.5 11V12.5C27.5 13.3284 26.8284 14 26 14H21.5V9.5Z"
            fill="#368BD0"
          />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}

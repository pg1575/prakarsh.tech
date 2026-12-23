import { ImageResponse } from "next/og";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";
// The site icon on a full-bleed square, for phone home screens.
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#5710cc" }}>
        <svg width="180" height="180" viewBox="0 0 64 64">
          <path d="M18 12h18c10 0 16 5 16 13l-34 7z" fill="#f3eeff" /><path d="M29 21h7c3 0 5 1.5 5 4l-12 2.5z" fill="#5710cc" /><path d="M22 37l33-6.8C53 36 47 39 40 39h-7v14H22z" fill="#ff6a2b" />
        </svg>
      </div>
    ),
    size
  );
}

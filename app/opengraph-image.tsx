import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Prakarsh Goel — Data Science, QA and AI/ML";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  const photo = await readFile(join(process.cwd(), "public/images/og-photo.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#08070a", color: "#ece9f5", padding: 64, fontFamily: "monospace" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, paddingRight: 48 }}>
          <div style={{ display: "flex", fontSize: 30, color: "#9d97b8" }}>prakarsh.tech</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 104, fontWeight: 400, letterSpacing: -4, lineHeight: 0.95 }}>Prakarsh</div>
            <div style={{ fontSize: 104, fontWeight: 400, letterSpacing: -4, lineHeight: 0.95, color: "#b06dff" }}>Goel.</div>
            <div style={{ fontSize: 34, marginTop: 28, color: "#c9c4dd" }}>{"> Data Science · QA · AI/ML"}</div>
          </div>
          <div style={{ display: "flex", height: 14, width: 420, background: "#8e1cff" }} />
        </div>
        <img src={src} width={400} height={500} style={{ objectFit: "cover", alignSelf: "center" }} />
      </div>
    ),
    size
  );
}

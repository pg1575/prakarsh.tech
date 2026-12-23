import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Prakarsh Goel builds models, then breaks them.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  const photo = await readFile(join(process.cwd(), "public/images/og-photo.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;
  const line = { display: "flex", fontSize: 104, lineHeight: 1.02, letterSpacing: -5, fontWeight: 700 } as const;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#5710cc", color: "#f3eeff" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, padding: "56px 0 56px 60px" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={line}>Prakarsh Goel</div>
            <div style={line}>builds models,</div>
            <div style={{ ...line, color: "#ff6a2b" }}>then breaks</div>
            <div style={line}>them.</div>
          </div>
          <div style={{ display: "flex", fontSize: 30 }}>QA intern, reinforcement learning. prakarsh.tech</div>
        </div>
        <img src={src} width={400} height={630} style={{ objectFit: "cover" }} />
      </div>
    ),
    size
  );
}

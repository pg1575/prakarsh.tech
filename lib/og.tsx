import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = { width: 1200, height: 630 };

// Shared share-card layout. `accent` is the line set in orange.
export async function card(lines: string[], accent: number, note: string, photo?: boolean, fontSize = 124) {
  const root = process.cwd();
  const font = await readFile(join(root, "lib/archivo-og.ttf"));
  const src = photo ? `data:image/jpeg;base64,${(await readFile(join(root, "public/images/og-photo.jpg"))).toString("base64")}` : null;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#5710cc", color: "#f3eeff", fontFamily: "Archivo" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, padding: "52px 48px 52px 60px" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {lines.map((l, i) => <div key={l} style={{ display: "flex", fontSize, lineHeight: 0.98, letterSpacing: -2, color: i === accent ? "#ff6a2b" : "#f3eeff" }}>{l}</div>)}
          </div>
          <div style={{ display: "flex", fontSize: 32, lineHeight: 1.25 }}>{note}</div>
        </div>
        {src && <img src={src} width={400} height={630} style={{ objectFit: "cover", transform: "scaleX(-1)" }} />}
      </div>
    ),
    { ...size, fonts: [{ name: "Archivo", data: font, weight: 800, style: "normal" }] }
  );
}

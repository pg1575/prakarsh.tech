// Refreshes content/playlist.json from your public YouTube Music playlist.
// Run: node scripts/sync-playlist.mjs   (then commit + push to redeploy)
import { writeFileSync } from "node:fs";
const LIST = "PLRGI32KeHAT0";
const ctx = { client: { clientName: "WEB_REMIX", clientVersion: "1.20241023.01.00", hl: "en", gl: "IN" } };
const post = async (body) => (await fetch("https://music.youtube.com/youtubei/v1/browse?prettyPrint=false", {
  method: "POST", headers: { "Content-Type": "application/json", Origin: "https://music.youtube.com", Referer: "https://music.youtube.com/" },
  body: JSON.stringify({ context: ctx, ...body }) })).json();
const items = (o, L = []) => { if (o && typeof o === "object") { if (o.musicResponsiveListItemRenderer) L.push(o.musicResponsiveListItemRenderer); Object.values(o).forEach((v) => items(v, L)); } return L; };
const token = (o) => { const s = JSON.stringify(o); const m = [...s.matchAll(/"continuationCommand":\{"token":"([^"]+)"/g)]; return m.length ? m[m.length - 1][1] : null; };
const txt = (it, i) => (it.flexColumns?.[i]?.musicResponsiveListItemFlexColumnRenderer?.text?.runs ?? []).map((r) => r.text).join("");
const clean = (t) => t.replace(/\s*[([][^)\]]*(official|video|audio|lyric|8d|full song|visualizer|hd|4k)[^)\]]*[)\]]/gi, "").split(/\s+\|\s+/)[0].replace(/\s*(Lyrical Video|Full Video|Song Video|Official Video|Video Song|Full Song|Lyric Video)\b.*$/i, "").trim();
const parse = (it) => {
  const id = it.playlistItemData?.videoId;
  const thumbs = it.thumbnail?.musicThumbnailRenderer?.thumbnail?.thumbnails ?? [];
  const t = thumbs[thumbs.length - 1]?.url ?? "";
  const album = txt(it, 2);
  return { title: clean(txt(it, 0)) || txt(it, 0), artist: txt(it, 1), album: /^[A-Z][a-z]{2} \d{1,2}, \d{4}$/.test(album) ? "" : album,
    time: it.fixedColumns?.[0]?.musicResponsiveListItemFixedColumnRenderer?.text?.runs?.[0]?.text ?? "", id,
    thumb: t.includes("googleusercontent") ? t.replace(/=w\d+-h\d+.*$/, "=w120-h120-l90-rj") : `https://i.ytimg.com/vi/${id}/mqdefault.jpg` };
};
let r = await post({ browseId: `VL${LIST}` });
const seen = new Set(); const tracks = [];
const add = (o) => { let n = 0; for (const it of items(o)) { const p = parse(it); if (p.id && !seen.has(p.id)) { seen.add(p.id); tracks.push(p); n++; } } return n; };
add(r);
for (let t = token(r), i = 0; t && i < 50; i++) { r = await post({ continuation: t }); if (!add(r)) break; t = token(r); }
writeFileSync(new URL("../content/playlist.json", import.meta.url), JSON.stringify({ name: "Prakiiiii", url: `https://music.youtube.com/playlist?list=${LIST}`, syncedAt: new Date().toISOString().slice(0, 10), tracks }));
console.log(`Synced ${tracks.length} tracks`);

import { map } from "@/content/extra";
const ESRI = "https://server.arcgisonline.com/ArcGIS/rest/services";

// Static dark map from Esri Dark Gray Canvas tiles (no API key). Attribution is required and shown.
export default function MapCard() {
  const n = 2 ** map.zoom;
  const xt = ((map.lon + 180) / 360) * n;
  const rad = (map.lat * Math.PI) / 180;
  const yt = ((1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2) * n;
  const x0 = Math.floor(xt) - 1, y0 = Math.floor(yt) - 1;
  const ox = (xt - x0) * 256, oy = (yt - y0) * 256;
  const tiles = [];
  for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) tiles.push({ x: x0 + x, y: y0 + y });
  return (
    <div className="card">
      <div className="map">
        <div className="map-tiles" style={{ left: `calc(50% - ${ox.toFixed(0)}px)`, top: `calc(50% - ${oy.toFixed(0)}px)` }}>
          {tiles.map((t) => (
            <span key={`${t.x}-${t.y}`} style={{ position: "relative", width: 256, height: 256 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${ESRI}/Canvas/World_Dark_Gray_Base/MapServer/tile/${map.zoom}/${t.y}/${t.x}`} alt="" loading="lazy" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${ESRI}/Canvas/World_Dark_Gray_Reference/MapServer/tile/${map.zoom}/${t.y}/${t.x}`} alt="" loading="lazy" style={{ position: "absolute", inset: 0 }} />
            </span>
          ))}
        </div>
        <span className="map-pin" />
        <span className="map-label">Electronic City</span>
        <span className="map-tag label tiny">Location</span>
        <span className="map-attr">© Esri · HERE · OpenStreetMap</span>
      </div>
      <div className="map-foot">
        <span>📍 {map.label}</span>
        <span className="label">Live · esri</span>
      </div>
    </div>
  );
}

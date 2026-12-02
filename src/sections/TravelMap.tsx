import { india } from "../content/india";
import { travel } from "../content/profile";

const TILT = 0.58; // vertical squash that makes the map read as a surface seen at an angle
const GAP = 8; // distance between grains
const LIFT = 65; // peak height per unit of heat
const TOP = 170; // headroom for peaks, pins and labels
const DEPTH = 18; // thickness of the slab under the grains

const rings = india.path.split("Z").filter(Boolean).map((r) => r.slice(1).split("L").map((p) => p.split(" ").map(Number)));

// Even-odd ray cast against every ring of the outline.
function onLand(x: number, y: number) {
  let inside = false;
  for (const ring of rings) {
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [ax, ay] = ring[i], [bx, by] = ring[j];
      if (ay > y !== by > y && x < ax + ((y - ay) / (by - ay)) * (bx - ax)) inside = !inside;
    }
  }
  return inside;
}

const places = travel.places.map((p) => {
  const [x, y] = india.project(p.lon, p.lat);
  return { ...p, x, y };
});

// Total heat sets a grain's height; the strongest single place sets its colour.
function grain(x: number, y: number) {
  const parts = places.map((p) => p.heat * Math.exp(-((x - p.x) ** 2 + (y - p.y) ** 2) / 288));
  const heat = Math.min(2, parts.reduce((a, b) => a + b, 0));
  return { x, y: y * TILT, heat, color: places[parts.indexOf(Math.max(...parts))].color };
}

const dot = (x: number, y: number) => `M${x.toFixed(1)} ${y.toFixed(1)}h0`;

// Rows run north to south, so nearer columns paint over farther ones.
let flat = "";
const raised: ReturnType<typeof grain>[] = [];
for (let y = GAP / 2, row = 0; y < india.height; y += GAP, row++) {
  for (let x = row % 2 ? GAP : GAP / 2; x < india.width; x += GAP) {
    if (!onLand(x, y)) continue;
    const g = grain(x, y);
    if (g.heat < 0.12) flat += dot(g.x, g.y);
    else raised.push(g);
  }
}

// A grain exactly at each place, so coastal spots the grid barely touches still get a full peak.
for (const p of places) raised.push({ x: p.x, y: p.y * TILT, heat: p.heat, color: p.color });
raised.sort((a, b) => a.y - b.y);

export function TravelMap() {
  return (
    <div className="travel">
      <div>
        <h3 className="travel__title">Places I’ve been</h3>
        <p className="travel__intro">{travel.intro}</p>
      </div>
      <svg className="travel__map" viewBox={`0 ${-TOP} ${india.width} ${Math.ceil(india.height * TILT) + TOP + DEPTH + 6}`} role="group" aria-label="Heat map of India showing places I have visited">
        {[DEPTH, DEPTH * 0.66, DEPTH * 0.33].map((d) => <path key={d} className="travel__slab" d={flat} transform={`translate(0 ${d})`} />)}
        <path className="travel__grain" d={flat} />
        {raised.map(({ x, y, heat, color }) => (
          <g key={`${x} ${y} ${heat}`} style={{ color: `color-mix(in srgb, ${color} ${Math.round(Math.min(1, heat * 1.4) * 100)}%, var(--color-border-strong))` }}>
            <path className="travel__column" d={`M${x} ${y.toFixed(1)}v${(-heat * LIFT).toFixed(1)}`} />
            <path className="travel__tip" d={dot(x, y - heat * LIFT)} />
          </g>
        ))}
        {places.map((p) => {
          const peak = p.y * TILT - p.heat * LIFT;
          const x = p.x + p.dx, y = peak - 30;
          // Rough text width, only used to keep long labels inside the map.
          const half = p.name.length * 5.5;
          return (
            <g key={p.name} className="travel__place" style={{ color: p.color }} tabIndex={0} role="img" aria-label={p.name}>
              <path className="travel__stem" d={`M${p.x} ${peak}L${x} ${y}`} />
              <circle className="travel__hit" cx={x} cy={y} r="19" />
              <circle className="travel__pin" cx={x} cy={y} r="11" />
              <g className="travel__label" aria-hidden="true" transform={`translate(${Math.min(Math.max(x, half), india.width - half)} ${y - 34})`}>
                <rect x={-half - 8} y="-19" width={half * 2 + 16} height="30" rx="15" />
                <text y="3" textAnchor="middle">{p.name}</text>
              </g>
            </g>
          );
        })}
      </svg>
      <p className="travel__credit">Map shape: <a href="https://github.com/datameet/maps" target="_blank" rel="noreferrer">DataMeet</a>, CC BY 4.0, simplified.</p>
    </div>
  );
}

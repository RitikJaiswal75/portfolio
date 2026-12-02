import { useEffect, useRef, useState, type PointerEvent } from "react";
import { india } from "../content/india";
import { travel } from "../content/profile";
import { createTerrain, FLAT, REST, VIEW, view, type Camera } from "./terrain";

const places = travel.places.map((p) => {
  const [u, v] = india.project(p.lon, p.lat);
  return { ...p, u, v };
});
const SCALE_KM = 500;

function Label({ place: p, ground, camera }: { place: (typeof places)[number]; ground: number; camera: Camera }) {
  const [gx, gy] = view(p.u, p.v, ground, camera);
  // Rough text width, only used to keep long labels inside the map.
  const half = p.name.length * 7.6;
  const x = Math.min(Math.max(gx + p.dx, half + 8), VIEW.w - half - 8);
  return (
    <g className="travel__label" aria-hidden="true" transform={`translate(${x} ${gy - p.up - 48})`}>
      <rect className="travel__drop" x={-half - 5} y="-20" width={half * 2 + 20} height="44" rx="12" />
      <rect className="travel__card" x={-half - 10} y="-25" width={half * 2 + 20} height="44" rx="12" />
      <text y="6" textAnchor="middle">{p.name}</text>
    </g>
  );
}

/** A true-to-scale relief map: flat without script, rising into 3D terrain once it scrolls into view. */
export function TravelMap() {
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const target = useRef<Camera>(REST);
  const wake = useRef(() => {});
  const [scene, setScene] = useState<{ camera: Camera; ground: number[] }>({ camera: FLAT, ground: places.map(() => 0) });
  const [live, setLive] = useState(false);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    let frame = 0, gone = false;
    let observer: IntersectionObserver | undefined, resize: ResizeObserver | undefined;
    const start = async () => {
      const terrain = await createTerrain(canvas.current!);
      if (!terrain || gone) return;
      const ground = places.map((p) => terrain.heightAt(p.u, p.v));
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let camera = still ? REST : FLAT;
      const render = () => {
        terrain.draw(camera);
        setScene({ camera, ground });
      };
      const tick = () => {
        const goal = target.current;
        const ease = (from: number, to: number) => (Math.abs(to - from) < 0.002 ? to : from + (to - from) * 0.07);
        camera = { pitch: ease(camera.pitch, goal.pitch), roll: ease(camera.roll, goal.roll), rise: ease(camera.rise, goal.rise) };
        render();
        const moving = camera.pitch !== goal.pitch || camera.roll !== goal.roll || camera.rise !== goal.rise;
        frame = moving ? requestAnimationFrame(tick) : 0;
      };
      wake.current = () => {
        if (!still && !frame) frame = requestAnimationFrame(tick);
      };
      render();
      setLive(true);
      wake.current();
      resize = new ResizeObserver(render);
      resize.observe(canvas.current!);
    };
    // The heightmap and mesh are only built once the map is nearly on screen.
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        observer!.disconnect();
        start().catch(() => {}); // the flat image stays
      }, { threshold: 0.2 });
      observer.observe(stage.current!);
    }
    return () => {
      gone = true;
      cancelAnimationFrame(frame);
      observer?.disconnect();
      resize?.disconnect();
    };
  }, []);

  const steer = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const box = stage.current!.getBoundingClientRect();
    // Hold still over a pin, so it does not slide away from the pointer.
    if ((e.target as Element).closest(".travel__place")) return;
    target.current = { rise: 1, pitch: 0.2 + ((e.clientY - box.top) / box.height) * 0.8, roll: ((e.clientX - box.left) / box.width - 0.5) * 0.4 };
    wake.current();
  };
  const settle = () => {
    target.current = REST;
    wake.current();
  };

  const { camera, ground } = scene;
  const barY = VIEW.h - 24;

  return (
    <div className="travel">
      <div>
        <h3 className="travel__title">Places I’ve been</h3>
        <p className="travel__intro">{travel.intro}</p>
        <p className="travel__credit">
          Heights exaggerated. Boundary: <a href="https://github.com/datameet/maps" target="_blank" rel="noreferrer">DataMeet</a>, CC BY 4.0.
          Elevation: <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md" target="_blank" rel="noreferrer">Terrain Tiles sources</a>.
        </p>
      </div>
      <div ref={stage} className="travel__map" style={{ aspectRatio: `${VIEW.w} / ${VIEW.h}` }} onPointerMove={steer} onPointerLeave={settle}>
        {!live && (
          <img
            className="travel__relief"
            src="/images/india-relief.webp"
            alt=""
            width={india.width}
            height={india.height}
            loading="lazy"
            style={{ left: `${(view(0, 0, 0, FLAT)[0] / VIEW.w) * 100}%`, top: `${(view(0, 0, 0, FLAT)[1] / VIEW.h) * 100}%`, width: `${(india.width / VIEW.w) * 100}%` }}
          />
        )}
        <canvas ref={canvas} className="travel__terrain" aria-hidden="true" />
        <svg viewBox={`0 0 ${VIEW.w} ${VIEW.h}`} role="group" aria-label="Relief map of India showing places I have visited">
          <path className="travel__scale" d={`M12 ${barY - 6}v12m0-6h${SCALE_KM / india.kmPerPx}m0-6v12`} />
          <text className="travel__scaletext" x="12" y={barY - 14}>{SCALE_KM} km</text>
          {places.map((p, i) => {
            const [gx, gy] = view(p.u, p.v, ground[i], camera);
            const x = gx + p.dx, y = gy - p.up;
            return (
              <g key={p.name} className="travel__place" style={{ color: p.color }} tabIndex={0} role="img" aria-label={p.name}
                onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(-1)} onFocus={() => setActive(i)} onBlur={() => setActive(-1)}>
                <ellipse className="travel__heat" cx={gx} cy={gy} rx={4 + p.heat * 9} ry={(4 + p.heat * 9) * Math.cos(camera.pitch)} />
                <path className="travel__stem" d={`M${gx} ${gy}L${x} ${y}`} />
                <circle className="travel__hit" cx={x} cy={y} r="30" />
                <g className="travel__pin">
                  <circle className="travel__drop" cx={x + 4} cy={y + 4} r="17" />
                  <circle className="travel__head" cx={x} cy={y} r="17" />
                  <circle className="travel__shine" cx={x - 5} cy={y - 5} r="4.5" />
                </g>
              </g>
            );
          })}
          {/* Drawn after every pin, so a neighbouring pin never covers the name. */}
          {active >= 0 && <Label place={places[active]} ground={ground[active]} camera={camera} />}
        </svg>
      </div>
    </div>
  );
}

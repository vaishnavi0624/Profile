import { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent as ReactKeyboardEvent, MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent } from 'react';
import { WORLD, projects, projectById } from '../data/projects';
import { BoatArt, IslandArt } from './IslandArt';

interface Camera {
  x: number;
  y: number;
  k: number;
}

interface SeaChartProps {
  /** Island currently landed on (chart mode) or being toured (preview mode). */
  selectedId: string | null;
  visitedIds: string[];
  onSelect: (id: string) => void;
  /** Chart = pan/zoom freely. Preview = camera is driven by the tour. */
  interactive: boolean;
  reducedMotion: boolean;
  /** Increment to re-land/animate to selectedId again. */
  focusSignal: number;
}

const clampNum = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/* ------------------------------------------------------------------ */
/*  Decorative sea drawn underneath the islands (world coordinates)   */
/* ------------------------------------------------------------------ */
function SeaBackdrop() {
  const route = projects.map((p) => `${p.map.x} ${p.map.y}`).join(' L ');
  return (
    <svg className="sea-svg" width={WORLD.width} height={WORLD.height} viewBox={`0 0 ${WORLD.width} ${WORLD.height}`} aria-hidden="true">
      <defs>
        <radialGradient id="seaGlow" cx="50%" cy="38%" r="75%">
          <stop offset="0%" stopColor="#eef6ee" />
          <stop offset="55%" stopColor="#d9eeee" />
          <stop offset="100%" stopColor="#c6e4da" />
        </radialGradient>
      </defs>
      <rect width={WORLD.width} height={WORLD.height} fill="url(#seaGlow)" />

      {/* latitude / longitude grid */}
      <g stroke="#1e2a4a" strokeOpacity="0.1" strokeWidth="2">
        {Array.from({ length: 11 }, (_, i) => (
          <line key={`v${i}`} x1={(i + 1) * 200} y1="0" x2={(i + 1) * 200} y2={WORLD.height} />
        ))}
        {Array.from({ length: 6 }, (_, i) => (
          <line key={`h${i}`} x1="0" y1={(i + 1) * 200} x2={WORLD.width} y2={(i + 1) * 200} />
        ))}
      </g>
      <g fontFamily="'JetBrains Mono',monospace" fontSize="21" fill="#1e2a4a" opacity="0.45">
        <text x="26" y="60">43°N</text>
        <text x="26" y={WORLD.height - 26}>12°S · home water</text>
        <text x={WORLD.width - 150} y="60">88°E</text>
        <text x={WORLD.width - 170} y={WORLD.height - 26}>151°E</text>
      </g>

      {/* dotted sailing route through every island, in tour order */}
      <path
        className="route-path"
        d={`M ${route}`}
        fill="none"
        stroke="#1e2a4a"
        strokeOpacity="0.5"
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray="0.1 22"
      />

      {/* depth contours */}
      <g fill="none" stroke="#3d8b82" strokeOpacity="0.4" strokeWidth="3">
        <ellipse cx="1200" cy="620" rx="430" ry="270" strokeDasharray="10 14" />
        <ellipse cx="900" cy="320" rx="330" ry="215" strokeDasharray="10 14" />
        <ellipse cx="1920" cy="350" rx="320" ry="210" strokeDasharray="10 14" />
        <ellipse cx="1930" cy="1020" rx="340" ry="220" strokeDasharray="10 14" />
        <ellipse cx="470" cy="1060" rx="310" ry="205" strokeDasharray="10 14" />
        <ellipse cx="1200" cy="1170" rx="360" ry="230" strokeDasharray="10 14" />
      </g>

      {/* waves */}
      <g fill="none" stroke="#3d8b82" strokeOpacity="0.55" strokeWidth="4" strokeLinecap="round">
        <path d="M780 240 q18 -14 36 0 t36 0" />
        <path d="M1540 220 q18 -14 36 0 t36 0" />
        <path d="M830 820 q18 -14 36 0 t36 0" />
        <path d="M1430 850 q18 -14 36 0 t36 0" />
        <path d="M300 700 q18 -14 36 0 t36 0" />
        <path d="M2060 700 q18 -14 36 0 t36 0" />
        <path d="M980 1360 q18 -14 36 0 t36 0" />
        <path d="M1700 1330 q18 -14 36 0 t36 0" />
        <path d="M560 1330 q18 -14 36 0 t36 0" />
      </g>

      {/* a friendly whale */}
      <g transform="translate(1680 600)">
        <g className="whale-bob" stroke="#1e2a4a" strokeOpacity="0.55" strokeWidth="4" fill="none" strokeLinecap="round">
          <path d="M-70 10 C-50 -22 30 -30 62 -6 C78 6 74 18 52 22 C20 28 -52 28 -70 10 Z" fill="#bcd9e8" />
          <path d="M62 -4 C84 -20 96 -18 98 -4 C88 2 76 6 64 6" />
          <path d="M-64 8 q8 18 22 20 M30 24 q6 14 18 16" strokeOpacity="0.4" />
          <circle cx="-38" cy="2" r="4" fill="#1e2a4a" stroke="none" opacity="0.7" />
          <path d="M-8 -24 q6 -14 18 -16" />
        </g>
      </g>

      {/* slow clouds drifting over the chart */}
      <g transform="translate(310 190)" opacity="0.75">
        <g className="sea-cloud-drift" fill="#fffdf6" stroke="#1e2a4a" strokeWidth="3">
          <path d="M-52 12 a26 26 0 0 1 24 -36 a34 34 0 0 1 60 -8 a24 24 0 0 1 32 20 a22 22 0 0 1 -12 24 z" />
        </g>
      </g>
      <g transform="translate(2080 1180)" opacity="0.7">
        <g className="sea-cloud-drift sea-cloud-drift-slow" fill="#fffdf6" stroke="#1e2a4a" strokeWidth="3">
          <path d="M-44 10 a22 22 0 0 1 20 -30 a28 28 0 0 1 50 -6 a20 20 0 0 1 26 16 a18 18 0 0 1 -10 20 z" />
        </g>
      </g>

      {/* sea names */}
      <g fill="#1e2a4a">
        <text x="1200" y="120" textAnchor="middle" fontFamily="'Instrument Serif',serif" fontStyle="italic" fontSize="58" opacity="0.5">
          The Azure Byte Sea
        </text>
        <text x="900" y="548" textAnchor="middle" fontFamily="'Caveat',cursive" fontSize="42" opacity="0.55" transform="rotate(-4 900 548)">
          bay of fair prices
        </text>
        <text x="1520" y="560" textAnchor="middle" fontFamily="'Caveat',cursive" fontSize="42" opacity="0.55" transform="rotate(4 1520 560)">
          the realtime strait
        </text>
        <text x="1120" y="1420" textAnchor="middle" fontFamily="'Caveat',cursive" fontSize="42" opacity="0.55">
          home water · navi mumbai
        </text>
        <text x="2150" y="790" textAnchor="middle" fontFamily="'Caveat',cursive" fontSize="40" opacity="0.55" transform="rotate(90 2150 790)">
          resort reach
        </text>
      </g>

      {/* decorative compass rose, top-right of the world */}
      <g transform="translate(2222 168)" opacity="0.8">
        <circle r="64" fill="#fbf6ea" stroke="#1e2a4a" strokeWidth="4" />
        <circle r="48" fill="none" stroke="#1e2a4a" strokeWidth="2" strokeDasharray="4 8" />
        <path d="M0 -56 L9 0 L0 56 L-9 0 Z" fill="#e0582b" stroke="#1e2a4a" strokeWidth="2.5" />
        <path d="M-56 0 L0 -9 L56 0 L0 9 Z" fill="#1e2a4a" />
        <circle r="7" fill="#fbf6ea" stroke="#1e2a4a" strokeWidth="3" />
        <text y="-72" textAnchor="middle" fontFamily="'JetBrains Mono',monospace" fontSize="24" fontWeight="700" fill="#1e2a4a">
          N
        </text>
      </g>
    </svg>
  );
}

function CompassRose() {
  return (
    <svg viewBox="-60 -60 120 120" className="chart-compass" aria-hidden="true">
      <circle r="52" fill="#fbf6ea" stroke="#1e2a4a" strokeWidth="3" />
      <circle r="40" fill="none" stroke="#1e2a4a" strokeWidth="1.6" strokeDasharray="3 7" />
      <path d="M0 -46 L8 0 L0 46 L-8 0 Z" fill="#e0582b" stroke="#1e2a4a" strokeWidth="2" />
      <path d="M-46 0 L0 -8 L46 0 L0 8 Z" fill="#1e2a4a" />
      <circle r="6" fill="#fbf6ea" stroke="#1e2a4a" strokeWidth="2.5" />
      <text y="-56" textAnchor="middle" fontFamily="'JetBrains Mono',monospace" fontSize="15" fontWeight="700" fill="#1e2a4a">
        N
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  The chart itself                                                   */
/* ------------------------------------------------------------------ */
export function SeaChart({ selectedId, visitedIds, onSelect, interactive, reducedMotion, focusSignal }: SeaChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [camera, setCamera] = useState<Camera>({ x: 0, y: 0, k: 0.5 });
  const [dragging, setDragging] = useState(false);
  const [boat, setBoat] = useState({ x: 1440, y: 905 });

  const cameraRef = useRef(camera);
  // Mirror the latest camera for event handlers / animation loops, which
  // read the ref outside render. (Effects run after commit, before any
  // pointer/wheel handler can fire, so this never lags a user gesture.)
  useEffect(() => {
    cameraRef.current = camera;
  }, [camera]);
  const rafRef = useRef<number | null>(null);
  const initedRef = useRef(false);
  const pointersRef = useRef(new Map<number, { x: number; y: number }>());
  const dragMovedRef = useRef(0);
  const lastFocusSignalRef = useRef(focusSignal);

  const fitK = size.w > 0 ? Math.min(size.w / WORLD.width, size.h / WORLD.height) : 0.5;

  const clampCamera = useCallback(
    (c: Camera, w: number, h: number): Camera => {
      const fk = Math.min(w / WORLD.width, h / WORLD.height);
      const k = clampNum(c.k, fk * 0.72, Math.max(fk * 4.2, 1.9));
      const loX = Math.min(180, w - WORLD.width * k - 180);
      const hiX = Math.max(180, w - WORLD.width * k - 180);
      const loY = Math.min(180, h - WORLD.height * k - 180);
      const hiY = Math.max(180, h - WORLD.height * k - 180);
      return {
        k,
        x: clampNum(c.x, Math.min(loX, hiX), Math.max(loX, hiX)),
        y: clampNum(c.y, Math.min(loY, hiY), Math.max(loY, hiY)),
      };
    },
    [],
  );

  const animateTo = useCallback(
    (target: Camera, duration = 850) => {
      const el = containerRef.current;
      if (!el) return;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      const dest = clampCamera(target, el.clientWidth, el.clientHeight);
      if (reducedMotion || duration === 0) {
        setCamera(dest);
        return;
      }
      const from = { ...cameraRef.current };
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = clampNum((t - t0) / duration, 0, 1);
        const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        setCamera({
          x: from.x + (dest.x - from.x) * e,
          y: from.y + (dest.y - from.y) * e,
          k: from.k + (dest.k - from.k) * e,
        });
        if (p < 1) rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
    },
    [clampCamera, reducedMotion],
  );

  const landOn = useCallback(
    (id: string, duration = 850) => {
      const el = containerRef.current;
      const p = projectById(id);
      if (!el || !p) return;
      const w = el.clientWidth;
      const h = el.clientHeight;
      const fk = Math.min(w / WORLD.width, h / WORLD.height);
      const k = clampNum(380 / p.map.width, fk * 1.45, 1.7);
      let cxScreen = w / 2;
      let cyScreen = h / 2;
      if (interactive && w > 720) cxScreen = w / 2 - 170; // leave room for the landing card
      if (interactive && w <= 720) cyScreen = h * 0.3; // card becomes a bottom sheet
      animateTo({ k, x: cxScreen - p.map.x * k, y: cyScreen - p.map.y * k }, duration);
      setBoat({ x: p.map.x + p.map.width * 0.4, y: p.map.y + p.map.width * 0.33 });
    },
    [animateTo, interactive],
  );

  /* measure container */
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    setSize({ w: el.clientWidth, h: el.clientHeight });
    return () => ro.disconnect();
  }, []);

  /* first framing once we know the size */
  useEffect(() => {
    if (initedRef.current || size.w === 0) return;
    initedRef.current = true;
    if (selectedId) {
      landOn(selectedId, reducedMotion ? 0 : 700);
    } else if (size.w <= 760) {
      // Portrait phones: fitting the whole 2400-wide world makes islands
      // unreadable, so open on a cropped harbour view centred mid-chart.
      const k = clampNum(size.w / 820, fitK, 0.6);
      // One-time framing after the container is measured (external DOM
      // size) — this effect is the sync boundary, so setState is intended.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCamera(clampCamera({ k, x: size.w / 2 - 1150 * k, y: size.h / 2 - 700 * k }, size.w, size.h));
    } else {
      setCamera(clampCamera({ k: fitK, x: (size.w - WORLD.width * fitK) / 2, y: (size.h - WORLD.height * fitK) / 2 }, size.w, size.h));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size.w, size.h]);

  /* re-land when asked (chart: new island clicked; tour: stop changed) */
  useEffect(() => {
    if (!initedRef.current) return;
    if (focusSignal !== lastFocusSignalRef.current) {
      lastFocusSignalRef.current = focusSignal;
      if (selectedId) landOn(selectedId);
    } else if (!interactive && selectedId) {
      landOn(selectedId, 900);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusSignal, selectedId, interactive]);

  /* wheel zoom (non-passive so the page behind doesn't scroll away) */
  useEffect(() => {
    const el = containerRef.current;
    if (!el || !interactive) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const rect = el.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;
      const cam = cameraRef.current;
      const factor = Math.exp(-e.deltaY * 0.0016);
      const k = clampNum(cam.k * factor, fitK * 0.72, Math.max(fitK * 4.2, 1.9));
      const wx = (sx - cam.x) / cam.k;
      const wy = (sy - cam.y) / cam.k;
      setCamera(clampCamera({ k, x: sx - wx * k, y: sy - wy * k }, rect.width, rect.height));
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [interactive, fitK, clampCamera]);

  const zoomBy = (factor: number) => {
    const el = containerRef.current;
    if (!el) return;
    const cam = cameraRef.current;
    const sx = el.clientWidth / 2;
    const sy = el.clientHeight / 2;
    const k = clampNum(cam.k * factor, fitK * 0.72, Math.max(fitK * 4.2, 1.9));
    const wx = (sx - cam.x) / cam.k;
    const wy = (sy - cam.y) / cam.k;
    animateTo({ k, x: sx - wx * k, y: sy - wy * k }, 320);
  };

  const fitAll = () => {
    const el = containerRef.current;
    if (!el) return;
    const k = fitK;
    animateTo({ k, x: (el.clientWidth - WORLD.width * k) / 2, y: (el.clientHeight - WORLD.height * k) / 2 }, 600);
  };

  /* pointer pan + pinch */
  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!interactive) return;
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    dragMovedRef.current = 0;
    setDragging(true);
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!interactive || !pointersRef.current.has(e.pointerId)) return;
    const el = containerRef.current;
    if (!el) return;
    const prev = pointersRef.current.get(e.pointerId)!;
    const pts = [...pointersRef.current.values()];
    const wasTwo = pts.length >= 2;
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    setCamera((cam) => {
      let next: Camera;
      if (wasTwo) {
        const [a, b] = [...pointersRef.current.values()];
        const [beforeA, beforeB] = pts;
        const oldDist = Math.hypot(beforeA.x - beforeB.x, beforeA.y - beforeB.y) || 1;
        const newDist = Math.hypot(a.x - b.x, a.y - b.y);
        const rect = el.getBoundingClientRect();
        const mx = (a.x + b.x) / 2 - rect.left;
        const my = (a.y + b.y) / 2 - rect.top;
        const factor = newDist / Math.max(oldDist, 1);
        const k = clampNum(cam.k * factor, fitK * 0.72, Math.max(fitK * 4.2, 1.9));
        const wx = (mx - cam.x) / cam.k;
        const wy = (my - cam.y) / cam.k;
        next = { k, x: mx - wx * k, y: my - wy * k };
        dragMovedRef.current += Math.abs(factor - 1) * 100;
      } else {
        const dx = e.clientX - prev.x;
        const dy = e.clientY - prev.y;
        dragMovedRef.current += Math.abs(dx) + Math.abs(dy);
        next = { ...cam, x: cam.x + dx, y: cam.y + dy };
      }
      return clampCamera(next, el.clientWidth, el.clientHeight);
    });
  };

  const endPointer = (e: ReactPointerEvent<HTMLDivElement>) => {
    pointersRef.current.delete(e.pointerId);
    if (pointersRef.current.size === 0) setDragging(false);
  };

  const handleIslandClick = (id: string) => {
    if (dragMovedRef.current > 8) return; // it was a pan, not a tap
    onSelect(id);
  };

  /* minimap + readout geometry */
  const viewX = size.w > 0 ? -camera.x / camera.k : 0;
  const viewY = size.w > 0 ? -camera.y / camera.k : 0;
  const viewW = size.w > 0 ? size.w / camera.k : WORLD.width;
  const viewH = size.w > 0 ? size.h / camera.k : WORLD.height;
  const centreX = viewX + viewW / 2;
  const centreY = viewY + viewH / 2;
  const latVal = 44 - (centreY / WORLD.height) * 76;
  const lonVal = (centreX / WORLD.width) * 180 - 90;
  const latText = `${Math.abs(latVal).toFixed(1)}°${latVal >= 0 ? 'N' : 'S'}`;
  const lonText = `${Math.abs(lonVal).toFixed(1)}°${lonVal >= 0 ? 'E' : 'W'}`;
  const zoomPct = fitK > 0 ? Math.round((camera.k / fitK) * 100) : 100;

  const centreWorld = (wx: number, wy: number) => {
    if (size.w === 0) return;
    animateTo({ k: cameraRef.current.k, x: size.w / 2 - wx * cameraRef.current.k, y: size.h / 2 - wy * cameraRef.current.k }, 500);
  };

  const onMinimapClick = (e: ReactMouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    centreWorld(((e.clientX - rect.left) / rect.width) * WORLD.width, ((e.clientY - rect.top) / rect.height) * WORLD.height);
  };

  const onMinimapKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    const step = 320;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      centreWorld(1200, 750);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      centreWorld(centreX - step, centreY);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      centreWorld(centreX + step, centreY);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      centreWorld(centreX, centreY - step);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      centreWorld(centreX, centreY + step);
    }
  };

  const visited = new Set(visitedIds);
  const activeId = selectedId;

  return (
    <div
      ref={containerRef}
      className={`sea-chart${interactive ? '' : ' is-preview'}${dragging ? ' is-dragging' : ''}${reducedMotion ? ' no-motion' : ''}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endPointer}
      onPointerCancel={endPointer}
      role={interactive ? 'application' : undefined}
      aria-label={
        interactive
          ? 'Interactive sea chart. Drag to pan, scroll or pinch to zoom, and activate an island to land on it.'
          : undefined
      }
    >
      <div
        className="sea-world"
        style={{ width: WORLD.width, height: WORLD.height, transform: `translate(${camera.x}px, ${camera.y}px) scale(${camera.k})` }}
      >
        <SeaBackdrop />

        <div className="boat" style={{ left: boat.x, top: boat.y }} aria-hidden="true">
          <span className="wake-ring" />
          <span className="wake-ring wake-2" />
          <BoatArt />
        </div>

        {projects.map((p) => {
          const isActive = p.id === activeId;
          const isVisited = visited.has(p.id);
          return (
            <button
              key={p.id}
              type="button"
              className={`island-btn${isActive ? ' is-active' : ''}`}
              style={
                {
                  left: p.map.x,
                  top: p.map.y,
                  width: p.map.width,
                  '--rot': `${p.map.rotation}deg`,
                  '--accent': p.accent,
                } as CSSProperties
              }
              tabIndex={interactive ? 0 : -1}
              aria-label={`${isVisited ? 'Charted: ' : 'Land on '}${p.name} island — ${p.shortLine}`}
              aria-current={isActive ? 'true' : undefined}
              onClick={() => handleIslandClick(p.id)}
            >
              <IslandArt kind={p.art} title={p.name} />
              <span className="island-label">
                {p.mapLabel}
                {isVisited && (
                  <span className="stamp-check" aria-hidden="true">
                    ✓
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </div>

      {interactive && (
        <>
          <CompassRose />
          {size.w > 0 && (
            <div
              className="sea-minimap"
              role="button"
              tabIndex={0}
              aria-label="Chart overview minimap. Click an area to centre the chart there, or use arrow keys to pan."
              onClick={onMinimapClick}
              onPointerDown={(e) => e.stopPropagation()}
              onKeyDown={onMinimapKey}
            >
              <svg viewBox={`0 0 ${WORLD.width} ${WORLD.height}`} aria-hidden="true">
                <rect width={WORLD.width} height={WORLD.height} fill="#d9eeee" />
                <polyline
                  points={projects.map((p) => `${p.map.x},${p.map.y}`).join(' ')}
                  fill="none"
                  stroke="#1e2a4a"
                  strokeOpacity="0.45"
                  strokeWidth="16"
                  strokeLinecap="round"
                  strokeDasharray="1 58"
                />
                {projects.map((p) => (
                  <circle key={p.id} cx={p.map.x} cy={p.map.y} r="56" fill={p.accent} stroke="#1e2a4a" strokeWidth="20" />
                ))}
                <rect x={viewX} y={viewY} width={viewW} height={viewH} fill="rgba(224,88,43,0.14)" stroke="#e0582b" strokeWidth="18" />
              </svg>
            </div>
          )}
          <div className="sea-readout" aria-hidden="true">
            {latText} · {lonText} · zoom {zoomPct}%
          </div>
          <div className="sea-controls" aria-label="Map controls">
            <button type="button" onClick={() => zoomBy(1.35)} aria-label="Zoom in">
              +
            </button>
            <button type="button" onClick={() => zoomBy(1 / 1.35)} aria-label="Zoom out">
              −
            </button>
            <button
              type="button"
              onClick={() => (selectedId ? landOn(selectedId) : fitAll())}
              aria-label={selectedId ? 'Centre on island' : 'Fit whole chart'}
            >
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </>
      )}
    </div>
  );
}

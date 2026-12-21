import type { IslandArt as IslandArtKind } from '../data/projects';

/**
 * Hand-drawn SVG island illustrations — no photos, no 3D models.
 * Each island shares the same ink-and-paper language but has its own
 * silhouette, palette and landmark building.
 */

const INK = '#1e2a4a';
const SAND = '#f3dfae';
const GRASS = '#8fce7d';
const DEEP = '#5da653';
const WATER = '#7fc4bd';

function Ripples() {
  return (
    <g className="art-ripple" fill="none" stroke={WATER} strokeWidth="4" strokeLinecap="round" opacity="0.9">
      <path d="M52 258 q14 -10 28 0 t28 0 t28 0" />
      <path d="M238 264 q14 -10 28 0 t28 0 t28 0" />
      <path d="M140 278 q12 -8 24 0 t24 0" opacity="0.7" />
    </g>
  );
}

function Tree({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 18 L0 -6" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <circle cx="0" cy="-16" r="15" fill={GRASS} stroke={INK} strokeWidth="3.5" />
      <circle cx="-11" cy="-6" r="10" fill={DEEP} stroke={INK} strokeWidth="3" />
      <circle cx="11" cy="-6" r="10" fill={GRASS} stroke={INK} strokeWidth="3" />
    </g>
  );
}

function Cloud({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className="art-cloud" fill="#fffdf6" stroke={INK} strokeWidth="3">
        <path d="M-26 6 a13 13 0 0 1 12 -18 a17 17 0 0 1 30 -4 a12 12 0 0 1 16 10 a11 11 0 0 1 -6 12 z" />
      </g>
    </g>
  );
}

function BaseLand({ d, fill = SAND }: { d: string; fill?: string }) {
  return <path d={d} fill={fill} stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />;
}

function CodeSyncArt() {
  return (
    <>
      <Cloud x={74} y={44} s={0.9} />
      <Cloud x={322} y={36} s={0.7} />
      <BaseLand d="M34 238 C60 196 118 214 168 204 C230 192 286 198 330 216 C360 228 368 244 352 256 C300 284 84 282 40 256 C26 248 28 246 34 238 Z" />
      <path d="M70 226 C150 206 260 208 336 226" fill="none" stroke={DEEP} strokeWidth="7" strokeLinecap="round" />
      {/* main tower */}
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round">
        <path d="M168 206 L168 96 L232 96 L232 206 Z" fill="#fff7e6" />
        <path d="M158 98 L200 62 L242 98 Z" fill="#e0582b" />
        <path className="flag-wave" d="M196 62 L196 44 M196 44 l18 7 -18 7" fill="none" strokeLinecap="round" />
        <rect x="182" y="112" width="36" height="26" rx="3" fill="#ffdf9e" />
        <rect x="180" y="150" width="14" height="20" fill="#bfe3ea" />
        <rect x="206" y="150" width="14" height="20" fill="#bfe3ea" />
        <path d="M188 182 h24 v24 h-24 Z" fill="#7fc4bd" />
      </g>
      <text x="200" y="131" textAnchor="middle" fontSize="19" fontWeight="800" fill={INK} fontFamily="'JetBrains Mono',monospace">
        &lt;/&gt;
      </text>
      {/* side buildings */}
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round">
        <path d="M104 212 L104 146 L142 146 L142 212 Z" fill="#ffe9c9" />
        <path d="M98 148 L123 126 L148 148 Z" fill="#0f766e" />
        <rect x="116" y="162" width="14" height="16" fill="#fff" />
        <path d="M258 210 L258 156 L296 156 L296 210 Z" fill="#e8f3ff" />
        <path d="M252 158 L277 138 L302 158 Z" fill="#2563eb" />
        <rect x="270" y="170" width="14" height="16" fill="#fff" />
      </g>
      {/* cursors of collaborators */}
      <g fontFamily="'Caveat',cursive" fontWeight="700">
        <path d="M150 120 l18 8 -8 3 -3 9 Z" fill="#e0582b" stroke={INK} strokeWidth="2.5" />
        <text x="170" y="124" fontSize="17" fill="#e0582b">sam</text>
        <path d="M238 128 l18 8 -8 3 -3 9 Z" fill="#0f766e" stroke={INK} strokeWidth="2.5" />
        <text x="258" y="132" fontSize="17" fill="#0f766e">you</text>
      </g>
      <Tree x={70} y={208} s={0.95} />
      <Tree x={336} y={214} s={0.85} />
      <Ripples />
    </>
  );
}

function TrendzZzArt() {
  return (
    <>
      <Cloud x={86} y={40} />
      <BaseLand d="M50 242 C84 204 142 220 190 208 C244 196 312 206 344 228 C362 240 356 256 330 264 C250 286 92 282 54 258 C44 252 44 250 50 242 Z" />
      {/* lighthouse */}
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round">
        <path d="M168 212 L178 104 L222 104 L232 212 Z" fill="#fffdf6" />
        <path d="M174 158 L226 158 L229 182 L171 182 Z" fill="#0f766e" />
        <path d="M179 116 L221 116 L223 136 L177 136 Z" fill="#0f766e" />
        <rect x="184" y="66" width="32" height="38" rx="4" fill="#ffdf9e" />
        <path d="M176 68 L200 42 L224 68 Z" fill="#e0582b" />
        <circle cx="200" cy="84" r="7" fill="#e0582b" />
        <path className="lighthouse-beam" d="M224 76 L300 56 L300 100 L226 96" fill="#ffe9a8" opacity="0.65" stroke="none" />
      </g>
      {/* price tag */}
      <g transform="rotate(-10 272 130)">
        <path d="M248 112 h44 v28 l-16 16 h-28 Z" fill="#fff" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        <circle cx="258" cy="122" r="4" fill={INK} />
        <text x="276" y="140" textAnchor="middle" fontSize="17" fontWeight="800" fill="#0f766e">
          −20%
        </text>
      </g>
      {/* rising chart arrow */}
      <path d="M86 206 L128 184 L158 194 L196 160" fill="none" stroke="#e0582b" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 9" />
      <path d="M182 158 l16 1 -5 15" fill="none" stroke="#e0582b" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      {/* market stall */}
      <g stroke={INK} strokeWidth="3.5" strokeLinejoin="round">
        <path d="M272 214 L272 184 M308 214 L308 184" />
        <path d="M260 186 h60 l-8 -20 h-44 Z" fill="#ffdf9e" />
        <path d="M268 166 l10 20 M284 166 l4 20 M300 166 l-2 20" stroke="#e0582b" />
        <rect x="264" y="196" width="52" height="18" rx="3" fill="#fff" />
      </g>
      <Tree x={66} y={222} s={0.9} />
      <Ripples />
    </>
  );
}

function ParkingArt() {
  return (
    <>
      <Cloud x={318} y={42} s={0.9} />
      <BaseLand d="M40 240 C70 208 150 216 200 208 C260 200 330 208 356 228 C370 240 358 256 326 262 C240 280 96 278 52 256 C40 250 36 248 40 240 Z" />
      {/* tarmac */}
      <path d="M84 236 C150 218 260 218 330 234 L326 250 C250 234 150 234 88 250 Z" fill="#cbd5e1" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M120 240 h26 M178 236 h26 M236 236 h26" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      {/* P sign */}
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round">
        <path d="M104 214 L104 108" strokeLinecap="round" />
        <rect x="82" y="58" width="46" height="52" rx="8" fill="#2563eb" />
        <text x="105" y="98" textAnchor="middle" fontSize="38" fontWeight="800" fill="#fff" stroke="none">
          P
        </text>
      </g>
      {/* car */}
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round">
        <path d="M150 216 L162 188 L206 180 L230 188 L246 216 Z" fill="#fda4af" />
        <path d="M172 190 L182 176 L204 176 L214 190 Z" fill="#bfe3ea" />
        <circle cx="172" cy="218" r="11" fill="#fff" />
        <circle cx="228" cy="218" r="11" fill="#fff" />
        <circle cx="172" cy="218" r="4" fill={INK} stroke="none" />
        <circle cx="228" cy="218" r="4" fill={INK} stroke="none" />
        <rect x="244" y="200" width="10" height="8" rx="2" fill="#ffdf9e" />
      </g>
      {/* barrier arm */}
      <g>
        <path d="M302 218 L302 170" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        <rect x="302" y="162" width="52" height="12" rx="6" fill="#fff" stroke={INK} strokeWidth="3.5" transform="rotate(-8 302 168)" />
        <path d="M314 160 l8 12 M332 156 l8 12" stroke="#e0582b" strokeWidth="6" strokeLinecap="round" transform="rotate(-8 302 168)" />
      </g>
      {/* cone */}
      <path d="M128 232 l9 -22 9 22 Z" fill="#fb923c" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M132 224 h10" stroke="#fff" strokeWidth="4" />
      <Tree x={348} y={218} s={0.85} />
      <Ripples />
    </>
  );
}

function HotelArt() {
  return (
    <>
      <Cloud x={78} y={42} />
      {/* sun */}
      <g stroke={INK} strokeWidth="3.5" strokeLinecap="round">
        <circle cx="330" cy="58" r="20" fill="#ffd166" />
        <path className="sun-rays" d="M330 26 v-10 M330 90 v10 M298 58 h-10 M362 58 h10 M308 36 l-7 -7 M352 80 l7 7 M352 36 l7 -7 M308 80 l-7 7" />
      </g>
      <BaseLand d="M36 244 C66 206 140 218 196 206 C258 194 324 206 352 228 C366 240 352 258 316 264 C230 282 90 282 44 260 C32 254 32 252 36 244 Z" />
      {/* hotel */}
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round">
        <path d="M150 214 L150 118 L250 118 L250 214 Z" fill="#fff7e6" />
        <path d="M140 120 L200 84 L260 120 Z" fill="#b45309" />
        <rect x="168" y="134" width="18" height="22" fill="#bfe3ea" />
        <rect x="214" y="134" width="18" height="22" fill="#bfe3ea" />
        <rect x="168" y="168" width="18" height="22" fill="#ffdf9e" />
        <rect x="214" y="168" width="18" height="22" fill="#bfe3ea" />
        <path d="M190 214 L190 182 h20 v32 Z" fill="#7fc4bd" />
        <text x="200" y="104" textAnchor="middle" fontSize="17" fontWeight="800" fill={INK} stroke="none" fontFamily="'Caveat',cursive">
          HOTEL
        </text>
      </g>
      {/* palm */}
      <g stroke={INK} strokeWidth="4" strokeLinecap="round" fill="none">
        <path d="M112 220 C116 186 110 166 100 150" />
        <path d="M100 150 C84 136 68 138 58 148 M100 150 C104 132 118 126 132 130 M100 150 C116 142 132 146 138 158" stroke={DEEP} strokeWidth="5" />
      </g>
      {/* beach umbrella */}
      <g stroke={INK} strokeWidth="3.5" strokeLinejoin="round">
        <path d="M292 230 L286 196" strokeLinecap="round" />
        <path d="M256 198 a34 20 0 0 1 62 0 Z" fill="#fda4af" />
        <path d="M287 178 v20 M268 185 l8 8 M306 185 l-8 8" stroke="#e0582b" strokeWidth="3" />
      </g>
      <Tree x={72} y={226} s={0.9} />
      <Ripples />
    </>
  );
}

function HashingArt() {
  return (
    <>
      <Cloud x={96} y={40} s={0.85} />
      {/* jagged rock islet */}
      <path
        d="M52 252 L92 176 L126 206 L158 128 L196 184 L232 112 L272 190 L306 162 L344 220 L356 252 C280 282 110 282 52 252 Z"
        fill="#d8cfc4"
        stroke={INK}
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      <path d="M120 232 L196 200 L286 230" fill="none" stroke="#a89a86" strokeWidth="5" strokeLinecap="round" />
      {/* vault tower */}
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round">
        <path d="M196 196 L196 108 L244 108 L244 196 Z" fill="#efe9ff" />
        <path d="M188 110 L220 78 L252 110 Z" fill="#6d28d9" />
        <circle cx="220" cy="156" r="27" fill="#fff" />
        <circle cx="220" cy="156" r="16" fill="none" strokeWidth="3.5" />
        <path d="M220 140 v16 M220 156 l12 10" strokeLinecap="round" />
        <circle cx="220" cy="156" r="4" fill={INK} stroke="none" />
      </g>
      {/* lock + key */}
      <g stroke={INK} strokeWidth="3.5" strokeLinejoin="round">
        <rect x="112" y="196" width="34" height="30" rx="6" fill="#ffdf9e" />
        <path d="M120 196 v-10 a9 9 0 0 1 18 0 v10" fill="none" />
        <circle cx="129" cy="209" r="4" fill={INK} stroke="none" />
        <path d="M129 209 v8" strokeLinecap="round" />
      </g>
      <g transform="rotate(-18 292 154)" stroke={INK} strokeWidth="3.5">
        <circle cx="276" cy="142" r="11" fill="none" />
        <path d="M285 150 L312 172 M300 162 l-8 8 M308 170 l-7 7" strokeLinecap="round" />
      </g>
      <text x="220" y="100" textAnchor="middle" fontSize="17" fontWeight="800" fill="#6d28d9" fontFamily="'JetBrains Mono',monospace" stroke="none">
        #&nbsp;***&nbsp;→&nbsp;hash
      </text>
      <Ripples />
    </>
  );
}

function HomeArt() {
  return (
    <>
      <Cloud x={82} y={44} />
      <Cloud x={322} y={38} s={0.75} />
      {/* smoke */}
      <g fill="none" stroke="#9aa7c7" strokeWidth="4" strokeLinecap="round">
        <path className="chimney-smoke" d="M258 84 q-12 -14 2 -24 q12 -9 4 -22" />
      </g>
      <BaseLand d="M40 244 C76 206 150 218 204 208 C262 198 326 210 352 230 C364 242 350 258 316 264 C228 282 94 280 48 258 C38 253 36 251 40 244 Z" />
      <path d="M66 232 C150 214 262 214 340 230" fill="none" stroke={DEEP} strokeWidth="7" strokeLinecap="round" />
      {/* cottage */}
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round">
        <path d="M136 216 L136 140 L264 140 L264 216 Z" fill="#fff7e6" />
        <path d="M122 144 L200 88 L278 144 Z" fill="#db2777" />
        <rect x="242" y="92" width="18" height="34" fill="#b08968" />
        <path d="M188 216 L188 176 h26 v40 Z" fill="#7fc4bd" />
        <circle cx="207" cy="197" r="3" fill={INK} stroke="none" />
        <rect x="148" y="158" width="24" height="26" rx="3" fill="#ffdf9e" />
        <rect x="150" y="161" width="9" height="20" fill="#fff" stroke="none" opacity="0.7" transform="skewX(-12)" />
        <rect x="228" y="158" width="24" height="26" rx="3" fill="#bfe3ea" />
        <path d="M150 158 v26 M148 171 h26 M230 158 v26 M228 171 h26" strokeWidth="3" />
      </g>
      {/* name sign */}
      <g stroke={INK} strokeWidth="3.5" strokeLinejoin="round">
        <path d="M92 232 L92 188" strokeLinecap="round" />
        <rect x="60" y="164" width="66" height="26" rx="5" fill="#fff" transform="rotate(-4 93 177)" />
      </g>
      <text x="93" y="183" textAnchor="middle" fontSize="16" fontWeight="700" fill="#db2777" fontFamily="'Caveat',cursive" transform="rotate(-4 93 177)">
        vaishnavi
      </text>
      {/* flowers */}
      <g stroke={INK} strokeWidth="2.5">
        <circle cx="150" cy="226" r="6" fill="#fda4af" />
        <circle cx="168" cy="232" r="5" fill="#ffd166" />
        <circle cx="238" cy="230" r="6" fill="#fda4af" />
        <circle cx="256" cy="224" r="5" fill="#c4b5fd" />
      </g>
      <Tree x={322} y={216} s={0.95} />
      <Tree x={80} y={222} s={0.8} />
      <Ripples />
    </>
  );
}

const ART: Record<IslandArtKind, () => React.ReactNode> = {
  codesync: CodeSyncArt,
  trendzzz: TrendzZzArt,
  parking: ParkingArt,
  hotel: HotelArt,
  hashing: HashingArt,
  home: HomeArt,
};

export function IslandArt({ kind, title }: { kind: IslandArtKind; title: string }) {
  const Scene = ART[kind];
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="island-art" role="img" aria-label={`${title} island illustration`}>
      <Scene />
    </svg>
  );
}

/** The little sailboat that hops between islands when you land. */
export function BoatArt() {
  return (
    <svg viewBox="0 0 120 110" className="boat-art" aria-hidden="true">
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M14 84 L106 84 L92 104 L30 104 Z" fill="#e0582b" />
        <path d="M58 84 L58 18 L92 66 L58 66" fill="#fff7e6" />
        <path d="M54 84 L54 34 L28 66 L54 66" fill="#7fc4bd" />
        <path d="M58 18 l14 4 -14 6" fill="none" strokeWidth="3.5" />
        <circle cx="58" cy="82" r="4" fill={INK} stroke="none" />
      </g>
    </svg>
  );
}

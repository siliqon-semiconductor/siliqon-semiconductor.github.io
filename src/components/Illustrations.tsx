import type React from "react";
import { ICON_PATHS, type IconName } from "./Icons";

/* Isometric product illustrations, drawn in code on the same 30° grid as the logo.
   Vector + CSS variables, so they adapt to light and dark themes. Styles in globals.css (.art-*). */

const C = Math.cos(Math.PI / 6);

function iso(u: number, ox: number, oy: number) {
  const P = (x: number, y: number, z = 0): [number, number] => [ox + (x - y) * C * u, oy + (x + y) * 0.5 * u - z * u];
  const pts = (a: [number, number, number][]) => a.map(([x, y, z]) => P(x, y, z).map((v) => v.toFixed(1)).join(",")).join(" ");
  const box = (x0: number, y0: number, x1: number, y1: number, z0: number, z1: number) => ({
    top: pts([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]]),
    right: pts([[x1, y0, z1], [x1, y1, z1], [x1, y1, z0], [x1, y0, z0]]),
    left: pts([[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]]),
  });
  const seg = (a: [number, number, number], b: [number, number, number]) => {
    const [x1, y1] = P(...a), [x2, y2] = P(...b);
    return { x1: +x1.toFixed(1), y1: +y1.toFixed(1), x2: +x2.toFixed(1), y2: +y2.toFixed(1) };
  };
  return { P, pts, box, seg };
}

function Box({ b, cls, edge }: { b: ReturnType<ReturnType<typeof iso>["box"]>; cls: [string, string, string]; edge?: string }) {
  return (
    <g>
      <polygon points={b.right} className={cls[2]} />
      <polygon points={b.left} className={cls[1]} />
      <polygon points={b.top} className={`${cls[0]} ${edge ?? ""}`} />
    </g>
  );
}

/** LLM accelerator: an array of processing elements fed by weight and activation buffers,
    with model layers streaming in from above. */
export function LlmArt({ className = "" }: { className?: string }) {
  const { P, box, seg } = iso(25, 320, 150);
  const n = 7, pitch = 1.1, start = 0.5, sz = 0.78;
  const pos = (k: number) => start + k * pitch;
  const end = pos(n - 1) + sz;
  const cells: { i: number; j: number }[] = [];
  for (let s = 0; s <= 2 * (n - 1); s++) for (let i = 0; i < n; i++) { const j = s - i; if (j >= 0 && j < n) cells.push({ i, j }); }
  const layerZ = [1.9, 2.5, 3.1];
  return (
    <svg viewBox="0 -24 640 464" className={`art ${className}`} role="img" aria-label="Illustration of an AI accelerator: a grid of processing elements fed by on-chip memory, with model layers streaming in.">
      <defs>
        <radialGradient id="llm-glow"><stop offset="0" className="art-glow-0" /><stop offset="1" className="art-glow-1" /></radialGradient>
      </defs>
      <ellipse cx={P(4, 4)[0]} cy={P(4, 4)[1]} rx="330" ry="190" fill="url(#llm-glow)" />
      <Box b={box(-2.6, -2.6, 10.6, 10.6, -0.55, 0)} cls={["art-plate", "art-plate-l", "art-plate-r"]} />
      {/* die */}
      <Box b={box(-2.1, -2.1, 10.1, 10.1, 0, 0.25)} cls={["art-chip", "art-chip-l", "art-chip-r"]} edge="art-edge" />
      {/* data streams under the array */}
      {Array.from({ length: n }, (_, k) => {
        const c = pos(k) + sz / 2;
        return (
          <g key={k}>
            <line {...seg([c, -0.7, 0.27], [c, end + 0.2, 0.27])} className="art-stream" style={{ ["--d" as string]: k }} />
            <line {...seg([-0.7, c, 0.27], [end + 0.9, c, 0.27])} className="art-stream art-stream-b" style={{ ["--d" as string]: k }} />
          </g>
        );
      })}
      {/* weight buffer (back right), activation buffer (back left), output (front right) */}
      <g className="art-rise">
      <Box b={box(0.3, -1.85, end + 0.2, -0.75, 0.25, 0.85)} cls={["art-buf", "art-chip-l", "art-chip-r"]} edge="art-edge" />
      <Box b={box(-1.85, 0.3, -0.75, end + 0.2, 0.25, 0.85)} cls={["art-buf", "art-chip-l", "art-chip-r"]} edge="art-edge" />
      <Box b={box(end + 1.0, 0.3, end + 2.1, end + 0.2, 0.25, 0.85)} cls={["art-buf", "art-chip-l", "art-chip-r"]} edge="art-edge" />
      </g>
      {Array.from({ length: 9 }, (_, k) => {
        const t = 0.6 + k * ((end - 0.6) / 8);
        return (
          <g key={k} className="art-stripe">
            <line {...seg([t, -1.7, 0.86], [t, -0.9, 0.86])} />
            <line {...seg([-1.7, t, 0.86], [-0.9, t, 0.86])} />
            <line {...seg([end + 1.15, t, 0.86], [end + 1.95, t, 0.86])} />
          </g>
        );
      })}
      {/* processing elements, back to front */}
      {cells.map(({ i, j }) => {
        const b = box(pos(i), pos(j), pos(i) + sz, pos(j) + sz, 0.25, 0.75);
        return (
          <g key={`${i}-${j}`} className="art-cell" style={{ ["--d" as string]: i + j }}>
            <polygon points={b.right} className="art-chip-r" />
            <polygon points={b.left} className="art-chip-l" />
            <polygon points={b.top} className="art-pe" style={{ ["--d" as string]: i + j }} />
          </g>
        );
      })}
      {/* model layers hovering over the back corner, feeding the activation buffer */}
      <g className="art-descend">
      <line {...seg([-1.3, -1.3, 0.9], [-1.3, -1.3, layerZ[2]])} className="art-beam" />
      {layerZ.map((z, k) => {
        const b = box(-3.1, -3.1, 0.5, 0.5, z, z + 0.08);
        return (
          <g key={z} className="art-layer" style={{ ["--d" as string]: k }}>
            <polygon points={b.right} className="art-layer-side" />
            <polygon points={b.left} className="art-layer-side" />
            <polygon points={b.top} className="art-layer-top" />
          </g>
        );
      })}
      {Array.from({ length: 5 }, (_, k) => {
        const [x, y] = P(-2.6 + k * 0.6, -0.4, layerZ[2] + 0.09);
        return <circle key={k} cx={x} cy={y} r={3} className="art-token" style={{ ["--d" as string]: k }} />;
      })}
      </g>
    </svg>
  );
}

/** Post-quantum security: two devices exchange data through a lattice-shielded channel;
    a quantum attack is deflected at the shield. */
export function PqcArt({ className = "" }: { className?: string }) {
  const { P, pts, box, seg } = iso(30, 320, 232);
  const dots: [number, number][] = [];
  for (let x = -5.5; x <= 5.5; x++) for (let y = -5.5; y <= 5.5; y++) dots.push(P(x, y, 0));
  const A = { x: -3.85, y: 3.35 }, B = { x: 3.35, y: -3.85 };
  const node = (cx: number, cy: number) => box(cx - 1, cy - 1, cx + 1, cy + 1, 0, 2);
  const zc = 1;
  const a1 = P(A.x + 1, A.y - 0.5, zc), b1 = P(B.x - 0.5, B.y + 1, zc);
  const a2 = P(A.x + 1, A.y - 0.5, zc - 0.32), b2 = P(B.x - 0.5, B.y + 1, zc - 0.32);
  // lattice shield: wireframe cube with internal grid around the channel's midpoint
  const s0 = -1.4, s1 = 1.4, h0 = -0.4, h1 = 2.4;
  const shield = box(s0 - 0.25, s0 - 0.25, s1 - 0.25, s1 - 0.25, h0, h1);
  const grid: ReturnType<typeof seg>[] = [];
  for (let k = 1; k < 4; k++) {
    const t = s0 - 0.25 + (k * (s1 - s0)) / 4;
    const zz = h0 + (k * (h1 - h0)) / 4;
    grid.push(seg([t, s1 - 0.25, h0], [t, s1 - 0.25, h1]), seg([s0 - 0.25, s1 - 0.25, zz], [s1 - 0.25, s1 - 0.25, zz]));
    grid.push(seg([s1 - 0.25, t, h0], [s1 - 0.25, t, h1]), seg([s1 - 0.25, s0 - 0.25, zz], [s1 - 0.25, s1 - 0.25, zz]));
    grid.push(seg([t, s0 - 0.25, h1], [t, s1 - 0.25, h1]), seg([s0 - 0.25, t, h1], [s1 - 0.25, t, h1]));
  }
  const [lx, ly] = P(-0.25, -0.25, h1 + 1.25);
  const hit = P(s0 - 0.25, -0.6, h1 - 0.5);
  const atom = { x: 96, y: 86 };
  return (
    <svg viewBox="0 20 640 400" className={`art ${className}`} role="img" aria-label="Illustration of secure communication: two chips exchange encrypted data through a lattice shield that deflects a quantum attack.">
      <defs>
        <radialGradient id="pqc-glow"><stop offset="0" className="art-glow-0" /><stop offset="1" className="art-glow-1" /></radialGradient>
      </defs>
      <ellipse cx={P(-0.25, -0.25, 1)[0]} cy={P(-0.25, -0.25, 1)[1]} rx="300" ry="170" fill="url(#pqc-glow)" />
      <polygon points={pts([[-5.9, -5.9, 0], [5.9, -5.9, 0], [5.9, 5.9, 0], [-5.9, 5.9, 0]])} className="art-ground" />
      {dots.map(([x, y], i) => <circle key={i} cx={x.toFixed(1)} cy={y.toFixed(1)} r={1.7} className="art-dot" />)}
      {/* device B (back) */}
      <g className="art-rise" style={{ ["--d" as string]: 2 }}><Box b={node(B.x, B.y)} cls={["art-chip", "art-chip-l", "art-chip-r"]} edge="art-edge" /></g>
      {/* shield back faces */}
      <polygon points={shield.top} className="art-shield" />
      {/* channel: two encrypted streams, one each way */}
      <line x1={a1[0]} y1={a1[1]} x2={b1[0]} y2={b1[1]} className="art-channel" />
      <line x1={a1[0]} y1={a1[1]} x2={b1[0]} y2={b1[1]} className="art-packets" />
      <line x1={b2[0]} y1={b2[1]} x2={a2[0]} y2={a2[1]} className="art-channel" />
      <line x1={b2[0]} y1={b2[1]} x2={a2[0]} y2={a2[1]} className="art-packets art-packets-b" />
      {/* shield front faces + lattice */}
      <polygon points={shield.right} className="art-shield" />
      <polygon points={shield.left} className="art-shield" />
      <g className="art-fade">{grid.map((g, i) => <line key={i} {...g} className="art-lattice" />)}</g>
      <polygon points={shield.top} className="art-shield-edge art-draw" pathLength={1} />
      <polygon points={shield.right} className="art-shield-edge art-draw" pathLength={1} />
      <polygon points={shield.left} className="art-shield-edge art-draw" pathLength={1} />
      {/* device A (front) */}
      <g className="art-rise" style={{ ["--d" as string]: 0 }}><Box b={node(A.x, A.y)} cls={["art-chip", "art-chip-l", "art-chip-r"]} edge="art-edge" /></g>
      {[A, B].map((n, k) => (
        <g key={k} className="art-rise" style={{ ["--d" as string]: k * 2 }}>
          <line {...seg([n.x - 0.55, n.y + 0.55, 2.01], [n.x + 0.55, n.y - 0.55, 2.01])} className="art-slash" />
          <polygon points={box(n.x - 0.45, n.y - 0.45, n.x + 0.45, n.y + 0.45, 2.0, 2.0).top} className="art-core" />
        </g>
      ))}
      {/* padlock above the shield */}
      <g transform={`translate(${lx.toFixed(1)} ${ly.toFixed(1)})`}><g className="art-lock art-pop">
        <path d="M-9 -4 v-6 a9 9 0 0 1 18 0 v6" fill="none" strokeWidth="3.2" />
        <rect x="-13" y="-4" width="26" height="20" rx="2" />
        <rect x="-1.6" y="2" width="3.2" height="7" rx="1.2" className="art-lock-hole" />
      </g></g>
      <g className="art-late">
      {/* quantum attack, deflected */}
      <path d={`M${atom.x + 26} ${atom.y + 14} Q ${(atom.x + hit[0]) / 2 + 30} ${atom.y - 6} ${hit[0].toFixed(1)} ${hit[1].toFixed(1)}`} className="art-attack" />
      <path d={`M${hit[0].toFixed(1)} ${hit[1].toFixed(1)} l -26 26`} className="art-attack art-attack-out" />
      <g transform={`translate(${hit[0].toFixed(1)} ${hit[1].toFixed(1)})`} className="art-spark">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((r) => <line key={r} x1="5" y1="0" x2="11" y2="0" transform={`rotate(${r})`} />)}
      </g>
      <g transform={`translate(${atom.x} ${atom.y})`} className="art-atom">
        <g className="art-atom-spin">
          <ellipse rx="26" ry="9" />
          <ellipse rx="26" ry="9" transform="rotate(60)" />
          <ellipse rx="26" ry="9" transform="rotate(120)" />
        </g>
        <circle r="4.5" className="art-atom-core" />
      </g>
      </g>
    </svg>
  );
}

export const CHAIN = ["Hardware root of trust", "Boot ROM", "Bootloader", "Firmware", "Operating system", "Applications"];

/** Chain of trust as an isometric tower. Each layer is solid, tapers upward and carries an icon of what it is:
    memory bits and a padlock (boot ROM), power symbol and loading bar (bootloader), a microchip (firmware),
    windows and a taskbar (operating system), a home-screen grid (applications). `active` (0–6) lights layers up to
    that index; each newly lit layer lifts and animates its icon. Use RotAuto for a self-running loop. */
export function RotArt({ active = 6, className = "" }: { active?: number; className?: string }) {
  const { P, pts, box, seg } = iso(24, 196, 372);
  const zBase = 0.85, t = 0.4, step = 1.95;
  const half = [3.4, 3.0, 2.7, 2.4, 2.1, 1.8];
  const z0 = (i: number) => zBase + step * i - t; // bottom of layer i (1..5)
  const labelX = 380;
  const on = (i: number) => active > i;
  const flat = (a: [number, number][], z: number) => pts(a.map(([x, y]) => [x, y, z] as [number, number, number]));
  const sq = (x: number, y: number, w: number, h: number, z: number) => flat([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], z);
  const pt = (x: number, y: number, z: number) => P(x, y, z).map((v) => v.toFixed(1)).join(" ");
  const d = (k: number) => ({ ["--d" as string]: k });

  const motif = (i: number, z: number) => {
    switch (i) {
      case 1: { // Boot ROM: memory bits + padlock (immutable)
        const bits: React.ReactElement[] = [];
        for (let a = 0; a < 4; a++) for (let b = 0; b < 3; b++) {
          bits.push(<polygon key={`${a}${b}`} className="rot-pat-fill m-bit" style={d(a + b * 4)} points={sq(0.15 + a * 0.6, 0.0 + b * 0.55, 0.4, 0.36, z)} />);
        }
        const [lx, ly] = P(1.35, 2.25, z);
        return (
          <g>
            {bits}
            <g transform={`translate(${lx.toFixed(1)} ${ly.toFixed(1)}) scale(1 0.62)`}>
              <g className="m-pop" style={d(12)}>
                <path className="rot-pat m-shackle" d="M-5 -3 v-5 a5 5 0 0 1 10 0 v5" />
                <rect className="rot-pat-fill" x="-8" y="-3" width="16" height="12" rx="1.5" />
              </g>
            </g>
          </g>
        );
      }
      case 2: { // Bootloader: power symbol + loading bar
        const [cx, cy] = P(1.6, 1.55, z);
        return (
          <g>
            <g transform={`translate(${cx.toFixed(1)} ${cy.toFixed(1)}) scale(1 0.577)`}>
              <g className="m-pop" style={d(0)}>
                <path className="rot-pat rot-thick" d="M-8.5 -9.5 A 13 13 0 1 0 8.5 -9.5" />
                <path className="rot-pat rot-thick" d="M0 -15 v 12" />
              </g>
            </g>
            <polyline className="rot-pat rot-track" points={`${pt(-1.9, 2.2, z)} ${pt(1.9, 2.2, z)}`} />
            <polyline className="rot-pat-line m-fill" pathLength={1} points={`${pt(-1.9, 2.2, z)} ${pt(1.9, 2.2, z)}`} />
          </g>
        );
      }
      case 3: { // Firmware: microchip with pins and traces
        const c0 = 0.35, c1 = 1.65;
        const pins: React.ReactElement[] = [];
        [0.6, 1.0, 1.4].forEach((p, k) => {
          pins.push(<polyline key={`a${k}`} className="rot-pat" points={`${pt(p, c1, z)} ${pt(p, c1 + 0.28, z)}`} />);
          pins.push(<polyline key={`b${k}`} className="rot-pat" points={`${pt(c1, p, z)} ${pt(c1 + 0.28, p, z)}`} />);
          pins.push(<polyline key={`c${k}`} className="rot-pat" points={`${pt(p, c0, z)} ${pt(p, c0 - 0.28, z)}`} />);
          pins.push(<polyline key={`e${k}`} className="rot-pat" points={`${pt(c0, p, z)} ${pt(c0 - 0.28, p, z)}`} />);
        });
        return (
          <g>
            <polyline className="rot-pat m-draw" pathLength={1} points={`${pt(0.07, 1.0, z)} ${pt(-0.9, 1.0, z)} ${pt(-0.9, 1.95, z)}`} />
            <polyline className="rot-pat m-draw" pathLength={1} style={d(2)} points={`${pt(1.0, 1.93, z)} ${pt(1.0, 2.15, z)} ${pt(-0.3, 2.15, z)}`} />
            <polyline className="rot-pat m-draw" pathLength={1} style={d(4)} points={`${pt(1.93, 0.6, z)} ${pt(2.15, 0.6, z)} ${pt(2.15, -0.6, z)}`} />
            {pins}
            <polygon className="rot-pat" points={sq(c0, c0, c1 - c0, c1 - c0, z)} />
            <polygon className="rot-pat-fill m-pop" style={d(3)} points={sq(0.7, 0.7, 0.6, 0.6, z)} />
            {[[-0.9, 1.95], [-0.3, 2.15], [2.15, -0.6]].map(([x, y], k) => {
              const [vx, vy] = P(x, y, z);
              return <ellipse key={k} className="rot-pat-fill m-pop" style={d(6 + k)} cx={vx} cy={vy} rx="3.4" ry="2" />;
            })}
          </g>
        );
      }
      case 4: { // Operating system: overlapping windows + taskbar
        const win = (x: number, y: number, w: number, h: number, k: number) => (
          <g key={k} className="m-open" style={d(k)}>
            <polygon className="rot-pat rot-win" points={sq(x, y, w, h, z)} />
            <polygon className="rot-pat-fill" points={sq(x, y, w, 0.3, z)} />
          </g>
        );
        return (
          <g>
            {win(-1.0, -0.4, 1.7, 1.45, 0)}
            {win(0.15, 0.35, 1.7, 1.3, 1)}
            <polygon className="rot-pat" points={sq(-1.85, 1.82, 3.7, 0.22, z)} />
            {[0, 1, 2].map((k) => <polygon key={k} className="rot-pat-fill m-pop" style={d(2 + k)} points={sq(-1.7 + k * 0.4, 1.86, 0.26, 0.14, z)} />)}
          </g>
        );
      }
      case 5: { // Applications: home-screen grid
        const tiles: React.ReactElement[] = [];
        for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) {
          const k = a + b * 3;
          tiles.push(<polygon key={k} className={`m-pop ${k === 4 ? "rot-app-hi" : "rot-pat-fill"}`} style={d(k)} points={sq(-1.4 + a * 1.0, -1.4 + b * 1.0, 0.78, 0.78, z)} />);
        }
        return tiles;
      }
    }
    return null;
  };

  const [kx, ky] = P(0, 0, zBase);
  return (
    <svg viewBox="0 0 560 500" className={`art rot-art ${className}`} role="img"
      aria-label="Illustration of a verified start-up sequence: boot ROM, bootloader, firmware, operating system and applications, each checked in turn from a hardware root of trust.">
      <defs>
        <radialGradient id="rot-glow"><stop offset="0" className="art-glow-0" /><stop offset="1" className="art-glow-1" /></radialGradient>
      </defs>
      <ellipse cx={P(0, 0, 4)[0]} cy={P(0, 0, 4)[1]} rx="250" ry="235" fill="url(#rot-glow)" />
      {/* hardware root of trust: the chip at the base */}
      <g className={`rot-layer rot-base ${on(0) ? "on" : ""}`} style={{ ["--i" as string]: 0 }}>
        {Array.from({ length: 7 }, (_, k) => -3 + k).map((k) => (
          <g key={k}>
            <polygon className="rot-pin" points={pts([[k - 0.18, 3.4, 0.3], [k + 0.18, 3.4, 0.3], [k + 0.18, 3.75, 0.1], [k - 0.18, 3.75, 0.1]])} />
            <polygon className="rot-pin" points={pts([[3.4, k - 0.18, 0.3], [3.4, k + 0.18, 0.3], [3.75, k + 0.18, 0.1], [3.75, k - 0.18, 0.1]])} />
          </g>
        ))}
        <Box b={box(-3.4, -3.4, 3.4, 3.4, 0, zBase)} cls={["rot-chip", "rot-chip-l", "rot-chip-r"]} edge="rot-chip-edge" />
        <polygon points={box(-1.5, -1.5, 1.5, 1.5, zBase, zBase).top} className="rot-ring" />
        <polygon points={box(-0.95, -0.95, 0.95, 0.95, zBase, zBase).top} className="rot-core" />
        <g transform={`translate(${kx.toFixed(1)} ${ky.toFixed(1)}) scale(1 0.62)`}>
          <g className="m-pop" style={d(1)}>
            <circle className="rot-key" cx="0" cy="-5" r="6" />
            <path className="rot-key" d="M-3.5 -1 L 3.5 -1 L 5.5 11 L -5.5 11 Z" />
          </g>
        </g>
      </g>
      {[1, 2, 3, 4, 5].map((i) => {
        const h = half[i], zb = z0(i), zt = zb + t;
        const b = box(-h, -h, h, h, zb, zt);
        const below = i === 1 ? zBase : z0(i - 1) + t;
        return (
          <g key={i}>
            {/* verification beam in the gap beneath this layer */}
            <line {...seg([0, 0, below], [0, 0, zb])} className={`rot-beam ${on(i) ? "on" : ""}`} />
            <g className={`rot-layer rot-L${i} ${on(i) ? "on" : ""}`} style={{ ["--i" as string]: i }}>
              <polygon points={b.right} className="rot-r" />
              <polygon points={b.left} className="rot-l" />
              <polygon points={b.top} className="rot-t" />
              {motif(i, zt + 0.001)}
            </g>
          </g>
        );
      })}
      {/* labels with verification marks */}
      {CHAIN.map((name, i) => {
        const z = i === 0 ? zBase * 0.5 : z0(i) + t / 2;
        const h = half[i];
        const [x0, y0] = P(h, -h, z);
        return (
          <g key={name} className={`rot-label ${on(i) ? "on" : ""}`} style={{ ["--i" as string]: i }}>
            <line x1={x0 + 5} y1={y0} x2={labelX - 14} y2={y0} className="rot-leader" />
            <g transform={`translate(${labelX - 3} ${y0})`}>
              <g className="rot-check"><circle r="8" /><path d="M-3.5 0l2.3 2.3 4.5-4.5" /></g>
            </g>
            <text x={labelX + 12} y={y0} dominantBaseline="central" className="rot-text">{name}</text>
          </g>
        );
      })}
    </svg>
  );
}

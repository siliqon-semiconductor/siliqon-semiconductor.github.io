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

const CHAIN_INFO: { role: string; icon: IconName }[] = [
  { role: "Keys, identity and the first check", icon: "shield" },
  { role: "Immutable first-stage code", icon: "lock" },
  { role: "Loads and authenticates the next stage", icon: "boot" },
  { role: "Device services and drivers", icon: "chip" },
  { role: "Kernel and system services", icon: "layers" },
  { role: "Your product's workloads", icon: "cube" },
];

/** Chain of trust as a stepped tower: a chip-like root of trust at the base, each layer above verified by the one beneath.
    `active` (1–6) lights layers up to that index for scroll-driven use; without it the chain verifies itself on a loop. */
export function RotArt({ active, className = "" }: { active?: number; className?: string }) {
  const W = 520, cx = 260;
  const hRot = 92, h = 60, gap = 26, bottom = 548;
  const widths = [470, 404, 380, 356, 332, 308];
  const ys: number[] = [];
  let y = bottom - hRot;
  ys.push(y);
  for (let i = 1; i < 6; i++) { y -= gap + h; ys.push(y); }
  const mode = active === undefined ? "rot-auto" : "rot-driven";
  const on = (i: number) => active === undefined || active > i;
  const chamfer = (x: number, yy: number, w: number, hh: number, c = 10) =>
    `${x + c * 1.732},${yy} ${x + w},${yy} ${x + w},${yy + hh - c} ${x + w - c * 1.732},${yy + hh} ${x},${yy + hh} ${x},${yy + c}`;
  return (
    <svg viewBox={`0 0 ${W} 560`} className={`art rot-art ${mode} ${className}`} role="img"
      aria-label="Illustration of a verified start-up sequence: boot ROM, bootloader, firmware, operating system and applications, each checked in turn from a hardware root of trust.">
      <defs>
        <radialGradient id="rot-glow"><stop offset="0" className="art-glow-0" /><stop offset="1" className="art-glow-1" /></radialGradient>
        <linearGradient id="rot-beam-g" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" className="rot-beam-0" /><stop offset="1" className="rot-beam-1" />
        </linearGradient>
      </defs>
      <ellipse cx={cx} cy={bottom - 60} rx="300" ry="130" fill="url(#rot-glow)" />
      {/* verification links between layers */}
      {[1, 2, 3, 4, 5].map((i) => {
        const y1 = ys[i - 1], y0 = ys[i] + h;
        return (
          <g key={`l${i}`} className={`rot-link ${on(i) ? "on" : ""}`} style={{ ["--i" as string]: i }}>
            <line x1={cx} y1={y1 - 2} x2={cx} y2={y0 + 6} />
            <path d={`M${cx - 6} ${y0 + 12} L${cx} ${y0 + 5} L${cx + 6} ${y0 + 12}`} />
          </g>
        );
      })}
      {/* hardware root of trust: the chip at the base */}
      {(() => {
        const w = widths[0], x = cx - w / 2, yy = ys[0];
        const pins = Array.from({ length: 9 }, (_, k) => x + 40 + k * ((w - 80) / 8));
        return (
          <g className={`rot-layer rot-base ${on(0) ? "on" : ""}`} style={{ ["--i" as string]: 0 }}>
            {pins.map((px) => <rect key={px} x={px - 4} y={yy + hRot} width="8" height="7" className="rot-pin" />)}
            <polygon points={chamfer(x, yy, w, hRot, 14)} className="rot-chip" />
            <polygon points={chamfer(x + 22, yy + 22, 48, 48, 7)} className="rot-core" />
            <path d={ICON_PATHS.shield} transform={`translate(${x + 34} ${yy + 34}) scale(1)`} className="rot-core-icon" />
            <text x={x + 90} y={yy + 40} className="rot-name rot-name-inv">{CHAIN[0]}</text>
            <text x={x + 90} y={yy + 62} className="rot-role rot-role-inv">{CHAIN_INFO[0].role}</text>
            <g transform={`translate(${x + w - 36} ${yy + hRot / 2})`} className="rot-check">
              <circle r="11" /><path d="M-5 0l3.5 3.5 6.5-7" />
            </g>
          </g>
        );
      })()}
      {/* software layers */}
      {[1, 2, 3, 4, 5].map((i) => {
        const w = widths[i], x = cx - w / 2, yy = ys[i];
        return (
          <g key={i} className={`rot-layer ${on(i) ? "on" : ""}`} style={{ ["--i" as string]: i }}>
            <polygon points={chamfer(x, yy, w, h)} className="rot-card" />
            <polygon points={chamfer(x + 14, yy + 13, 34, 34, 5)} className="rot-icon-bg" />
            <path d={ICON_PATHS[CHAIN_INFO[i].icon]} transform={`translate(${x + 19} ${yy + 18}) scale(1)`} className="rot-icon" />
            <text x={x + 62} y={yy + 27} className="rot-name">{CHAIN[i]}</text>
            <text x={x + 62} y={yy + 46} className="rot-role">{CHAIN_INFO[i].role}</text>
            <g transform={`translate(${x + w - 28} ${yy + h / 2})`} className="rot-check">
              <circle r="10" /><path d="M-4.5 0l3 3 6-6" />
            </g>
          </g>
        );
      })}
    </svg>
  );
}

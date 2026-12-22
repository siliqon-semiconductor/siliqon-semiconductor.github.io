/* Small technical diagrams, one per IP family. Each animates on hover/focus of its tile,
   or continuously when `live` is set (product detail pages). CSS lives in globals.css. */
import type { ProductSlug } from "@/data/site";
import { LlmArt, PqcArt } from "./Illustrations";
import { RotAuto } from "./RotAuto";

const cut = (x: number, y: number, w: number, h: number, c = 5) =>
  `${x + c * 1.732},${y} ${x + w},${y} ${x + w},${y + h - c} ${x + w - c * 1.732},${y + h} ${x},${y + h} ${x},${y + c}`;

/** Array of compute elements firing as a wavefront. */
export function Systolic({ live = false }: { live?: boolean }) {
  const cols = 8, rows = 5, s = 34, g = 10, x0 = 34, y0 = 34;
  const w = x0 + cols * (s + g) + 10;
  const h = y0 + rows * (s + g) + 6;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={live ? "spec-live" : undefined} aria-hidden="true">
      {Array.from({ length: cols }, (_, c) => (
        <line key={`v${c}`} className="sys-flow" x1={x0 + c * (s + g) + s / 2} y1={26} x2={x0 + c * (s + g) + s / 2} y2={h - 4} />
      ))}
      {Array.from({ length: rows }, (_, r) => (
        <line key={`h${r}`} className="sys-flow" x1={4} y1={y0 + r * (s + g) + s / 2} x2={w - 4} y2={y0 + r * (s + g) + s / 2} />
      ))}
      {Array.from({ length: rows }, (_, r) =>
        Array.from({ length: cols }, (_, c) => (
          <polygon
            key={`${r}-${c}`}
            className="sys-pe"
            style={{ ["--d" as string]: r + c }}
            points={cut(x0 + c * (s + g), y0 + r * (s + g), s, s, 4)}
          />
        )),
      )}
    </svg>
  );
}

/** Pipeline diagram: instructions overlap, each one step behind the last. */
export function Pipeline({ live = false }: { live?: boolean }) {
  const stages = ["IF", "ID", "EX", "MEM", "WB"];
  const n = 5, cw = 46, ch = 30, g = 4, x0 = 4, y0 = 4;
  const w = x0 + (n + stages.length - 1) * (cw + g);
  const h = y0 + n * (ch + g);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={live ? "spec-live" : undefined} aria-hidden="true">
      {Array.from({ length: n }, (_, i) =>
        stages.map((st, s) => {
          const c = i + s;
          const x = x0 + c * (cw + g);
          const y = y0 + i * (ch + g);
          return (
            <g key={`${i}-${s}`}>
              <polygon className="pipe-instr" style={{ ["--d" as string]: c }} points={cut(x, y, cw, ch, 3)} />
            </g>
          );
        }),
      )}
    </svg>
  );
}

/** Butterfly network motif for the post-quantum tile. */
export function Butterfly({ live = false }: { live?: boolean }) {
  const N = 8, stages = 3, dx = 108, dy = 28, x0 = 14, y0 = 14;
  const X = (s: number) => x0 + s * dx;
  const Y = (r: number) => y0 + r * dy;
  const edges: { s: number; a: number; b: number }[] = [];
  for (let s = 0; s < stages; s++) {
    const span = N >> (s + 1);
    for (let r = 0; r < N; r++) {
      edges.push({ s, a: r, b: r });
      edges.push({ s, a: r, b: r ^ span });
    }
  }
  return (
    <svg viewBox={`0 0 ${X(stages) + 14} ${Y(N - 1) + 14}`} className={live ? "spec-live" : undefined} aria-hidden="true">
      {edges.map((e, i) => (
        <line key={i} className="bf-edge" style={{ ["--d" as string]: e.s }} x1={X(e.s)} y1={Y(e.a)} x2={X(e.s + 1)} y2={Y(e.b)} />
      ))}
      {Array.from({ length: stages + 1 }, (_, s) =>
        Array.from({ length: N }, (_, r) => <circle key={`${s}-${r}`} className="bf-node" cx={X(s)} cy={Y(r)} r={4.5} />),
      )}
    </svg>
  );
}

/** Concept curve: posits concentrate accuracy around 1, floating point stays flat. */
export function Taper({ live = false }: { live?: boolean }) {
  const W = 420, H = 190, x0 = 30, x1 = W - 10, y0 = 18, y1 = H - 34;
  const lo = -36, hi = 36, maxBits = 12;
  const X = (b: number) => x0 + ((b - lo) / (hi - lo)) * (x1 - x0);
  const Y = (bits: number) => y1 - (bits / maxBits) * (y1 - y0);
  // illustrative taper
  const posit: string[] = [];
  for (let b = lo; b <= hi; b += 0.5) {
    const k = Math.floor(b / 4);
    const bits = Math.max(0, 11 - (k >= 0 ? k : -k - 1));
    posit.push(`${X(b).toFixed(1)},${Y(bits).toFixed(1)}`);
  }
  // illustrative flat profile
  const half: string[] = [];
  for (let b = lo; b <= hi; b += 0.5) {
    const bits = b > 15.99 ? 0 : b >= -14 ? 10 : Math.max(0, 10 - (-14 - b));
    half.push(`${X(b).toFixed(1)},${Y(bits).toFixed(1)}`);
  }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={live ? "spec-live taper" : "taper"} aria-hidden="true">
      <line x1={x0} y1={y1} x2={x1} y2={y1} className="spec-stroke" />
      <line x1={X(0)} y1={y0 - 6} x2={X(0)} y2={y1} className="spec-stroke" strokeDasharray="2 4" />
      <polyline points={half.join(" ")} className="taper-half" />
      <polyline points={posit.join(" ")} className="taper-posit" pathLength={1} />
      <text className="spec-label" x={X(0)} y={H - 14} textAnchor="middle">1</text>
      <text className="spec-label" x={x0} y={H - 14}>tiny</text>
      <text className="spec-label" x={x1} y={H - 14} textAnchor="end">huge</text>
      <text className="spec-label" x={X(8)} y={Y(11) - 4} style={{ fill: "var(--accent-text)" }}>posit</text>
      <text className="spec-label" x={X(-30)} y={Y(10) - 8}>floating point</text>
    </svg>
  );
}

export function Specimen({ slug, live = false }: { slug: ProductSlug; live?: boolean }) {
  switch (slug) {
    case "llm-accelerator":
      return <Systolic live={live} />;
    case "risc-v":
      return <Pipeline live={live} />;
    case "posit":
      return <Taper live={live} />;
    case "post-quantum":
      return <Butterfly live={live} />;
    case "root-of-trust":
      return <RotAuto />;
  }
}

/** Richest visual available for a product: illustrations for LLM and post-quantum, diagrams otherwise. */
export function ProductVisual({ slug, live = false }: { slug: ProductSlug; live?: boolean }) {
  if (slug === "llm-accelerator") return <LlmArt />;
  if (slug === "post-quantum") return <PqcArt />;
  if (slug === "root-of-trust") return <RotAuto />;
  return <Specimen slug={slug} live={live} />;
}

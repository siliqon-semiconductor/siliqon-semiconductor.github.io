"use client";
/* Isometric die: the hero's one piece of ambient motion.
   Drawn on a 30° isometric grid — the same geometry as the hexagonal mark.
   Pauses off-screen and in background tabs; renders one still frame under reduced motion. */
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { products, type ProductSlug } from "@/data/site";

type BlockId = ProductSlug;
type Block = { id: BlockId; x0: number; y0: number; x1: number; y1: number; label: string };

const BLOCKS: Block[] = [
  { id: "llm-accelerator", x0: -4.6, y0: -4.6, x1: 0.4, y1: 0.4, label: "LLM accelerator" },
  { id: "risc-v", x0: 0.9, y0: -4.6, x1: 4.6, y1: -0.9, label: "RISC-V" },
  { id: "posit", x0: 0.9, y0: -0.45, x1: 4.6, y1: 0.4, label: "Posit" },
  { id: "post-quantum", x0: -4.6, y0: 0.9, x1: 0.4, y1: 4.6, label: "Post-quantum" },
  { id: "root-of-trust", x0: 0.9, y0: 0.9, x1: 4.6, y1: 4.6, label: "Root of trust" },
];

const C = Math.cos(Math.PI / 6);

type Pal = {
  subTop: string; subL: string; subR: string; pad: string; wire: string; shadow: string;
  dieTop: string; dieL: string; dieR: string; dieEdge: string;
  blk: string; blkEdge: string; off: string; accent: string; signal: string; text: string; textHi: string;
  fSign: string; fReg: string; fExp: string; fFrac: string;
};

const PALETTES: Record<"light" | "dark", Pal> = {
  light: {
    subTop: "#DDE4F0", subL: "#C5CFE0", subR: "#B2BED3", pad: "#9EABC4", wire: "rgba(80,96,130,.55)", shadow: "rgba(12,22,44,.20)",
    dieTop: "#111C36", dieL: "#0A1226", dieR: "#070D1C", dieEdge: "#2C3D66",
    blk: "#18264A", blkEdge: "#2E4272", off: "#233560", accent: "#4C7DF7", signal: "#4DDAE9", text: "#B8C6E6", textHi: "#FFFFFF",
    fSign: "#F07A6E", fReg: "#5FD39A", fExp: "#7FA2FF", fFrac: "#5E6E92",
  },
  dark: {
    subTop: "#172138", subL: "#0F172B", subR: "#0B1222", pad: "#34436A", wire: "rgba(140,160,205,.45)", shadow: "rgba(0,0,0,.55)",
    dieTop: "#111C36", dieL: "#0A1226", dieR: "#070D1C", dieEdge: "#3A4F84",
    blk: "#192850", blkEdge: "#34497E", off: "#253866", accent: "#5B87FF", signal: "#4DDAE9", text: "#BFCCEB", textHi: "#FFFFFF",
    fSign: "#F07A6E", fReg: "#5FD39A", fExp: "#7FA2FF", fFrac: "#5E6E92",
  },
};

function mix(a: string, b: string, t: number) {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(",")})`;
}

const easeOut = (t: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);

export function DieHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState<BlockId | null>(null);
  const activeRef = useRef<BlockId | null>(null);
  const router = useRouter();

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, dpr = 1, s = 20, ox = 0, oy = 0;
    let raf = 0, running = false, visible = true;
    let start = performance.now();
    let pal = PALETTES[document.documentElement.dataset.theme === "dark" ? "dark" : "light"];
    const shadow = document.createElement("canvas");
    const hoverLift: Record<string, number> = {};

    const P = (x: number, y: number, z: number): [number, number] => [ox + (x - y) * C * s, oy + (x + y) * 0.5 * s - z * s];

    const poly = (pts: [number, number][], fill?: string, stroke?: string, lw = 1) => {
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.closePath();
      if (fill) { ctx.fillStyle = fill; ctx.fill(); }
      if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
    };
    const rectTop = (x0: number, y0: number, x1: number, y1: number, z: number, fill?: string, stroke?: string, lw = 1) =>
      poly([P(x0, y0, z), P(x1, y0, z), P(x1, y1, z), P(x0, y1, z)], fill, stroke, lw);
    const box = (x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, top: string, left: string, right: string, edge?: string) => {
      poly([P(x1, y0, z1), P(x1, y1, z1), P(x1, y1, z0), P(x1, y0, z0)], right);
      poly([P(x0, y1, z1), P(x1, y1, z1), P(x1, y1, z0), P(x0, y1, z0)], left);
      rectTop(x0, y0, x1, y1, z1, top, edge, 1);
    };
    const line = (a: [number, number], b: [number, number], color: string, lw: number) => {
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]);
      ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.stroke();
    };
    const flatText = (text: string, x: number, y: number, z: number, size: number, color: string) => {
      const [sx, sy] = P(x, y, z);
      ctx.save();
      ctx.setTransform(dpr * C, dpr * 0.5, -dpr * C, dpr * 0.5, sx * dpr, sy * dpr);
      ctx.font = `700 ${size}px Play, system-ui, sans-serif`;
      ctx.fillStyle = color;
      ctx.fillText(text, 0, 0);
      ctx.restore();
    };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      // render at 2x or more even on standard screens: slanted canvas text stays crisp when the browser scales it down
      dpr = Math.min(Math.max(window.devicePixelRatio || 1, 2), 3);
      W = r.width; H = r.height;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      s = Math.min(W / (2 * C * 13 + 0.8), H / 15.9);
      ox = W / 2;
      oy = H / 2 - 0.45 * s;
      // floor shadow: the package footprint, blurred once into an offscreen canvas
      shadow.width = canvas.width; shadow.height = canvas.height;
      const sc = shadow.getContext("2d")!;
      // Soft shadow via shadowBlur (works in every browser; canvas ctx.filter is missing in Safari).
      // The shape is drawn off-canvas and only its offset shadow lands in view.
      const OFF = shadow.width + 100;
      sc.setTransform(1, 0, 0, 1, 0, 0);
      sc.shadowColor = pal.shadow;
      sc.shadowBlur = Math.max(8, s * 1.8) * dpr;
      sc.shadowOffsetX = OFF;
      sc.fillStyle = "#000";
      const f = [P(-6.3, -6.3, -0.9), P(6.3, -6.3, -0.9), P(6.3, 6.3, -0.9), P(-6.3, 6.3, -0.9)].map(([x, y]) => [x * dpr - OFF, y * dpr]);
      sc.beginPath(); sc.moveTo(f[0][0], f[0][1]); f.slice(1).forEach((q) => sc.lineTo(q[0], q[1])); sc.closePath(); sc.fill();
      if (!running) frame(performance.now());
    };

    // On-chip network: a closed ring around the blocks, plus two cross buses through the gutters.
    type Route = { pts: [number, number][]; closed: boolean; cum: number[]; total: number };
    const mkRoute = (pts: [number, number][], closed: boolean): Route => {
      const v = closed ? [...pts, pts[0]] : pts;
      const cum = [0];
      for (let i = 1; i < v.length; i++) cum.push(cum[i - 1] + Math.hypot(v[i][0] - v[i - 1][0], v[i][1] - v[i - 1][1]));
      return { pts: v, closed, cum, total: cum[cum.length - 1] };
    };
    const routes: Route[] = [
      mkRoute([[-4.8, -4.8], [4.8, -4.8], [4.8, 4.8], [-4.8, 4.8]], true),
      mkRoute([[-4.8, 0.65], [4.8, 0.65]], false),
      mkRoute([[0.65, -4.8], [0.65, 4.8]], false),
    ];
    const pointAt = (r: Route, d: number): [number, number] => {
      d = r.closed ? ((d % r.total) + r.total) % r.total : Math.max(0, Math.min(r.total, d));
      for (let i = 1; i < r.cum.length; i++) {
        if (d <= r.cum[i]) {
          const f = (d - r.cum[i - 1]) / (r.cum[i] - r.cum[i - 1] || 1);
          return [r.pts[i - 1][0] + (r.pts[i][0] - r.pts[i - 1][0]) * f, r.pts[i - 1][1] + (r.pts[i][1] - r.pts[i - 1][1]) * f];
        }
      }
      return r.pts[r.pts.length - 1];
    };
    /** Polyline from distance d0 to d1 along a route, including every corner in between. */
    const walk = (r: Route, d0: number, d1: number): [number, number][] => {
      const out: [number, number][] = [pointAt(r, d0)];
      const laps = r.closed ? [Math.floor(d0 / r.total), Math.floor(d0 / r.total) + 1] : [0];
      for (const m of laps) for (let i = 0; i < r.cum.length; i++) {
        const v = r.cum[i] + m * r.total;
        if (v > d0 && v < d1) out.push(r.pts[i]);
      }
      out.push(pointAt(r, d1));
      return out;
    };
    // packets: [route, speed (units/s), start offset, direction]
    const packets: [number, number, number, 1 | -1][] = [
      [0, 2.4, 0, 1], [0, 2.4, 9.6, 1], [0, 2.4, 19.2, 1], [0, 2.4, 28.8, 1],
      [1, 2.0, 0, 1], [1, 2.0, 6.5, -1], [2, 2.0, 3.2, 1], [2, 2.0, 9.0, -1],
    ];
    const TRAIL = 1.5;

    const frame = (now: number) => {
      const t = reduce ? 6.2 : (now - start) / 1000;
      const act = activeRef.current;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      const float = reduce ? 0 : Math.sin(t * 0.9) * 0.12;
      const drop = reduce ? 0 : 3.2 * (1 - easeOut((t - 0.15) / 1.1));
      const wiresIn = reduce ? 1 : easeOut((t - 1.1) / 0.6);
      const power = reduce ? 1 : easeOut((t - 1.3) / 0.9); // blocks power up after landing
      const oy0 = oy;
      oy = oy0 - float * s;

      // floor shadow (fainter as the package floats up)
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalAlpha = 0.85 - float * 1.2;
      ctx.drawImage(shadow, 0, 0);
      ctx.restore();

      // package substrate
      const SZ = 0.5;
      box(-6.5, -6.5, 6.5, 6.5, 0, SZ, pal.subTop, pal.subL, pal.subR);
      // bond pads on the substrate
      const pads: [number, number][] = [];
      for (let k = -5.1; k <= 5.15; k += 0.85) {
        pads.push([k, -5.95], [k, 5.95], [-5.95, k], [5.95, k]);
      }
      for (const [px, py] of pads) rectTop(px - 0.17, py - 0.17, px + 0.17, py + 0.17, SZ, pal.pad);

      const dz0 = SZ + drop, dz1 = SZ + 0.55 + drop;
      const wire = (px: number, py: number, front: boolean) => {
        if (wiresIn <= 0) return;
        const ex = Math.max(-4.85, Math.min(4.85, px)), ey = Math.max(-4.85, Math.min(4.85, py));
        const isFront = px > 5.5 || py > 5.5;
        if (isFront !== front) return;
        const a = P(ex, ey, dz1), b = P(px, py, SZ), m = P((ex + px) / 2, (ey + py) / 2, dz1 + 0.9);
        ctx.globalAlpha = wiresIn;
        ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(m[0], m[1], b[0], b[1]);
        ctx.strokeStyle = pal.wire; ctx.lineWidth = Math.max(0.6, s * 0.035); ctx.stroke();
        ctx.globalAlpha = 1;
      };
      for (const [px, py] of pads) wire(px, py, false);

      // die
      box(-5, -5, 5, 5, dz0, dz1, pal.dieTop, pal.dieL, pal.dieR, pal.dieEdge);
      const Z = dz1 + 0.001;

      // NoC wires
      ctx.globalAlpha = 0.35 + 0.65 * power;
      for (const r of routes) {
        ctx.beginPath();
        r.pts.forEach(([x, y], i) => { const [px, py] = P(x, y, Z); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); });
        ctx.strokeStyle = pal.blkEdge; ctx.lineWidth = Math.max(1, s * 0.06); ctx.lineJoin = "round"; ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // blocks
      for (const b of BLOCKS) {
        const target = act === b.id ? 1 : 0;
        hoverLift[b.id] = (hoverLift[b.id] ?? 0) + (target - (hoverLift[b.id] ?? 0)) * (reduce ? 1 : 0.18);
        const hl = hoverLift[b.id];
        const z0 = Z, z1 = Z + 0.1 + hl * 0.28;
        box(b.x0, b.y0, b.x1, b.y1, z0, z1, mix(pal.blk, pal.blkEdge, hl * 0.4), pal.dieL, pal.dieR, hl > 0.05 ? mix(pal.blkEdge, pal.accent, hl) : pal.blkEdge);
        const zt = z1 + 0.001;
        const pw = power;

        if (b.id === "llm-accelerator") {
          const n = 8, pitch = (b.x1 - b.x0 - 0.3) / n, sz = pitch * 0.72;
          for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
            const w = ((t * 2.2 - (i + j) * 0.42) % 5.5 + 5.5) % 5.5;
            const v = (w < 1.4 ? 1 - w / 1.4 : 0) * pw;
            const col = v > 0.6 ? mix(pal.accent, pal.signal, (v - 0.6) / 0.4) : mix(pal.off, pal.accent, v / 0.6);
            const x = b.x0 + 0.15 + i * pitch, y = b.y0 + 0.15 + j * pitch;
            rectTop(x, y, x + sz, y + sz, zt, col);
          }
        } else if (b.id === "risc-v") {
          const cw = (b.x1 - b.x0 - 0.45) / 2, chh = (b.y1 - b.y0 - 0.45) / 2;
          for (let c = 0; c < 4; c++) {
            const cx0 = b.x0 + 0.15 + (c % 2) * (cw + 0.15), cy0 = b.y0 + 0.15 + Math.floor(c / 2) * (chh + 0.15);
            rectTop(cx0, cy0, cx0 + cw, cy0 + chh, zt, pal.off);
            const stage = Math.floor(t * 5 + c * 1.3) % 5;
            const segW = (cw - 0.3) / 5;
            for (let k = 0; k < 5; k++) {
              const on = k === stage ? pw : 0;
              rectTop(cx0 + 0.15 + k * segW, cy0 + 0.15, cx0 + 0.15 + k * segW + segW * 0.8, cy0 + 0.55, zt + 0.001, on ? mix(pal.blkEdge, pal.accent, on) : pal.blkEdge);
            }
            rectTop(cx0 + 0.15, cy0 + 0.75, cx0 + cw - 0.15, cy0 + chh - 0.15, zt + 0.001, pal.blk);
          }
        } else if (b.id === "posit") {
          const n = 16, pitch = (b.x1 - b.x0 - 0.2) / n;
          const k = Math.floor(t / 1.6) % 3;
          const regimeLen = [2, 3, 4][k];
          for (let i = 0; i < n; i++) {
            const f = i === 0 ? pal.fSign : i <= regimeLen ? pal.fReg : i <= regimeLen + 2 ? pal.fExp : pal.fFrac;
            const x = b.x0 + 0.1 + i * pitch;
            rectTop(x, b.y0 + 0.15, x + pitch * 0.78, b.y1 - 0.15, zt, mix(pal.off, f, 0.25 + 0.75 * pw));
          }
        } else if (b.id === "post-quantum") {
          const cols = 4, rows = 8;
          const X = (c: number) => b.x0 + 0.35 + c * ((b.x1 - b.x0 - 0.7) / (cols - 1));
          const Y = (r: number) => b.y0 + 0.3 + r * ((b.y1 - b.y0 - 0.6) / (rows - 1));
          const stage = Math.floor(t * 1.4) % 3;
          for (let c = 0; c < cols - 1; c++) {
            const span = rows >> (c + 1);
            const on = c === stage ? pw : 0;
            const col = on ? mix(pal.blkEdge, pal.accent, on) : pal.blkEdge;
            for (let r = 0; r < rows; r++) {
              line(P(X(c), Y(r), zt), P(X(c + 1), Y(r), zt), col, Math.max(0.8, s * 0.04));
              line(P(X(c), Y(r), zt), P(X(c + 1), Y(r ^ span), zt), col, Math.max(0.8, s * 0.04));
            }
          }
          for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) {
            const [px, py] = P(X(c), Y(r), zt);
            ctx.beginPath(); ctx.ellipse(px, py, s * 0.11, s * 0.065, 0, 0, Math.PI * 2);
            ctx.fillStyle = c === stage + 1 && pw > 0.5 ? pal.signal : pal.text; ctx.fill();
          }
        } else {
          // root of trust: a guarded enclave. Boundary ring, a key register filling bit by bit, and a secure core.
          const pulse = 0.5 + 0.5 * Math.sin(t * 2.2);
          const m = 0.22;
          poly([P(b.x0 + m, b.y0 + m, zt), P(b.x1 - m, b.y0 + m, zt), P(b.x1 - m, b.y1 - m, zt), P(b.x0 + m, b.y1 - m, zt)],
            undefined, mix(pal.blkEdge, pal.accent, (0.45 + 0.55 * pulse) * pw), Math.max(1, s * 0.07));
          const cx = (b.x0 + b.x1) / 2, cy = (b.y0 + b.y1) / 2 - 0.25;
          rectTop(cx - 0.75, cy - 0.75, cx + 0.75, cy + 0.75, zt, mix(pal.off, pal.accent, 0.35 * pw));
          rectTop(cx - 0.35, cy - 0.35, cx + 0.35, cy + 0.35, zt + 0.001, mix(pal.off, pal.signal, (0.4 + 0.6 * pulse) * pw));
          const bits = 16, filled = Math.floor(t * 6) % (bits + 6);
          const bw = (b.x1 - b.x0 - 0.9) / bits;
          for (let k = 0; k < bits; k++) {
            const x = b.x0 + 0.45 + k * bw;
            const on = k < filled ? pw : 0;
            rectTop(x, cy + 1.05, x + bw * 0.7, cy + 1.35, zt, on ? mix(pal.off, pal.signal, on) : pal.off);
          }
        }
        if (s >= 17) {
          const size = Math.max(11, Math.min(14, s * 0.38));
          const lx = b.id === "posit" ? b.x0 + 0.1 : b.x0 + 0.15;
          const ly = b.id === "posit" ? b.y0 - 0.12 : b.y1 - 0.12;
          if (b.id !== "posit") rectTop(b.x0, b.y1 - 0.62, b.x1, b.y1, zt + 0.002, mix(pal.blk, pal.dieTop, 0.4));
          flatText(b.label, lx, ly, b.id === "posit" ? Z : zt + 0.003, size, hl > 0.3 ? pal.textHi : pal.text);
        }
      }

      // packets on the NoC: fading trails that follow the wires around corners
      if (power > 0) {
        ctx.lineCap = "round"; ctx.lineJoin = "round";
        const lw = Math.max(1.6, s * 0.12);
        for (const [ri, speed, off, dir] of packets) {
          const r = routes[ri];
          const span = r.closed ? r.total : r.total + TRAIL;
          const head = (((t * speed + off) % span) + span) % span;
          let d1 = head, d0 = head - TRAIL;
          if (!r.closed) { d0 = Math.max(0, d0); d1 = Math.min(r.total, d1); if (d1 - d0 < 0.02) continue; }
          const map = (d: number) => (dir === 1 || r.closed ? d : r.total - d);
          const N = 6;
          for (let j = 0; j < N; j++) {
            const a0 = d0 + ((d1 - d0) * j) / N, a1 = d0 + ((d1 - d0) * (j + 1)) / N;
            const seg = dir === 1 || r.closed ? walk(r, a0, a1) : walk(r, map(a1), map(a0)).reverse();
            ctx.beginPath();
            seg.forEach(([x, y], i) => { const [px, py] = P(x, y, Z + 0.02); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); });
            ctx.globalAlpha = power * ((j + 1) / N);
            ctx.strokeStyle = pal.signal; ctx.lineWidth = lw; ctx.stroke();
          }
          const [hx, hy] = P(...pointAt(r, map(d1)), Z + 0.02);
          ctx.globalAlpha = power;
          ctx.fillStyle = pal.signal; ctx.beginPath(); ctx.arc(hx, hy, lw * 0.75, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 1; ctx.lineCap = "butt";
      }

      for (const [px, py] of pads) wire(px, py, true);
      oy = oy0;
    };

    const loop = (now: number) => {
      frame(now);
      raf = requestAnimationFrame(loop);
    };
    const play = () => {
      if (running || reduce || !visible || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const pause = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) play(); else pause();
    });
    io.observe(canvas);
    const onVis = () => (document.hidden ? pause() : play());
    document.addEventListener("visibilitychange", onVis);
    const mo = new MutationObserver(() => {
      pal = PALETTES[document.documentElement.dataset.theme === "dark" ? "dark" : "light"];
      resize();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    // pointer → block hit test (inverse isometric projection at the die surface)
    const hit = (clientX: number, clientY: number): BlockId | null => {
      const r = canvas.getBoundingClientRect();
      const dx = clientX - r.left - ox, dy = clientY - r.top - oy;
      const z = 1.1;
      const a = dx / (C * s), b = (2 * (dy + z * s)) / s;
      const x = (a + b) / 2, y = (b - a) / 2;
      const blk = BLOCKS.find((k) => x >= k.x0 && x <= k.x1 && y >= k.y0 - (k.id === "posit" ? 0.2 : 0) && y <= k.y1);
      return blk ? blk.id : null;
    };
    const onMove = (e: PointerEvent) => {
      const id = hit(e.clientX, e.clientY);
      const clickable = !!id;
      canvas.style.cursor = clickable ? "pointer" : "default";
      setActive(clickable ? id : null);
      if (!running) requestAnimationFrame(frame);
    };
    const onLeave = () => { setActive(null); if (!running) requestAnimationFrame(frame); };
    const onClick = (e: MouseEvent) => {
      const id = hit(e.clientX, e.clientY);
      if (id) router.push(`/products/${id}/`);
    };
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("click", onClick);

    document.fonts?.ready.then(() => { if (!running) frame(performance.now()); });
    start = performance.now();
    resize();
    play();

    return () => {
      pause();
      ro.disconnect(); io.disconnect(); mo.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("click", onClick);
    };
  }, [router]);

  // when not animating (reduced motion), legend hover still needs a redraw — handled via state → ref + pointer redraws
  return (
    <div className="die-wrap">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="An animated isometric chip: Siliqon's LLM accelerator, RISC-V cores, posit unit and post-quantum engine on one die, linked by an on-chip network."
      />
      <ul className="die-legend" aria-label="IP blocks on the die">
        {products.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/products/${p.slug}/`}
              data-active={active === p.slug}
              onMouseEnter={() => setActive(p.slug)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(p.slug)}
              onBlur={() => setActive(null)}
            >
              {p.short}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

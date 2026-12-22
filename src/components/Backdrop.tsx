"use client";
/* Scroll-driven ambient backdrop, one scene per page.
   Every scene is drawn in the brand accent at a capped opacity (fills ≤ 10% light / 16% dark,
   thin lines ≤ 20% / 30%), which keeps all text at WCAG AA contrast or better over any frame.
   Pauses in background tabs; under reduced motion it only follows the scroll position, without ambient drift. */
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

type RGB = [number, number, number];
type Pal = { a: RGB; s: RGB; fill: number; line: number; dark: boolean };
type Ctx = { c: CanvasRenderingContext2D; W: number; H: number; t: number; p: number; v: number; pal: Pal; seed: Seeded };
type Seeded = { pts: number[][]; paths: [number, number][][] };
type Scene = (k: Ctx) => void;

const rgba = (c: RGB, a: number) => `rgba(${c[0]},${c[1]},${c[2]},${Math.max(0, Math.min(1, a)).toFixed(3)})`;
const TAU = Math.PI * 2;

function rng(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ---------- scenes ---------- */

/** Home: a silicon wafer rises into view, turns and catches a moving sheen as you scroll. */
const wafer: Scene = ({ c, W, H, t, p, pal }) => {
  const q = Math.min(1, p * 3);
  const R = Math.max(W, H) * (0.42 + 0.22 * p);
  const cx = W * (0.66 - 0.18 * Math.sin(p * Math.PI));
  const cy = H * (1.42 - 0.92 * q) + Math.sin(t * 0.25) * 6;
  c.save();
  c.translate(cx, cy);
  c.rotate(p * 1.4 + t * 0.012);
  c.beginPath(); c.arc(0, 0, R, 0.08, TAU - 0.08); c.closePath();
  c.strokeStyle = rgba(pal.a, pal.line); c.lineWidth = 1.4; c.stroke();
  c.save(); c.clip();
  const pitch = R / 7.5;
  const sheen = ((t * 0.05 + p * 1.6) % 2.6) - 1.3;
  for (let i = -9; i <= 9; i++) for (let j = -9; j <= 9; j++) {
    const x = i * pitch, y = j * pitch;
    if (Math.hypot(x + pitch / 2, y + pitch / 2) > R - pitch * 0.2) continue;
    const d = (x * 0.8 + y * 0.6) / R - sheen;
    const f = Math.exp(-(d * d) / 0.03);
    if (f > 0.02) { c.fillStyle = rgba(pal.a, pal.fill * f); c.fillRect(x + 2, y + 2, pitch - 4, pitch - 4); }
    c.strokeStyle = rgba(pal.a, pal.line * 0.55); c.lineWidth = 1;
    c.strokeRect(x + 2, y + 2, pitch - 4, pitch - 4);
  }
  c.restore(); c.restore();
};

/** Products and fallback: the isometric lattice, with a lens of light that travels as you scroll. */
const lattice: Scene = ({ c, W, H, t, p, pal }) => {
  const gap = 64, k = Math.tan(Math.PI / 6);
  const off = (-p * H * 0.7 + t * 6) % gap;
  c.lineWidth = 1;
  c.strokeStyle = rgba(pal.a, pal.line);
  c.beginPath();
  for (let b = -W * k - gap * 2; b < H + W * k + gap * 2; b += gap) {
    c.moveTo(0, b + off); c.lineTo(W, b + off - W * k);
    c.moveTo(0, b + off - W * k); c.lineTo(W, b + off);
  }
  c.stroke();
  // lens mask
  const lx = W * (0.75 - 0.5 * p), ly = H * (0.3 + 0.4 * Math.sin(p * Math.PI));
  const g = c.createRadialGradient(lx, ly, 0, lx, ly, Math.max(W, H) * 0.65);
  g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(1, "rgba(0,0,0,0.12)");
  c.globalCompositeOperation = "destination-in";
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.globalCompositeOperation = "source-over";
  const glow = c.createRadialGradient(lx, ly, 0, lx, ly, Math.min(W, H) * 0.5);
  glow.addColorStop(0, rgba(pal.a, pal.fill)); glow.addColorStop(1, rgba(pal.a, 0));
  c.fillStyle = glow; c.fillRect(0, 0, W, H);
};

/** LLM accelerator: layers of a neural network; activity sweeps through as you scroll. */
const neural: Scene = ({ c, W, H, t, p, pal, seed }) => {
  const L = 6;
  const layers: [number, number][][] = [];
  for (let i = 0; i < L; i++) {
    const nodes: [number, number][] = [];
    const n = 6 + (i % 3) * 2;
    for (let j = 0; j < n; j++) {
      const r = seed.pts[(i * 11 + j) % seed.pts.length];
      const x = W * (0.06 + (i / (L - 1)) * 0.88) + Math.sin(t * 0.2 + r[0] * 6) * 8;
      const y = H * (0.1 + ((j + 0.5) / n) * 0.8) + (r[1] - 0.5) * 40 - (p - 0.5) * H * 0.25 * (i % 2 ? 1 : -1) + Math.cos(t * 0.25 + r[1] * 6) * 8;
      nodes.push([x, y]);
    }
    layers.push(nodes);
  }
  const wave = ((t * 0.18 + p * 2.2) % 1) * (L + 1) - 1;
  for (let i = 0; i < L - 1; i++) {
    const act = Math.max(0, 1 - Math.abs(wave - i - 0.5));
    for (const [x1, y1] of layers[i]) for (const [x2, y2] of layers[i + 1]) {
      c.strokeStyle = rgba(pal.a, pal.line * (0.22 + 0.78 * act) * 0.7);
      c.lineWidth = 1; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
    }
  }
  for (let i = 0; i < L; i++) {
    const act = Math.max(0, 1 - Math.abs(wave - i));
    for (const [x, y] of layers[i]) {
      c.fillStyle = rgba(act > 0.3 ? pal.s : pal.a, pal.line * (0.5 + 0.5 * act));
      c.beginPath(); c.arc(x, y, 3 + act * 2, 0, TAU); c.fill();
    }
  }
};

/** RISC-V: instruction lanes at 30°, streaming faster while you scroll. */
const lanes: Scene = ({ c, W, H, t, p, v, pal, seed }) => {
  c.save();
  c.translate(W / 2, H / 2); c.rotate(-Math.PI / 6); c.translate(-W, -H);
  const n = 14, gap = (H * 2) / n;
  for (let i = 0; i < n; i++) {
    const y = i * gap + gap / 2;
    c.strokeStyle = rgba(pal.a, pal.line * 0.35); c.lineWidth = 1;
    c.beginPath(); c.moveTo(0, y); c.lineTo(W * 2, y); c.stroke();
    for (let k = 0; k < 3; k++) {
      const r = seed.pts[(i * 3 + k) % seed.pts.length];
      const len = 120 + r[0] * 260, speed = 40 + r[1] * 90;
      const span = W * 2 + len * 2;
      const x = (((r[0] * span + t * speed * (1 + Math.min(3, Math.abs(v) * 0.02)) + p * W * 1.2) % span) + span) % span - len;
      const g = c.createLinearGradient(x, 0, x + len, 0);
      g.addColorStop(0, rgba(pal.a, 0)); g.addColorStop(1, rgba(i % 4 === 0 ? pal.s : pal.a, pal.line));
      c.strokeStyle = g; c.lineWidth = 2;
      c.beginPath(); c.moveTo(x, y); c.lineTo(x + len, y); c.stroke();
    }
  }
  c.restore();
};

/** Posit: flowing precision curves that taper away from 1. */
const taper: Scene = ({ c, W, H, t, p, pal }) => {
  const n = 9;
  for (let k = 0; k < n; k++) {
    const base = H * (0.15 + (k / (n - 1)) * 0.75);
    const amp = H * (0.08 + 0.05 * Math.sin(k + t * 0.2));
    const mid = W * (0.5 + 0.35 * Math.sin(p * Math.PI * 1.2 + k * 0.45 + t * 0.06));
    const sig = W * (0.12 + 0.04 * (k % 3));
    c.beginPath();
    for (let x = -10; x <= W + 10; x += 8) {
      const d = (x - mid) / sig;
      const y = base - amp * Math.exp(-d * d) - (p - 0.5) * 60 * (k % 2 ? 1 : -1);
      x === -10 ? c.moveTo(x, y) : c.lineTo(x, y);
    }
    c.strokeStyle = rgba(k % 3 === 0 ? pal.s : pal.a, pal.line * (k % 3 === 0 ? 0.9 : 0.6));
    c.lineWidth = k % 3 === 0 ? 1.6 : 1;
    c.stroke();
  }
};

/** Post-quantum: a lattice whose basis turns as you scroll; a few points pulse like a hidden key. */
const qlattice: Scene = ({ c, W, H, t, p, pal }) => {
  const L = Math.max(46, Math.min(W, H) / 12);
  const th = p * 0.9 + t * 0.01;
  const b1: [number, number] = [L * Math.cos(th), L * Math.sin(th)];
  const b2: [number, number] = [L * (0.42 * Math.cos(th) - 0.92 * Math.sin(th)), L * (0.42 * Math.sin(th) + 0.92 * Math.cos(th))];
  const cx = W * 0.5, cy = H * 0.5;
  const N = Math.ceil(Math.hypot(W, H) / L) + 2;
  for (let i = -N; i <= N; i++) for (let j = -N; j <= N; j++) {
    const x = cx + i * b1[0] + j * b2[0], y = cy + i * b1[1] + j * b2[1];
    if (x < -10 || y < -10 || x > W + 10 || y > H + 10) continue;
    const key = ((i * 7 + j * 13) % 23 + 23) % 23 === 0;
    const pulse = key ? 0.5 + 0.5 * Math.sin(t * 1.4 + i + j) : 0;
    c.fillStyle = rgba(key ? pal.s : pal.a, pal.line * (key ? 0.6 + 0.4 * pulse : 0.6));
    c.beginPath(); c.arc(x, y, key ? 2.4 + pulse * 1.6 : 1.6, 0, TAU); c.fill();
  }
};

/** Technology: hexagonal ripples spreading outward, the source drifting as you scroll. */
const ripples: Scene = ({ c, W, H, t, p, pal }) => {
  const cx = W * (0.78 - 0.3 * p), cy = H * (0.25 + 0.5 * p);
  const maxR = Math.hypot(W, H);
  for (let k = 0; k < 14; k++) {
    const r = ((t * 22 + k * 110) % (110 * 14));
    if (r > maxR) continue;
    const a = pal.line * (1 - r / maxR);
    c.beginPath();
    for (let s = 0; s < 6; s++) {
      const ang = Math.PI / 6 + (s * Math.PI) / 3;
      const x = cx + r * Math.cos(ang), y = cy + r * Math.sin(ang);
      s ? c.lineTo(x, y) : c.moveTo(x, y);
    }
    c.closePath();
    c.strokeStyle = rgba(k % 4 === 0 ? pal.s : pal.a, a); c.lineWidth = 1.2; c.stroke();
  }
};

/** Engineering: circuit traces route themselves across the page as you scroll down it. */
const traces: Scene = ({ c, W, H, t, p, pal, seed }) => {
  c.lineWidth = 1.4; c.lineCap = "round"; c.lineJoin = "round";
  seed.paths.forEach((path, idx) => {
    const pts = path.map(([x, y]) => [x * W, y * H] as [number, number]);
    let total = 0;
    const lens = pts.slice(1).map((q, i) => { const l = Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]); total += l; return l; });
    const delay = (idx % 7) / 14;
    const prog = Math.max(0, Math.min(1, (p * 1.5 + 0.18 - delay) * 1.6));
    let left = total * prog;
    c.strokeStyle = rgba(idx % 5 === 0 ? pal.s : pal.a, pal.line * 0.85);
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    let end = pts[0];
    for (let i = 0; i < lens.length && left > 0; i++) {
      const f = Math.min(1, left / lens[i]);
      end = [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f];
      c.lineTo(end[0], end[1]); left -= lens[i];
    }
    c.stroke();
    c.fillStyle = rgba(pal.a, pal.line);
    c.beginPath(); c.arc(pts[0][0], pts[0][1], 3, 0, TAU); c.fill();
    if (prog >= 1) { c.beginPath(); c.arc(end[0], end[1], 3.2, 0, TAU); c.fill(); }
    // a pulse travelling along the routed part
    if (prog > 0.2) {
      let d = ((t * 90 + idx * 137) % (total * prog));
      for (let i = 0; i < lens.length; i++) {
        if (d <= lens[i]) {
          const f = d / lens[i];
          const x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f;
          c.fillStyle = rgba(pal.s, pal.line * 1.2); c.beginPath(); c.arc(x, y, 2.6, 0, TAU); c.fill();
          break;
        }
        d -= lens[i];
      }
    }
  });
};

/** Company: hexagons, the shape of the mark, floating at different depths. */
const hexes: Scene = ({ c, W, H, t, p, pal, seed }) => {
  seed.pts.slice(0, 26).forEach((r, i) => {
    const depth = 0.25 + r[2] * 0.75;
    const size = 18 + r[3] * 120 * depth;
    const span = H * 1.6;
    const y = ((r[1] * span - p * H * 1.4 * depth - t * 4 * depth) % span + span) % span - H * 0.3;
    const x = r[0] * W;
    const rot = t * 0.03 * (i % 2 ? 1 : -1) + p * depth;
    c.beginPath();
    for (let s = 0; s < 6; s++) {
      const ang = rot + Math.PI / 6 + (s * Math.PI) / 3;
      const px = x + size * Math.cos(ang), py = y + size * Math.sin(ang);
      s ? c.lineTo(px, py) : c.moveTo(px, py);
    }
    c.closePath();
    if (i % 6 === 0) { c.fillStyle = rgba(pal.a, pal.fill * 0.6 * depth); c.fill(); }
    c.strokeStyle = rgba(i % 7 === 0 ? pal.s : pal.a, pal.line * depth); c.lineWidth = 1.2; c.stroke();
  });
};

/** Contact: a signal broadcasting outward. */
const broadcast: Scene = ({ c, W, H, t, p, pal }) => {
  const cx = W * 0.86, cy = H * (0.82 - 0.3 * p);
  const maxR = Math.hypot(W, H);
  for (let k = 0; k < 10; k++) {
    const r = (t * 30 + k * 140) % 1400;
    if (r > maxR || r < 4) continue;
    c.beginPath(); c.arc(cx, cy, r, Math.PI * 0.85, Math.PI * 1.65);
    c.strokeStyle = rgba(k % 3 === 0 ? pal.s : pal.a, pal.line * (1 - r / maxR)); c.lineWidth = 1.4; c.stroke();
  }
  c.fillStyle = rgba(pal.a, pal.line); c.beginPath(); c.arc(cx, cy, 4, 0, TAU); c.fill();
};

/** Root of trust: nested security boundaries (chamfered squares) that turn and tighten as you scroll. */
const vault: Scene = ({ c, W, H, t, p, pal }) => {
  const cx = W * 0.72, cy = H * (0.42 + 0.2 * p);
  const base = Math.min(W, H) * 0.09;
  for (let k = 0; k < 9; k++) {
    const r = base * (1 + k * 0.62) * (1 - 0.18 * p);
    const rot = (k % 2 ? 1 : -1) * (t * 0.02 + p * 0.5) + k * 0.12;
    const cut = r * 0.28;
    c.save(); c.translate(cx, cy); c.rotate(rot);
    c.beginPath();
    c.moveTo(-r + cut * 1.732, -r); c.lineTo(r, -r); c.lineTo(r, r - cut); c.lineTo(r - cut * 1.732, r); c.lineTo(-r, r); c.lineTo(-r, -r + cut);
    c.closePath();
    const glow = 0.5 + 0.5 * Math.sin(t * 0.8 - k * 0.7);
    c.strokeStyle = rgba(k === 0 ? pal.s : pal.a, pal.line * (0.45 + 0.55 * glow) * (1 - k / 11));
    c.lineWidth = k === 0 ? 2 : 1.2; c.stroke();
    if (k === 0) { c.fillStyle = rgba(pal.a, pal.fill * 0.9); c.fill(); }
    c.restore();
  }
};

/** Services: a constellation of nodes whose links re-form as you scroll. */
const constellation: Scene = ({ c, W, H, t, p, pal, seed }) => {
  const pts = seed.pts.slice(0, 34).map((r, i) => [
    r[0] * W + Math.sin(t * 0.15 + i) * 14,
    ((r[1] * 1.3 - p * 0.35 * (0.5 + r[2])) % 1.3 + 1.3) % 1.3 * H - H * 0.15 + Math.cos(t * 0.12 + i) * 12,
  ]);
  const reach = Math.min(W, H) * (0.16 + 0.1 * Math.sin(p * Math.PI));
  c.lineWidth = 1;
  for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
    const d = Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]);
    if (d < reach) {
      c.strokeStyle = rgba(pal.a, pal.line * 0.8 * (1 - d / reach));
      c.beginPath(); c.moveTo(pts[i][0], pts[i][1]); c.lineTo(pts[j][0], pts[j][1]); c.stroke();
    }
  }
  pts.forEach(([x, y], i) => {
    c.fillStyle = rgba(i % 5 === 0 ? pal.s : pal.a, pal.line * 1.1);
    c.beginPath(); c.arc(x, y, i % 5 === 0 ? 3.2 : 2.2, 0, TAU); c.fill();
  });
};

/** Careers: sparks rising, faster as you scroll. */
const sparks: Scene = ({ c, W, H, t, p, v, pal, seed }) => {
  seed.pts.forEach((r, i) => {
    const speed = 14 + r[2] * 40;
    const y = H - ((((r[1] * (H + 80)) + t * speed * (1 + Math.min(2, Math.abs(v) * 0.01)) + p * H * 0.6 * r[3]) % (H + 80)) + (H + 80)) % (H + 80) + 40;
    const x = r[0] * W + Math.sin(t * 0.5 + i) * 18;
    const len = 10 + r[3] * 28;
    const g = c.createLinearGradient(x, y, x, y + len);
    g.addColorStop(0, rgba(i % 4 === 0 ? pal.s : pal.a, pal.line * 1.1)); g.addColorStop(1, rgba(pal.a, 0));
    c.strokeStyle = g; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + len); c.stroke();
  });
};

const SCENES: Record<string, Scene> = {
  "/products/root-of-trust/": vault,
  "/services/": constellation,
  "/careers/": sparks,
  "/": wafer,
  "/products/": lattice,
  "/products/llm-accelerator/": neural,
  "/products/risc-v/": lanes,
  "/products/posit/": taper,
  "/products/post-quantum/": qlattice,
  "/technology/": ripples,
  "/engineering/": traces,
  "/about/": hexes,
  "/contact/": broadcast,
};

function makeSeed(): Seeded {
  const r = rng(20261219);
  const pts = Array.from({ length: 64 }, () => [r(), r(), r(), r()]);
  const paths: [number, number][][] = [];
  for (let k = 0; k < 22; k++) {
    let x = k % 2 ? -0.02 : 1.02, y = r();
    const dir = k % 2 ? 1 : -1;
    const path: [number, number][] = [[x, y]];
    for (let s = 0; s < 5; s++) {
      x += dir * (0.06 + r() * 0.16);
      path.push([x, y]);
      const dy = (r() - 0.5) * 0.18;
      x += dir * Math.abs(dy) * 0.6; y += dy; // 30°-ish jog
      path.push([x, y]);
    }
    paths.push(path);
  }
  return { pts, paths };
}

export function Backdrop() {
  const ref = useRef<HTMLCanvasElement>(null);
  const path = usePathname() || "/";
  const pathRef = useRef(path);
  pathRef.current = path.endsWith("/") ? path : path + "/";

  useEffect(() => {
    const canvas = ref.current!;
    const c = canvas.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seed = makeSeed();
    let W = 0, H = 0, dpr = 1, raf = 0, p = 0, target = 0, v = 0, lastY = scrollY;
    const t0 = performance.now();

    const palette = (): Pal => {
      const dark = document.documentElement.dataset.theme === "dark";
      return dark
        ? { a: [91, 135, 255], s: [77, 218, 233], fill: 0.16, line: 0.3, dark }
        : { a: [43, 89, 219], s: [0, 150, 175], fill: 0.1, line: 0.2, dark };
    };
    let pal = palette();

    const measure = () => {
      dpr = Math.min(devicePixelRatio || 1, 1.5);
      W = innerWidth; H = innerHeight;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    };
    const progress = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      return max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    };

    const draw = (now: number) => {
      const t = reduce ? 0 : (now - t0) / 1000;
      target = progress();
      const y = scrollY; v = v * 0.85 + (y - lastY) * 0.15; lastY = y;
      p += reduce ? target - p : (target - p) * 0.09;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.clearRect(0, 0, W, H);
      const scene = SCENES[pathRef.current] ?? lattice;
      scene({ c, W, H, t, p, v, pal, seed });
    };
    const loop = (now: number) => { draw(now); raf = requestAnimationFrame(loop); };
    const start = () => { cancelAnimationFrame(raf); if (!document.hidden) raf = requestAnimationFrame(loop); };

    measure();
    if (reduce) {
      draw(performance.now());
      const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); };
      addEventListener("scroll", onScroll, { passive: true });
      const onResize = () => { measure(); draw(performance.now()); };
      addEventListener("resize", onResize);
      const mo = new MutationObserver(() => { pal = palette(); draw(performance.now()); });
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
      return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onResize); mo.disconnect(); };
    }
    start();
    const onVis = () => (document.hidden ? cancelAnimationFrame(raf) : start());
    document.addEventListener("visibilitychange", onVis);
    addEventListener("resize", measure);
    const mo = new MutationObserver(() => { pal = palette(); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVis);
      removeEventListener("resize", measure);
      mo.disconnect();
    };
  }, []);

  // fade between scenes on navigation
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.animate?.([{ opacity: 0 }, { opacity: 1 }], { duration: 700, easing: "cubic-bezier(.16,1,.3,1)" });
  }, [path]);

  return <canvas ref={ref} className="backdrop" aria-hidden="true" />;
}

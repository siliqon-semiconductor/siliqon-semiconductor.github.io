"use client";
/* Keeps justified paragraphs tidy: if a paragraph's last line covers less than half the measure, the paragraph is
   narrowed in small steps (to no less than 60%) until the words reflow and the last line is at least half full.
   Re-runs after fonts load, on resize and on navigation. */
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const SELECTOR = "main p, main dd, footer p";
const SKIP = ".tagline, .flag, .small, .role, .crumbs, .hndl-answer, .status";
const MIN_RATIO = 0.5;

function lines(p: HTMLElement) {
  const r = document.createRange();
  r.selectNodeContents(p);
  const rects = Array.from(r.getClientRects()).filter((x) => x.width > 1);
  if (!rects.length) return { count: 0, last: 0 };
  const tops: number[] = [];
  for (const x of rects) if (!tops.some((t) => Math.abs(t - x.top) < 4)) tops.push(x.top);
  const lastTop = Math.max(...tops);
  const onLast = rects.filter((x) => Math.abs(x.top - lastTop) < 4);
  const left = Math.min(...onLast.map((x) => x.left)), right = Math.max(...onLast.map((x) => x.right));
  return { count: tops.length, last: right - left };
}

function fit(p: HTMLElement) {
  p.style.maxWidth = "";
  const full = p.clientWidth;
  if (!full) return;
  const base = lines(p);
  if (base.count < 2 || base.last / full >= MIN_RATIO) return;
  let best = { w: 0, ratio: base.last / full };
  for (let f = 0.98; f >= 0.6; f -= 0.02) {
    const w = Math.floor(full * f);
    p.style.maxWidth = `${w}px`;
    const l = lines(p);
    const ratio = l.last / p.clientWidth;
    if (ratio >= MIN_RATIO && l.count <= base.count + 1) return; // keep this width
    if (ratio > best.ratio) best = { w, ratio };
  }
  p.style.maxWidth = best.w ? `${best.w}px` : "";
}

export function TextFit() {
  const path = usePathname();
  useEffect(() => {
    let t = 0;
    const run = () => {
      document.querySelectorAll<HTMLElement>(SELECTOR).forEach((p) => {
        if (!p.matches(SKIP)) fit(p);
      });
    };
    const later = () => { clearTimeout(t); t = window.setTimeout(run, 150); };
    run();
    document.fonts?.ready.then(run);
    let lastW = innerWidth;
    const onResize = () => { if (innerWidth !== lastW) { lastW = innerWidth; later(); } };
    addEventListener("resize", onResize);
    return () => { removeEventListener("resize", onResize); clearTimeout(t); };
  }, [path]);
  return null;
}

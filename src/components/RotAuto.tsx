"use client";
/* Self-running chain of trust: while visible, layers are verified one by one from the silicon upward, held, then
   re-verified. Each step re-triggers the layer's highlight animation. Shows the fully verified state under reduced motion. */
import { useEffect, useRef, useState } from "react";
import { RotArt } from "./Illustrations";

const SEQUENCE = [1, 2, 3, 4, 5, 6, 6, 6, 6, 6]; // climb, then hold the verified stack
const STEP_MS = 700;

export function RotAuto() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(6);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0, k = 0;
    const stop = () => { window.clearInterval(timer); timer = 0; };
    const start = () => {
      stop(); k = 0; setActive(SEQUENCE[0]);
      timer = window.setInterval(() => { k = (k + 1) % SEQUENCE.length; setActive(SEQUENCE[k]); }, STEP_MS);
    };
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : (stop(), setActive(6))), { threshold: 0.25 });
    io.observe(ref.current!);
    const onVis = () => (document.hidden ? stop() : null);
    document.addEventListener("visibilitychange", onVis);
    return () => { io.disconnect(); stop(); document.removeEventListener("visibilitychange", onVis); };
  }, []);

  return <div ref={ref} className="rot-auto-wrap"><RotArt active={active} /></div>;
}

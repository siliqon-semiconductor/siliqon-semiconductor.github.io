"use client";
/* A soft pool of brand-tinted light that drifts after the pointer across the page background.
   No visible shape: just a faint glow, capped in strength so text contrast is unaffected.
   Mouse/trackpad only; off under reduced motion. One element, animated only while the pointer moves. */
import { useEffect, useRef } from "react";

export function CursorFx() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current!;
    let x = 0, y = 0, tx = 0, ty = 0, raf = 0, shown = false;

    const loop = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.3 ? requestAnimationFrame(loop) : 0;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX; ty = e.clientY;
      if (!shown) { shown = true; x = tx; y = ty; el.dataset.visible = "true"; }
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const hide = () => { shown = false; el.dataset.visible = "false"; };

    addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("mouseleave", hide);
    addEventListener("blur", hide);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("mouseleave", hide);
      removeEventListener("blur", hide);
    };
  }, []);

  return <div ref={ref} className="cursor-glow" aria-hidden="true" />;
}

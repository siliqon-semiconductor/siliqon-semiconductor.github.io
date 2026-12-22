"use client";
/* A soft trailing ring that follows the pointer with eased motion. Grows over links and buttons, compresses on press,
   steps aside over text fields. The native cursor stays visible. Mouse/trackpad only; off under reduced motion.
   One element, animated only while the pointer is moving. */
import { useEffect, useRef } from "react";

const INTERACTIVE = "a, button, summary, [role='button'], select, label, .die-wrap canvas";
const TEXT = "input, textarea";

export function CursorFx() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current!;
    let x = 0, y = 0, tx = 0, ty = 0, raf = 0, shown = false;

    const loop = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.15 ? requestAnimationFrame(loop) : 0;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX; ty = e.clientY;
      if (!shown) { shown = true; x = tx; y = ty; el.dataset.visible = "true"; }
      const target = e.target as Element | null;
      el.dataset.state = target?.closest(TEXT) ? "text" : target?.closest(INTERACTIVE) ? "link" : "";
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const down = () => { el.dataset.down = "true"; };
    const up = () => { el.dataset.down = "false"; };
    const hide = () => { shown = false; el.dataset.visible = "false"; };

    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerdown", down, { passive: true });
    addEventListener("pointerup", up, { passive: true });
    document.documentElement.addEventListener("mouseleave", hide);
    addEventListener("blur", hide);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", move);
      removeEventListener("pointerdown", down);
      removeEventListener("pointerup", up);
      document.documentElement.removeEventListener("mouseleave", hide);
      removeEventListener("blur", hide);
    };
  }, []);

  return <div ref={ref} className="cursor-ring" aria-hidden="true"><span /></div>;
}

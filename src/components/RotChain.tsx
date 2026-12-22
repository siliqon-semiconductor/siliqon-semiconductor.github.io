"use client";
/* Scroll-driven chain of trust: the illustration stays pinned while each boot stage scrolls past,
   lighting the matching layer. Works in both scroll directions. */
import { useEffect, useRef, useState } from "react";
import { CHAIN, RotArt } from "./Illustrations";

const STEPS = [
  "At power-on, an isolated security core holds the device keys and starts the chain.",
  "Immutable first-stage code is measured and checked against the trust anchor.",
  "The bootloader executes only after its signature has been authenticated.",
  "Firmware images and updates are validated for integrity and origin.",
  "The kernel launches on a platform whose state remote verifiers can attest.",
  "Applications inherit a chain that reaches all the way back to silicon.",
];

export function RotChain() {
  const [active, setActive] = useState(1);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    // active stage = how many steps have crossed the middle of the viewport; exact at any scroll speed, both directions
    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = innerHeight * 0.55;
      const n = refs.current.filter((el) => el && el.getBoundingClientRect().top < mid).length;
      setActive(Math.max(1, n));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div className="chain">
      <div className="chain-art">
        <RotArt active={active} />
      </div>
      <ol className="chain-steps">
        {CHAIN.map((name, i) => (
          <li
            key={name}
            data-i={i}
            ref={(el) => { refs.current[i] = el; }}
            className={i < active ? "done" : undefined}
            aria-current={i === active - 1 ? "step" : undefined}
          >
            <h3>{name}</h3>
            <p>{STEPS[i]}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

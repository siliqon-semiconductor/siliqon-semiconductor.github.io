"use client";
/* Scroll-triggered motion that replays every time a block re-enters the viewport, scrolling down or up.
   Adds `.fx` to content blocks and toggles `.in-view`; CSS in globals.css does the rest.
   Product illustrations and diagrams run their animation only while `.in-view` is set, so each visit restarts them. */
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const SELECTOR = [
  ".section-head", ".limits-head", ".limit", ".tile", ".product-row", ".step", ".person",
  ".feature", ".cols-2 article", ".pd-hero > *", ".split > *", ".nda", ".cta-in", ".custom-band",
  ".next-links a", ".tags", ".specimen",
  ".cap", ".bento-tile", ".model", ".flow li", ".reason", ".disciplines li", ".topic", ".region", ".industries li",
  ".hndl", ".std", ".versus", ".faq", ".openings", ".soon", ".research", ".arch", ".flagship-art", ".flagship-copy", ".pair",
  ".rot-hero-art", ".contact-art", ".job",
].join(",");

export function ScrollFx() {
  const path = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("fx-ready");
    const els = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR)).filter((el) => !el.closest(".hero"));
    // stagger siblings of the same kind
    els.forEach((el) => {
      el.classList.add("fx");
      const sibs = el.parentElement ? Array.from(el.parentElement.children).filter((c) => c.classList.contains("fx") || c.matches(SELECTOR)) : [];
      el.style.setProperty("--fx-i", String(Math.max(0, sibs.indexOf(el))));
    });
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const el = e.target as HTMLElement;
          if (e.isIntersecting && e.intersectionRatio >= 0.12) el.classList.add("in-view");
          else if (!e.isIntersecting) el.classList.remove("in-view");
        }
      },
      { threshold: [0, 0.12], rootMargin: "0px 0px -6% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [path]);

  return null;
}

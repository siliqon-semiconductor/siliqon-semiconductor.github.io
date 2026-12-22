"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LogoCompact } from "./brand/Logo";
import { ThemeToggle } from "./ThemeToggle";
import { nav } from "@/data/site";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const path = usePathname() || "/";

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 12);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const current = (href: string) => ((href === "/" ? path === "/" : path.startsWith(href)) ? "page" : undefined);

  return (
    <>
      <header className="nav" data-scrolled={scrolled} data-open={open}>
        <div className="wrap nav-in">
          <Link href="/" className="nav-logo" aria-label="Siliqon Semiconductors, home">
            <LogoCompact />
          </Link>
          <nav className="nav-links" aria-label="Main">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} aria-current={current(n.href)}>
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="nav-tools">
            <ThemeToggle />
            <Link href="/contact/" className="btn btn-primary">Contact us</Link>
            <button
              type="button"
              className="icon-btn menu-btn"
              aria-expanded={open}
              aria-controls="menu-sheet"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h10" />}
              </svg>
            </button>
          </div>
        </div>
      </header>
      <div id="menu-sheet" className="sheet" hidden={!open}>
        {[...nav, { label: "Contact", href: "/contact/" }].map((n, i) => (
          <Link key={n.href} href={n.href} aria-current={current(n.href)} style={{ ["--i" as string]: i }}>
            {n.label}
          </Link>
        ))}
      </div>
    </>
  );
}

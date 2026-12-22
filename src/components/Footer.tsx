import Link from "next/link";
import { LogoLockup } from "./brand/Logo";
import { nav, products, site } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <Link href="/" className="footer-logo" aria-label="Siliqon Semiconductors, home">
              <LogoLockup />
            </Link>
            <p>Silicon IP for hardware trust, post-quantum security, AI acceleration, RISC-V processing and posit computing.</p>
          </div>
          <div>
            <h2>Products</h2>
            <ul>
              {products.map((p) => (
                <li key={p.slug}><Link href={`/products/${p.slug}/`}>{p.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Company</h2>
            <ul>
              {nav.filter((n) => n.href !== "/products/" && n.href !== "/").map((n) => (
                <li key={n.href}><Link href={n.href}>{n.label}</Link></li>
              ))}
              <li><Link href="/engineering/">Engineering</Link></li>
              <li><Link href="/contact/">Contact</Link></li>
              {site.linkedin ? <li><a href={site.linkedin} rel="noopener noreferrer" target="_blank">LinkedIn</a></li> : null}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {year} Siliqon Semiconductors. All rights reserved.</span>
          {site.email ? <a href={`mailto:${site.email}`}>{site.email}</a> : null}
        </div>
      </div>
    </footer>
  );
}

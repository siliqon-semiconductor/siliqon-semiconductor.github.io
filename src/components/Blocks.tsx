import Link from "next/link";
import { founders, steps } from "@/data/site";

export function Arrow() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M2 8h11M9 4l4 4-4 4" />
    </svg>
  );
}

export function Steps() {
  return (
    <ol className="steps">
      {steps.map((s) => (
        <li className="step" key={s.title}>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function Founders() {
  return (
    <div className="people">
      {founders.map((f) => (
        <article className="panel person" key={f.name}>
          <div className="panel-in">
            {f.photo ? (
              <picture className="portrait">
                <source srcSet={`${f.photo}.webp`} type="image/webp" />
                <img src={`${f.photo}.jpg`} alt={`Portrait of ${f.name}`} width={480} height={480} loading="lazy" decoding="async" />
              </picture>
            ) : (
              <div className="monogram" aria-hidden="true">{f.initials}</div>
            )}
            <div>
              <h3>{f.name}</h3>
              <p className="role">{f.role}</p>
              <p>{f.text}</p>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export function Cta({
  title = "Partner with Siliqon",
  text = "Discuss your SoC requirements with our engineering team and explore how Siliqon IP can accelerate your roadmap.",
}: { title?: string; text?: string }) {
  return (
    <section className="cta" aria-label="Contact">
      <div className="wrap cta-in">
        <h2 className="h2">{title}</h2>
        <p>{text}</p>
        <Link href="/contact/" className="btn btn-primary">Contact us</Link>
      </div>
    </section>
  );
}

export function PageHead({
  crumbs,
  title,
  lede,
  children,
}: { crumbs?: { label: string; href: string }[]; title: string; lede?: string; children?: React.ReactNode }) {
  return (
    <section className="page-head">
      <div className="wrap">
        {crumbs ? (
          <nav className="crumbs" aria-label="Breadcrumb">
            {crumbs.map((c, i) => (
              <span key={c.href}>
                <Link href={c.href}>{c.label}</Link>
                {i < crumbs.length - 1 ? <span aria-hidden="true"> /</span> : null}
              </span>
            ))}
          </nav>
        ) : null}
        <h1 className="display">{title}</h1>
        {lede ? <p className="lede">{lede}</p> : null}
        {children}
      </div>
    </section>
  );
}

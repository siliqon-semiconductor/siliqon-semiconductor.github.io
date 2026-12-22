import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cta, PageHead } from "@/components/Blocks";
import { ProductVisual } from "@/components/Specimens";
import { PqcExtras } from "@/components/PqcExtras";
import { productBySlug, products } from "@/data/site";

export function generateStaticParams() {
  // the root of trust has its own dedicated page at /products/root-of-trust/
  return products.filter((p) => p.slug !== "root-of-trust").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = productBySlug(slug);
  return p ? { title: p.name, description: p.summary } : { title: "Product" };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = productBySlug(slug);
  if (!p) notFound();
  const others = products.filter((o) => o.slug !== p.slug);

  return (
    <>
      <PageHead crumbs={[{ label: "Products", href: "/products/" }, { label: p.name, href: `/products/${p.slug}/` }]} title={p.headline} lede={p.summary} />

      <section className="section">
        <div className="wrap pd-hero">
          <div className="section-head">
            <h2 className="h2"><span className="slash" aria-hidden="true" />Overview</h2>
            <p className="lede">{p.why}</p>
          </div>
          <div className="specimen"><ProductVisual slug={p.slug} live /></div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="wrap">
          <h2 className="h2"><span className="slash" aria-hidden="true" />Key features</h2>
          <div className="features">
            {p.capabilities.map((c) => (
              <div className="feature" key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            ))}
          </div>
          <div className="split" style={{ marginTop: "clamp(48px, 6vw, 80px)" }}>
            <h3 className="h3">Target applications</h3>
            <ul className="tags">
              {p.applications.map((a) => <li key={a}>{a}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {p.slug === "post-quantum" ? <PqcExtras /> : null}

      <section className="section">
        <div className="wrap">
          <div className="nda panel">
            <div className="panel-in">
              <div>
                <h2 className="h3">Technical documentation</h2>
                <p>Datasheets, architecture details and evaluation options are available under NDA.</p>
              </div>
              <Link href="/contact/" className="btn btn-primary">Request information</Link>
            </div>
          </div>
          <h2 className="h3" style={{ margin: "clamp(56px, 7vw, 96px) 0 20px" }}>Related IP</h2>
          <div className="next-links">
            {others.map((o) => (
              <Link key={o.slug} href={`/products/${o.slug}/`}>
                <span>{o.short}</span>
                <strong>{o.name}</strong>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}

import Link from "next/link";
import { DieHero } from "@/components/DieHero";
import { ProductVisual } from "@/components/Specimens";
import { Arrow, Cta, Founders, Steps } from "@/components/Blocks";
import { limits, products, productBySlug } from "@/data/site";

const tileClass: Record<string, string> = {
  "llm-accelerator": "tile tile-llm",
  "risc-v": "tile tile-rv",
  posit: "tile tile-posit",
  "post-quantum": "tile tile-pqc",
};

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1 id="hero-title" className="display">
              {["Engineering", "tomorrow’s", "silicon"].map((l, i) => (
                <span className="line" key={l}>
                  <span style={{ ["--i" as string]: i }}>{l}</span>
                </span>
              ))}
            </h1>
            <p className="tagline">
              {["Intelligent computing", "Efficient hardware", "Next-gen silicon"].map((t) => (
                <span key={t}>{t}</span>
              ))}
            </p>
            <p className="lede">
              Siliqon Semiconductors develops licensable IP cores for LLM acceleration, RISC-V processing, posit computing
              and post-quantum cryptography, enabling faster, more efficient SoCs that are secure by design.
            </p>
            <div className="hero-actions">
              <Link href="/products/" className="btn btn-primary">Explore IP portfolio</Link>
              <Link href="/contact/" className="btn btn-ghost">Contact us</Link>
            </div>
          </div>
          <DieHero />
        </div>
      </section>

      <section className="section" aria-labelledby="limits-title">
        <div className="wrap limits">
          <div className="limits-head">
            <h2 id="limits-title" className="h2"><span className="slash" aria-hidden="true" />Industry challenges</h2>
            <p className="lede">
              Modern computing faces four fundamental constraints. Each Siliqon IP family is designed to address one of them.
            </p>
          </div>
          <ol className="limit-list">
            {limits.map((l) => {
              const p = productBySlug(l.slug)!;
              return (
                <li className="limit" key={l.slug}>
                  <h3>{l.title}</h3>
                  <p>{l.text}</p>
                  <div className="answer">
                    <span>Siliqon solution</span>
                    <Link className="link" href={`/products/${p.slug}/`}>{p.name}</Link>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="ip-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="ip-title" className="h2"><span className="slash" aria-hidden="true" />The IP portfolio</h2>
            <p className="lede">
              Silicon IP for next-generation SoCs. License individual cores, or combine them into a complete compute subsystem.
            </p>
          </div>
          <div className="floorplan">
            <div className="fp-grid">
              {products.map((p) => (
                <article key={p.slug} className={tileClass[p.slug]}>
                  <div className="specimen"><ProductVisual slug={p.slug} /></div>
                  <div className="tile-text">
                    <h3><Link href={`/products/${p.slug}/`}>{p.name}</Link></h3>
                    <p>{p.summary}</p>
                    <span className="more" aria-hidden="true">Learn more <Arrow /></span>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div className="custom-band">
            <p>
              <strong>Custom silicon.</strong> Siliqon also offers custom IP development and SoC integration services.
            </p>
            <Link className="link" href="/contact/">Discuss custom IP</Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="process-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="process-title" className="h2"><span className="slash" aria-hidden="true" />Spec to silicon</h2>
            <p className="lede">A rigorous development methodology, from architecture through to SoC integration.</p>
          </div>
          <Steps />
          <p style={{ marginTop: 40 }}>
            <Link className="link" href="/engineering/">Our engineering approach</Link>
          </p>
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="team-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="team-title" className="h2"><span className="slash" aria-hidden="true" />Leadership</h2>
            <p className="lede">Siliqon Semiconductors is led by its co-founders, bringing together business leadership and deep hardware engineering expertise.</p>
          </div>
          <Founders />
        </div>
      </section>

      <Cta />
    </>
  );
}

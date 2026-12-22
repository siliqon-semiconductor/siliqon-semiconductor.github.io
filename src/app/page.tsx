import Link from "next/link";
import { DieHero } from "@/components/DieHero";
import { Icon, type IconName } from "@/components/Icons";
import { IndustryArt } from "@/components/IndustryArt";
import { RotArt } from "@/components/Illustrations";
import { ProductVisual } from "@/components/Specimens";
import { Arrow, Cta, Steps, Team } from "@/components/Blocks";
import { industries, limits, products, productBySlug } from "@/data/site";

const tileClass: Record<string, string> = {
  "root-of-trust": "tile tile-rot",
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
              Siliqon Semiconductors develops licensable IP cores for hardware roots of trust, post-quantum cryptography, LLM
              acceleration, RISC-V processing and posit computing, enabling efficient SoCs that are secure by design.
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
              Modern computing faces five fundamental constraints. Each Siliqon IP family is designed to address one of them.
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

      <section className="section flagship" aria-labelledby="flag-title">
        <div className="wrap flagship-grid">
          <div className="flagship-art"><RotArt /></div>
          <div className="flagship-copy">
            <p className="flag"><Icon name="shield" /> Flagship IP</p>
            <h2 id="flag-title" className="h2">Hardware root of trust</h2>
            <p className="lede">
              The immutable anchor of a secure SoC. Secure boot, device identity and key protection, in an isolated core that is
              ready for post-quantum cryptography.
            </p>
            <p className="body">Developed under the technical leadership of our CTO, whose doctoral research focused on this field.</p>
            <div className="hero-actions">
              <Link href="/products/root-of-trust/" className="btn btn-primary">Explore the root of trust</Link>
            </div>
          </div>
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

      <section className="section" aria-labelledby="ind-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="ind-title" className="h2"><span className="slash" aria-hidden="true" />Target industries</h2>
            <p className="lede">Markets where trusted, efficient chips matter most, and for which Siliqon IP is being designed.</p>
          </div>
          <ul className="industries">
            {industries.map((d) => (
              <li key={d.name}>
                <div className="ind-art"><IndustryArt name={d.icon} /></div>
                <h3>{d.name}</h3>
                <p>{d.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="process-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="process-title" className="h2"><span className="slash" aria-hidden="true" />Spec to silicon</h2>
            <p className="lede">A rigorous development methodology, from architecture through to SoC integration.</p>
          </div>
          <Steps />
          <p className="link-row">
            <Link className="link" href="/engineering/">Our engineering approach</Link>
            <Link className="link" href="/services/">Engineering services</Link>
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="team-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="team-title" className="h2"><span className="slash" aria-hidden="true" />Our team</h2>
            <p className="lede">Siliqon brings together business strategy, hardware engineering expertise and international partnerships.</p>
          </div>
          <Team />
        </div>
      </section>

      <Cta />
    </>
  );
}

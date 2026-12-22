import type { Metadata } from "next";
import Link from "next/link";
import { Cta } from "@/components/Blocks";
import { Icon, type IconName } from "@/components/Icons";
import { RotArt } from "@/components/Illustrations";
import { RotChain } from "@/components/RotChain";
import { productBySlug } from "@/data/site";

const p = productBySlug("root-of-trust")!;

export const metadata: Metadata = {
  title: "Hardware Root of Trust",
  description: "An isolated hardware security core for secure boot, device identity, key protection and post-quantum readiness.",
};

const capabilities: { icon: IconName; title: string; text: string }[] = [
  { icon: "boot", title: "Secure and measured boot", text: "Every firmware stage is verified before execution, and its measurement recorded for attestation." },
  { icon: "fingerprint", title: "Device identity and attestation", text: "A unique device identity lets remote parties confirm exactly what hardware and software they are talking to." },
  { icon: "key", title: "Key management", text: "Generation, derivation and protected storage of secrets, which never leave the security boundary in clear form." },
  { icon: "lock", title: "Cryptographic services", text: "Symmetric, hash, asymmetric and post-quantum operations, available to the host through a controlled interface." },
  { icon: "dice", title: "True random numbers", text: "A hardware entropy source supplies the unpredictability that keys and protocols depend on." },
  { icon: "cycle", title: "Lifecycle and debug control", text: "Secure provisioning, authorised debug access and decommissioning across the life of each device." },
];

const contrast = [
  ["Keys sit in memory that software can reach", "Keys stay inside dedicated, isolated silicon"],
  ["A compromised bootloader can subvert everything above it", "An immutable anchor verifies the bootloader first"],
  ["Large, frequently patched attack surface", "Small, fixed attack surface designed for review"],
  ["Identities can be copied between devices", "Each device carries an identity bound to its hardware"],
];

const blocks: { name: string; group: "crypto" | "core" | "io" }[] = [
  { name: "Symmetric engine", group: "crypto" },
  { name: "Hash engine", group: "crypto" },
  { name: "Public-key engine", group: "crypto" },
  { name: "Post-quantum engine", group: "crypto" },
  { name: "Key manager", group: "core" },
  { name: "Protected storage", group: "core" },
  { name: "Entropy source", group: "core" },
  { name: "Lifecycle and policy", group: "core" },
];

const faq = [
  {
    q: "What is a hardware root of trust?",
    a: "It is a small, isolated security component inside a chip. It holds the device's most sensitive keys and performs the first verification at power-on, so every later stage of the system can trust what came before it.",
  },
  {
    q: "How does it differ from software-based security?",
    a: "Software can be modified, rolled back or compromised. A hardware root of trust is fixed in silicon and separated from the main processor, so its protection does not depend on code an attacker might alter.",
  },
  {
    q: "Is it ready for post-quantum cryptography?",
    a: "Yes. The architecture supports classical algorithms alongside the NIST post-quantum standards, including hybrid operation for the transition period.",
  },
  {
    q: "How does it relate to secure boot?",
    a: "Secure boot is one of its primary jobs. The root of trust verifies the first code to execute and anchors the chain through bootloader, firmware and operating system.",
  },
  {
    q: "How is it delivered, and where can I find specifications?",
    a: "It is licensed as an IP core for ASIC and FPGA designs. Datasheets, architecture details and evaluation options are shared with partners under NDA.",
  },
];

export default function RootOfTrustPage() {
  return (
    <>
      <section className="rot-hero">
        <div className="wrap rot-hero-grid">
          <div className="rot-hero-copy">
            <nav className="crumbs" aria-label="Breadcrumb">
              <span><Link href="/products/">Products</Link><span aria-hidden="true"> /</span></span>
              <span><Link href="/products/root-of-trust/">{p.name}</Link></span>
            </nav>
            <p className="flag"><Icon name="shield" /> Flagship IP</p>
            <h1 className="display">{p.headline}</h1>
            <p className="lede">{p.summary}</p>
            <div className="hero-actions">
              <Link href="/contact/" className="btn btn-primary">Request information</Link>
              <a href="#chain" className="btn btn-ghost">See how it works</a>
            </div>
          </div>
          <div className="rot-hero-art"><RotArt /></div>
        </div>
      </section>

      <section className="section" id="chain" aria-labelledby="chain-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="chain-title" className="h2"><span className="slash" aria-hidden="true" />The chain of trust</h2>
            <p className="lede">{p.why}</p>
          </div>
          <RotChain />
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="why-hw">
        <div className="wrap">
          <div className="section-head">
            <h2 id="why-hw" className="h2"><span className="slash" aria-hidden="true" />Why hardware</h2>
            <p className="lede">Security is only as strong as the layer it rests on.</p>
          </div>
          <div className="versus" role="table" aria-label="Software-only security compared with a hardware root of trust">
            <div className="versus-row versus-head" role="row">
              <span role="columnheader">Software-only security</span>
              <span role="columnheader">Hardware root of trust</span>
            </div>
            {contrast.map(([a, b]) => (
              <div className="versus-row" role="row" key={a}>
                <span role="cell">{a}</span>
                <span role="cell">{b}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="caps-title">
        <div className="wrap">
          <h2 id="caps-title" className="h2"><span className="slash" aria-hidden="true" />Capabilities</h2>
          <div className="caps">
            {capabilities.map((c) => (
              <article className="cap" key={c.title}>
                <span className="cap-icon"><Icon name={c.icon} /></span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="arch-title">
        <div className="wrap split">
          <div className="section-head">
            <h2 id="arch-title" className="h2"><span className="slash" aria-hidden="true" />Inside the boundary</h2>
            <p className="lede">
              A dedicated security domain with its own engines, storage and policy. The host system requests services; it never
              touches the secrets.
            </p>
          </div>
          <div className="arch" aria-label="Root of trust building blocks">
            <div className="arch-host">Host SoC interconnect</div>
            <div className="arch-gate">Controlled host interface</div>
            <div className="arch-boundary">
              <span className="arch-tag">Security boundary</span>
              <div className="arch-ctrl">Security controller</div>
              <div className="arch-grid">
                {blocks.map((b) => (
                  <div key={b.name} className={`arch-block arch-${b.group}`}>{b.name}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="research-title">
        <div className="wrap research">
          <span className="research-mark" aria-hidden="true"><Icon name="learn" /></span>
          <div>
            <h2 id="research-title" className="h3">Grounded in research</h2>
            <p>
              This product is led by our CTO, Jugal Gandhi, whose doctoral research focused on hardware roots of trust. That
              foundation shapes every architectural decision we make.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="where-title">
        <div className="wrap split">
          <h2 id="where-title" className="h3">Target applications</h2>
          <ul className="tags">{p.applications.map((a) => <li key={a}>{a}</li>)}</ul>
        </div>
      </section>

      <section className="section" aria-labelledby="faq-title">
        <div className="wrap split">
          <h2 id="faq-title" className="h2"><span className="slash" aria-hidden="true" />Questions</h2>
          <div className="faq">
            {faq.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Cta title="Anchor your SoC in silicon" text="Talk to our team about integrating the Siliqon hardware root of trust into your next design." />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Cta } from "@/components/Blocks";
import { Icon, type IconName } from "@/components/Icons";
import { ServiceArt } from "@/components/ServiceArt";

export const metadata: Metadata = {
  title: "Services",
  description: "Hardware security consulting, custom IP development, RTL design and verification, SoC integration, post-quantum migration and training.",
};

const services: { id: "consulting" | "custom" | "design" | "integration" | "pqc" | "training"; icon: IconName; title: string; text: string; items: string[] }[] = [
  {
    id: "consulting", icon: "compass",
    title: "Security architecture consulting",
    text: "Define what your system must protect, against whom, and how the hardware should do it, before a single line of RTL exists.",
    items: ["Threat modelling and security requirements", "Root-of-trust and secure boot architecture", "Balancing protection against power, area and cost"],
  },
  {
    id: "custom", icon: "cube",
    title: "Custom IP development",
    text: "Bespoke hardware where off-the-shelf cores fall short, including proprietary or non-public algorithms implemented entirely in digital logic.",
    items: ["Custom cryptographic cores", "Domain-specific accelerators", "Number-format and datapath exploration"],
  },
  {
    id: "design", icon: "code",
    title: "RTL design and verification",
    text: "Extra design capacity for FPGA and ASIC programmes, delivered to your coding standards.",
    items: ["Interfaces, protocols and controllers", "Constrained-random and formal verification"],
  },
  {
    id: "integration", icon: "layers",
    title: "SoC integration and prototyping",
    text: "Bring Siliqon or third-party IP into your system and prove it on hardware early.",
    items: ["Subsystem integration and bring-up", "FPGA prototyping with real workloads"],
  },
  {
    id: "pqc", icon: "atom",
    title: "Post-quantum migration",
    text: "A practical roadmap from today's public-key cryptography to quantum-resistant designs.",
    items: ["Cryptographic inventory and risk review", "Hybrid and crypto-agile architectures"],
  },
  {
    id: "training", icon: "learn",
    title: "Training",
    text: "Workshops that give engineering teams a working command of hardware security.",
    items: ["Applied cryptography for hardware engineers", "Secure design and side-channel awareness"],
  },
];

const models = [
  { name: "Advisory", best: "Architecture reviews, second opinions and early-stage decisions.", shape: "Short, focused engagements with senior engineers." },
  { name: "Project delivery", best: "A defined block, core or subsystem with clear milestones.", shape: "Fixed scope, agreed deliverables and acceptance criteria." },
  { name: "Extended team", best: "Programmes that need sustained capacity over several phases.", shape: "Siliqon engineers working alongside your own team." },
];

const flow = [
  { title: "Discover", text: "Understand your product, constraints and goals." },
  { title: "Define", text: "Agree scope, architecture and success criteria." },
  { title: "Deliver", text: "Design, verify and hand over with full documentation." },
  { title: "Support", text: "Stay engaged through integration and tape-out." },
];

export default function ServicesPage() {
  return (
    <>
      <section className="svc-hero">
        <div className="wrap">
          <h1 className="display">Expertise you can build on</h1>
          <p className="lede">
            Beyond licensable IP, Siliqon offers hardware security and chip design services, from first architecture sketch to
            verified, integration-ready RTL.
          </p>
          <nav className="svc-index" aria-label="Services on this page">
            {services.map((s) => (
              <a key={s.id} href={`#${s.id}`}><Icon name={s.icon} />{s.title}</a>
            ))}
          </nav>
        </div>
      </section>

      <section className="section" aria-label="Services">
        <div className="wrap svc-grid">
          {services.map((s) => (
            <article id={s.id} key={s.id} className="svc-card">
              <div className="svc-art"><ServiceArt name={s.id} /></div>
              <h2 className="h3">{s.title}</h2>
              <p>{s.text}</p>
              <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="models-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="models-title" className="h2"><span className="slash" aria-hidden="true" />Ways to work together</h2>
            <p className="lede">Choose the engagement that fits the stage and size of your programme.</p>
          </div>
          <div className="models">
            {models.map((m, i) => (
              <article key={m.name} className="model" style={{ ["--i" as string]: i }}>
                <div className="model-bars" aria-hidden="true">{[0, 1, 2].map((k) => <i key={k} className={k <= i ? "on" : ""} />)}</div>
                <h3>{m.name}</h3>
                <dl>
                  <dt>Best for</dt><dd>{m.best}</dd>
                  <dt>Format</dt><dd>{m.shape}</dd>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="flow-title">
        <div className="wrap">
          <h2 id="flow-title" className="h2"><span className="slash" aria-hidden="true" />How an engagement runs</h2>
          <ol className="flow">
            {flow.map((f) => (
              <li key={f.title}>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ol>
          <p style={{ marginTop: 36 }}><Link className="link" href="/engineering/">Our engineering methodology</Link></p>
        </div>
      </section>

      <section className="section section-tint" aria-label="Confidentiality">
        <div className="wrap nda-band">
          <span className="nda-lock" aria-hidden="true"><Icon name="lock" /></span>
          <div>
            <h2 className="h3">Confidential from the first conversation</h2>
            <p>Every engagement is covered by mutual non-disclosure. Your architecture, algorithms and roadmap stay yours.</p>
          </div>
        </div>
      </section>

      <Cta title="Discuss your project" text="Share your challenge with our engineers and we will propose the right engagement." />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Cta, PageHead } from "@/components/Blocks";

export const metadata: Metadata = {
  title: "Technology",
  description: "The technology directions behind Siliqon's semiconductor IP.",
};

const directions = [
  {
    title: "Hardware roots of trust",
    text: "Every secure system needs an anchor that software cannot alter. Our flagship work builds that anchor directly into silicon, drawing on doctoral research in the field.",
    href: "/products/root-of-trust/",
    cta: "Hardware Root of Trust",
  },
  {
    title: "Efficient AI hardware",
    text: "AI workloads are increasingly constrained by energy and data movement. Siliqon designs accelerator architectures that maximise useful work per joule.",
    href: "/products/llm-accelerator/",
    cta: "LLM Accelerator IP",
  },
  {
    title: "Open processor architectures",
    text: "RISC-V gives semiconductor companies control of their processor roadmap. Siliqon builds on this open standard so customers can differentiate where it matters most.",
    href: "/products/risc-v/",
    cta: "RISC-V Processor IP",
  },
  {
    title: "New number systems",
    text: "Number representation determines accuracy, area and power. Posit arithmetic is a leading alternative to conventional floating point.",
    href: "/products/posit/",
    cta: "Posit Computing Engines",
  },
  {
    title: "Quantum-safe hardware",
    text: "The transition to post-quantum cryptography is underway. Dedicated hardware makes it fast and practical across devices of every class.",
    href: "/products/post-quantum/",
    cta: "Post-Quantum Cryptography IP",
  },
];

export default function TechnologyPage() {
  return (
    <>
      <PageHead
        title="Rethinking the compute stack"
        lede="Siliqon's R&D focuses on five areas that will shape the next generation of computing: hardware trust, data movement, number representation, processor architecture and quantum-safe security."
      />
      <section className="section">
        <div className="wrap">
          <div className="cols-2" style={{ marginTop: 0 }}>
            {directions.map((d) => (
              <article key={d.title}>
                <h2 className="h3">{d.title}</h2>
                <p>{d.text}</p>
                <Link className="link" href={d.href}>{d.cta}</Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-tint">
        <div className="wrap split">
          <h2 className="h2"><span className="slash" aria-hidden="true" />An integrated IP platform</h2>
          <div className="prose">
            <p>
              Each Siliqon IP family is available on its own and is designed to work as part of a single platform. The root of
              trust anchors the device, a RISC-V processor can host the AI accelerator, posit engines can serve either, and
              post-quantum cryptography protects every link.
            </p>
            <p>Customers gain a single partner for a complete compute subsystem, with simplified integration and verification.</p>
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}

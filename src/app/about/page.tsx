import type { Metadata } from "next";
import { Cta, Founders, PageHead } from "@/components/Blocks";

export const metadata: Metadata = {
  title: "Company",
  description: "Siliqon Semiconductors is a semiconductor IP company co-founded by Diksha Shekhawat (CEO) and Jugal Gandhi (CTO).",
};

export default function AboutPage() {
  return (
    <>
      <PageHead
        title="Silicon IP for next-generation SoCs"
        lede="Siliqon Semiconductors is a semiconductor IP company developing the core technologies behind tomorrow's computing systems."
      />
      <section className="section">
        <div className="wrap split">
          <h2 className="h2"><span className="slash" aria-hidden="true" />Our mission</h2>
          <div className="prose">
            <p>
              Siliqon develops silicon IP for AI acceleration, RISC-V processing, posit arithmetic and post-quantum security,
              enabling <strong>semiconductor companies of every size</strong> to build efficient, secure and differentiated SoCs.
            </p>
            <p>
              Our focus is on the technologies that will define the next decade of computing, delivered with the engineering
              rigour that production silicon demands.
            </p>
          </div>
        </div>
      </section>
      <section className="section section-tint">
        <div className="wrap">
          <h2 className="h2"><span className="slash" aria-hidden="true" />Leadership</h2>
          <Founders />
        </div>
      </section>
      <Cta title="Partner with us" text="Siliqon welcomes conversations with customers, partners and engineers who share our vision for next-generation silicon." />
    </>
  );
}

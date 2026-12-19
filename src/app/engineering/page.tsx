import type { Metadata } from "next";
import { Cta, PageHead, Steps } from "@/components/Blocks";

export const metadata: Metadata = {
  title: "Engineering",
  description: "The Siliqon IP development flow, from architecture and RTL design to verification and SoC integration.",
};

const principles = [
  { title: "First-time-right design", text: "Rigorous verification ensures functional correctness before performance optimisation begins." },
  { title: "Data-driven PPA", text: "Power, performance and area decisions are backed by modelling and measurement at every stage." },
  { title: "Integration-ready deliverables", text: "Clean interfaces and documentation are planned from the outset to simplify SoC integration." },
  { title: "Dedicated support", text: "Customers receive the documentation and engineering support needed to integrate and sign off with confidence." },
];

export default function EngineeringPage() {
  return (
    <>
      <PageHead
        title="From spec to silicon"
        lede="A rigorous IP development flow, from architecture and RTL design through verification to SoC integration."
      />
      <section className="section">
        <div className="wrap">
          <h2 className="h2"><span className="slash" aria-hidden="true" />Development flow</h2>
          <Steps />
        </div>
      </section>
      <section className="section section-tint">
        <div className="wrap">
          <h2 className="h2"><span className="slash" aria-hidden="true" />Engineering principles</h2>
          <div className="cols-2">
            {principles.map((p) => (
              <article key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}

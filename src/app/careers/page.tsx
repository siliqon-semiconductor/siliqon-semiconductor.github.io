import type { Metadata } from "next";
import Link from "next/link";
import { ServiceArt } from "@/components/ServiceArt";
import { Icon, type IconName } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Careers",
  description: "Careers at Siliqon Semiconductors: hardware security, digital design, verification and computer architecture.",
};

const reasons: { icon: IconName; title: string; text: string }[] = [
  { icon: "spark", title: "Hard problems", text: "Post-quantum hardware, roots of trust and new number systems are open frontiers, not solved textbook exercises." },
  { icon: "path", title: "Real ownership", text: "In a young company, the design you create is the one that ships. Your decisions shape the product." },
  { icon: "learn", title: "Continuous learning", text: "Collaborate with people who enjoy explaining how things work, and who expect the same curiosity in return." },
  { icon: "globe", title: "Global reach", text: "Engineered in India for semiconductor companies around the world." },
];

const disciplines: { icon: IconName; art: "d-design" | "d-verify" | "d-security" | "d-arch" | "d-fpga" | "d-firmware"; name: string; text: string }[] = [
  { icon: "code", art: "d-design", name: "Digital design", text: "Micro-architecture and synthesizable RTL for security and compute IP." },
  { icon: "radar", art: "d-verify", name: "Design verification", text: "Testbenches, coverage closure and formal methods." },
  { icon: "lock", art: "d-security", name: "Hardware security", text: "Cryptographic engines, roots of trust and side-channel resilience." },
  { icon: "chip", art: "d-arch", name: "Computer architecture", text: "Accelerators, RISC-V cores and number formats." },
  { icon: "layers", art: "d-fpga", name: "FPGA prototyping", text: "Bring-up, validation and demonstration platforms." },
  { icon: "boot", art: "d-firmware", name: "Firmware", text: "Boot code and drivers that sit closest to the silicon." },
];

const internships = [
  {
    title: "Undergraduate intern",
    text: "Contribute to real IP development alongside senior engineers, with mentoring throughout the programme.",
    who: "Students pursuing a bachelor's degree in electronics, computer science or a related engineering discipline.",
    areas: "Digital design, verification and FPGA prototyping.",
  },
  {
    title: "Postgraduate intern",
    text: "Take ownership of a focused research or design problem that feeds directly into the Siliqon product roadmap.",
    who: "Students enrolled in a master's or doctoral programme in a related discipline.",
    areas: "Hardware security, cryptographic engines, computer architecture and number formats.",
  },
];

export default function CareersPage() {
  return (
    <>
      <section className="careers-hero">
        <div className="wrap">
          <h1 className="careers-title">
            <span>Build the silicon</span>
            <span>that secures</span>
            <span>what comes next</span>
          </h1>
          <p className="lede">
            We are assembling a small, exceptional team of engineers who care about getting hardware exactly right.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="why-title">
        <div className="wrap">
          <h2 id="why-title" className="h2"><span className="slash" aria-hidden="true" />Why Siliqon</h2>
          <div className="reasons">
            {reasons.map((r, i) => (
              <article key={r.title} className={`reason r${i}`}>
                <span className="reason-icon"><Icon name={r.icon} /></span>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="disc-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="disc-title" className="h2"><span className="slash" aria-hidden="true" />Disciplines</h2>
            <p className="lede">The areas of expertise at the heart of our work.</p>
          </div>
          <ul className="disciplines">
            {disciplines.map((d) => (
              <li key={d.name}>
                <div className="disc-art"><ServiceArt name={d.art} /></div>
                <div>
                  <h3>{d.name}</h3>
                  <p>{d.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="open-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="open-title" className="h2"><span className="slash" aria-hidden="true" />Open positions</h2>
            <p className="lede">
              Siliqon is welcoming interns who want hands-on experience in hardware security and chip design. Both programmes are
              fully remote.
            </p>
          </div>
          <div className="jobs">
            {internships.map((j) => (
              <article className="job" key={j.title}>
                <div className="job-tags">
                  <span>Internship</span>
                  <span className="job-remote"><i aria-hidden="true" />Remote</span>
                </div>
                <h3>{j.title}</h3>
                <p>{j.text}</p>
                <dl>
                  <dt>Eligibility</dt><dd>{j.who}</dd>
                  <dt>Focus areas</dt><dd>{j.areas}</dd>
                </dl>
              </article>
            ))}
          </div>
          <div className="openings">
            <div className="openings-signal" aria-hidden="true"><i /><i /><i /></div>
            <div>
              <h3 className="h3">How to apply</h3>
              <p>Application details will be published on this page shortly. Full-time roles will follow as the team grows.</p>
            </div>
            <Link className="btn btn-ghost" href="/about/">Meet the team</Link>
          </div>
        </div>
      </section>
    </>
  );
}

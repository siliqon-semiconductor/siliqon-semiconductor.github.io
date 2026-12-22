import Link from "next/link";
import { Icon } from "./Icons";

const timeline = [
  { when: "Today", title: "Captured", text: "Encrypted traffic and stored data are intercepted and archived." },
  { when: "Years ahead", title: "Quantum capability", text: "A cryptographically relevant quantum computer becomes available." },
  { when: "Then", title: "Exposed", text: "Archived data protected by classical public-key methods is decrypted." },
];

const standards = [
  { std: "FIPS 203", alg: "ML-KEM", role: "Key encapsulation", use: "Establishing shared session keys" },
  { std: "FIPS 204", alg: "ML-DSA", role: "Digital signatures", use: "Authentication and code signing" },
  { std: "FIPS 205", alg: "SLH-DSA", role: "Hash-based signatures", use: "Long-lived roots of trust and firmware" },
  { std: "Hybrid", alg: "PQC + classical", role: "Combined schemes", use: "Defence in depth during migration" },
];

export function PqcExtras() {
  return (
    <>
      <section className="section" aria-labelledby="hndl-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="hndl-title" className="h2"><span className="slash" aria-hidden="true" />Harvest now, decrypt later</h2>
            <p className="lede">
              Waiting for quantum computers to arrive is already too late. Information with a long shelf life is at risk the moment
              it is recorded.
            </p>
          </div>
          <ol className="hndl">
            {timeline.map((t, i) => (
              <li key={t.title} style={{ ["--i" as string]: i }}>
                <span className="hndl-when">{t.when}</span>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </li>
            ))}
          </ol>
          <p className="hndl-answer">
            <Icon name="shield" /> Post-quantum algorithms in hardware close that window for data protected from now on.
          </p>
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="std-title">
        <div className="wrap split">
          <div className="section-head">
            <h2 id="std-title" className="h2"><span className="slash" aria-hidden="true" />Standards we target</h2>
            <p className="lede">NIST published its first post-quantum standards in August 2024. Siliqon IP is designed around them.</p>
          </div>
          <div className="std" role="table" aria-label="Post-quantum standards targeted by Siliqon IP">
            <div className="std-row std-head" role="row">
              <span role="columnheader">Standard</span><span role="columnheader">Algorithm</span>
              <span role="columnheader">Function</span><span role="columnheader">Typical use</span>
            </div>
            {standards.map((s) => (
              <div className="std-row" role="row" key={s.std}>
                <span role="cell" className="std-id">{s.std}</span><span role="cell"><strong>{s.alg}</strong></span>
                <span role="cell">{s.role}</span><span role="cell">{s.use}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="qsb-title">
        <div className="wrap">
          <div className="pair panel">
            <div className="panel-in">
              <span className="pair-icon" aria-hidden="true"><Icon name="boot" /></span>
              <div>
                <h2 id="qsb-title" className="h3">Quantum-secure boot</h2>
                <p>
                  Combined with the Siliqon Hardware Root of Trust, post-quantum signatures verify every firmware stage from power-on,
                  so devices fielded today remain trustworthy for their entire service life.
                </p>
              </div>
              <Link className="btn btn-ghost" href="/products/root-of-trust/">Explore the root of trust</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

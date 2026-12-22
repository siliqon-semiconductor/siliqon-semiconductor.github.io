import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { Icon, type IconName } from "@/components/Icons";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Siliqon Semiconductors regarding IP licensing, engineering services, partnerships or careers.",
};

const topics: { icon: IconName; title: string; text: string; href: string; cta: string }[] = [
  { icon: "key", title: "IP licensing", text: "Root of trust, post-quantum, AI acceleration, RISC-V and posit cores.", href: "/products/", cta: "View products" },
  { icon: "compass", title: "Engineering services", text: "Consulting, custom IP, design, verification and integration.", href: "/services/", cta: "View services" },
  { icon: "handshake", title: "Partnerships", text: "Technology, ecosystem and research collaborations.", href: "/about/", cta: "About Siliqon" },
  { icon: "briefcase", title: "Careers", text: "Engineering roles in hardware security and silicon design.", href: "/careers/", cta: "View careers" },
];

export default function ContactPage() {
  return (
    <>
      <section className="contact-hero">
        <div className="wrap contact-grid">
          <div className="contact-copy">
            <h1 className="display">Contact us</h1>
            <p className="lede">
              For IP licensing, engineering services, partnerships or a technical briefing under NDA, we would be glad to hear from
              you.
            </p>
          </div>
          <div className="contact-art" aria-hidden="true">
            <svg viewBox="0 0 400 400">
              {[0, 1, 2, 3].map((k) => (
                <polygon key={k} className="ca-ring" style={{ ["--k" as string]: k }}
                  points="200,40 338.6,120 338.6,280 200,360 61.4,280 61.4,120" />
              ))}
              <polygon className="ca-core" points="200,150 243.3,175 243.3,225 200,250 156.7,225 156.7,175" />
              <line className="ca-slash" x1="178" y1="214" x2="222" y2="188" />
            </svg>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="channels-title">
        <div className="wrap">
          {site.email ? (
            <div className="split">
              <div className="contact-aside">
                <h2 id="channels-title" className="h3">Your enquiry</h2>
                <p className="body">Please share a brief overview of your product, the IP of interest and your timeline.</p>
                <dl><div><dt>Email</dt><dd><a className="link" href={`mailto:${site.email}`}>{site.email}</a></dd></div></dl>
              </div>
              <ContactForm email={site.email} />
            </div>
          ) : (
            <div className="soon">
              <span className="soon-status"><i aria-hidden="true" />Launching soon</span>
              <h2 id="channels-title" className="h2">Direct channels are on their way</h2>
              <p className="lede">
                Our enquiry email and form will be published on this page shortly. Thank you for your patience in the meantime.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="topics-title">
        <div className="wrap">
          <h2 id="topics-title" className="h2"><span className="slash" aria-hidden="true" />How we can help</h2>
          <div className="topics">
            {topics.map((t) => (
              <Link key={t.title} href={t.href} className="topic">
                <span className="topic-icon"><Icon name={t.icon} /></span>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
                <span className="topic-cta">{t.cta}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="where-title">
        <div className="wrap">
          <h2 id="where-title" className="h2"><span className="slash" aria-hidden="true" />Where we work</h2>
          <div className="regions">
            <article className="region">
              <span className="region-pin" aria-hidden="true" />
              <h3>India</h3>
              <p className="role">Headquarters and engineering</p>
              <p>Architecture, design and verification of every Siliqon product.</p>
            </article>
            <article className="region">
              <span className="region-pin" aria-hidden="true" />
              <h3>International</h3>
              <p className="role">Overseas partnerships</p>
              <p>Coordinated by Rushi Bhuva, Head of International Business, from North America.</p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}

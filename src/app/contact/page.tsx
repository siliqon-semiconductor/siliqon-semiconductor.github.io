import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/Blocks";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Siliqon Semiconductors regarding IP licensing, partnerships or custom ASIC development.",
};

export default function ContactPage() {
  return (
    <>
      <PageHead
        title="Contact us"
        lede="For IP licensing, partnerships, custom silicon or a technical briefing under NDA, please get in touch."
      />
      <section className="section">
        <div className="wrap split">
          <div className="contact-aside">
            <h2 className="h3">Your enquiry</h2>
            <p className="body">
              Please share a brief overview of your product, the IP of interest and your timeline. Our team will respond
              with next steps.
            </p>
            {site.email || site.linkedin ? (
              <dl>
                {site.email ? (<div><dt>Email</dt><dd><a className="link" href={`mailto:${site.email}`}>{site.email}</a></dd></div>) : null}
                {site.linkedin ? (<div><dt>LinkedIn</dt><dd><a className="link" href={site.linkedin} target="_blank" rel="noopener noreferrer">Siliqon Semiconductors</a></dd></div>) : null}
              </dl>
            ) : null}
          </div>
          {site.email ? (
            <ContactForm email={site.email} />
          ) : (
            <div className="panel">
              <div className="panel-in" style={{ padding: "clamp(24px, 4vw, 48px)", display: "grid", gap: 16 }}>
                <h2 className="h3">Contact details coming soon</h2>
                <p className="body">
                  Direct contact channels will be available shortly. In the meantime, explore our <Link className="link" href="/products/">IP portfolio</Link>.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

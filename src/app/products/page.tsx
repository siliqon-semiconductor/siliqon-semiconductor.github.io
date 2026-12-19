import type { Metadata } from "next";
import Link from "next/link";
import { Cta, PageHead } from "@/components/Blocks";
import { ProductVisual } from "@/components/Specimens";
import { products } from "@/data/site";

export const metadata: Metadata = {
  title: "Products",
  description: "Siliqon's semiconductor IP: LLM accelerators, RISC-V processors, posit computing engines and post-quantum cryptography.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHead
        title="Silicon IP portfolio"
        lede="Four IP families for next-generation SoCs. License individual cores, or combine them into a complete compute subsystem."
      />
      <section className="section">
        <div className="wrap">
          <ul className="product-rows">
            {products.map((p) => (
              <li className="product-row" key={p.slug}>
                <div className="specimen spec-live-hover">
                  <ProductVisual slug={p.slug} live />
                </div>
                <div>
                  <h2><Link href={`/products/${p.slug}/`}>{p.name}</Link></h2>
                  <p>{p.summary}</p>
                </div>
                <ul aria-label={`${p.name} applications`}>
                  {p.applications.map((a) => <li key={a}>{a}</li>)}
                </ul>
              </li>
            ))}
          </ul>
          <div className="custom-band">
            <p><strong>Custom silicon.</strong> Siliqon also offers custom IP development and SoC integration services.</p>
            <Link className="link" href="/contact/">Discuss custom IP</Link>
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}

import type { MetadataRoute } from "next";
import { products, site } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/products/", ...products.map((p) => `/products/${p.slug}/`), "/services/", "/technology/", "/engineering/", "/about/", "/careers/", "/contact/"];
  return paths.map((path) => ({ url: site.url + path, changeFrequency: "monthly", priority: path === "/" ? 1 : 0.7 }));
}

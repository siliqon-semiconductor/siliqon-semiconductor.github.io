import type { Metadata, Viewport } from "next";
import "@fontsource/play/400.css";
import "@fontsource/play/700.css";
import "@fontsource/share-tech-mono/400.css";
import "./globals.css";
import "./color-fallback.css";
import { Nav } from "@/components/Nav";
import { Backdrop } from "@/components/Backdrop";
import { ScrollFx } from "@/components/ScrollFx";
import { TextFit } from "@/components/TextFit";
import { CursorFx } from "@/components/CursorFx";
import { Footer } from "@/components/Footer";
import { themeScript } from "@/components/ThemeToggle";
import { site } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Siliqon Semiconductors — IP for AI, RISC-V, Posit and Post-Quantum Computing",
    template: "%s — Siliqon Semiconductors",
  },
  description: site.description,
  applicationName: site.name,
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: "Siliqon Semiconductors",
    description: site.description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Siliqon Semiconductors" }],
  },
  twitter: { card: "summary_large_image", title: "Siliqon Semiconductors", description: site.description, images: ["/og.png"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F9FD" },
    { media: "(prefers-color-scheme: dark)", color: "#060C19" },
  ],
  width: "device-width",
  initialScale: 1,
};

const orgLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/icon-512.png`,
  description: site.description,
  founder: [
    { "@type": "Person", name: "Diksha Shekhawat", jobTitle: "Co-founder & CEO" },
    { "@type": "Person", name: "Jugal Gandhi", jobTitle: "Co-founder & CTO" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
      </head>
      <body>
        <Backdrop />
        <a className="skip" href="#main">Skip to content</a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <ScrollFx />
        <TextFit />
        <CursorFx />
      </body>
    </html>
  );
}

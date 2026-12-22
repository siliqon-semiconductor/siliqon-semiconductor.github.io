/* ==========================================================================
   Site content. Edit this file to change copy, products and contact details.
   Public copy is kept deliberately broad; technical detail is shared under NDA.
   ========================================================================== */

export const site = {
  name: "Siliqon Semiconductors",
  shortName: "Siliqon",
  url: "https://siliqon-semiconductor.github.io",
  description:
    "Siliqon Semiconductors develops licensable IP cores for AI acceleration, RISC-V processing, posit computing and post-quantum security.",
  /** Leave empty to hide. When set, the contact form opens a pre-filled email to this address. */
  email: "",
  /** Leave empty to hide. Full URL, e.g. https://www.linkedin.com/company/... */
  linkedin: "",
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products/" },
  { label: "Services", href: "/services/" },
  { label: "Technology", href: "/technology/" },
  { label: "Company", href: "/about/" },
  { label: "Careers", href: "/careers/" },
];

export type ProductSlug = "root-of-trust" | "llm-accelerator" | "risc-v" | "posit" | "post-quantum";

export type Product = {
  slug: ProductSlug;
  name: string;
  short: string;
  headline: string;
  summary: string;
  why: string;
  capabilities: { title: string; text: string }[];
  applications: string[];
};

export const products: Product[] = [
  {
    slug: "root-of-trust",
    name: "Hardware Root of Trust",
    short: "Root of trust",
    headline: "Trust that starts in silicon.",
    summary: "An isolated hardware security core that anchors secure boot, device identity and key protection for every SoC.",
    why: "Software can be patched, replaced or compromised. A hardware root of trust is the immutable anchor from which every later layer of a system inherits its security.",
    capabilities: [
      { title: "Secure and measured boot", text: "Each firmware stage is verified before it runs, from the first instruction onward." },
      { title: "Device identity", text: "A unique, unclonable identity for attestation and authenticated communication." },
      { title: "Key protection", text: "Secrets are generated, stored and used inside an isolated security domain." },
      { title: "Post-quantum ready", text: "Classical and post-quantum algorithms, including hybrid operation." },
    ],
    applications: ["IoT and edge devices", "Space and defence systems", "Data centre hardware", "Industrial controllers"],
  },
  {
    slug: "llm-accelerator",
    name: "LLM Accelerator IP",
    short: "LLM accelerator",
    headline: "Generative AI, built into your silicon.",
    summary: "Accelerator IP that runs large language models efficiently on-chip, from edge devices to inference hardware.",
    why: "Large-model inference is bound by memory bandwidth and data movement rather than raw compute. Purpose-built accelerator architectures close that gap.",
    capabilities: [
      { title: "Built for transformers", text: "Architected around the workloads modern language models actually run." },
      { title: "PPA-optimised", text: "Engineered for leading power, performance and area efficiency." },
      { title: "Scalable", text: "One architecture that sizes from compact edge designs to larger inference systems." },
      { title: "SoC-ready", text: "Standard interfaces for straightforward integration alongside processors and memory subsystems." },
    ],
    applications: ["On-device AI", "Edge AI SoCs", "Inference hardware", "Automotive and industrial AI"],
  },
  {
    slug: "risc-v",
    name: "RISC-V Processor IP",
    short: "RISC-V cores",
    headline: "Open-standard processors, configured for your SoC.",
    summary: "Configurable RISC-V processor IP that gives SoC designers full control of their architecture and roadmap.",
    why: "Proprietary instruction set architectures restrict customisation and long-term flexibility. RISC-V, an open standard, places those decisions with the SoC designer.",
    capabilities: [
      { title: "Open ecosystem", text: "Built on the RISC-V standard and its growing software and tools ecosystem." },
      { title: "Configurable", text: "Tuned to the PPA targets of each product." },
      { title: "Extensible", text: "Support for custom instruction extensions targeting specific workloads." },
      { title: "Platform-ready", text: "Serves as the host processor for Siliqon accelerators and compute engines." },
    ],
    applications: ["Embedded and IoT", "Accelerator control", "Storage and networking", "Security subsystems"],
  },
  {
    slug: "posit",
    name: "Posit Computing Engines",
    short: "Posit engines",
    headline: "More accuracy from every bit.",
    summary: "Arithmetic engines for posit numbers, a next-generation alternative to conventional floating point.",
    why: "IEEE 754 floating point distributes precision uniformly across its range. Posit arithmetic concentrates precision where values most often occur, delivering higher accuracy per bit.",
    capabilities: [
      { title: "Accuracy where it matters", text: "More useful precision from the same number of bits." },
      { title: "Leaner datapaths", text: "Fewer bits for the same result can mean less memory, bandwidth and energy." },
      { title: "Interoperable", text: "Designed to coexist with existing floating-point data and software." },
      { title: "Flexible placement", text: "Use stand-alone, beside a processor, or inside an accelerator." },
    ],
    applications: ["AI training and inference", "Scientific computing", "Signal processing", "Low-power sensing"],
  },
  {
    slug: "post-quantum",
    name: "Post-Quantum Cryptography IP",
    short: "Post-quantum crypto",
    headline: "Security built for the post-quantum era.",
    summary: "Hardware IP for quantum-resistant key establishment and digital signatures, targeting the NIST post-quantum standards.",
    why: "Encrypted data captured today can be decrypted once cryptographically relevant quantum computers emerge. Long-lifecycle devices require quantum-resistant security from day one.",
    capabilities: [
      { title: "Key establishment", text: "ML-KEM encapsulation for establishing quantum-resistant session keys." },
      { title: "Digital signatures", text: "ML-DSA for general authentication, with SLH-DSA for long-term firmware signing." },
      { title: "Hybrid operation", text: "Post-quantum and classical schemes combined during the industry transition." },
      { title: "Crypto-agility", text: "Architected to adopt future algorithms and parameter sets without redesign." },
    ],
    applications: ["Secure boot and firmware", "Hardware security modules", "Networking and telecom", "Automotive and IoT"],
  },
];

export const limits: { title: string; text: string; slug: ProductSlug }[] = [
  {
    title: "The trust gap",
    text: "Connected devices need an identity and a verified start. Software alone cannot provide an immutable anchor.",
    slug: "root-of-trust",
  },
  {
    title: "The memory wall",
    text: "AI inference is bound by data movement rather than arithmetic, leaving general-purpose processors underutilised.",
    slug: "llm-accelerator",
  },
  {
    title: "Architecture lock-in",
    text: "Proprietary instruction set architectures limit customisation and roadmap control. The open RISC-V standard removes those constraints.",
    slug: "risc-v",
  },
  {
    title: "Numerical efficiency",
    text: "Conventional floating-point formats allocate precision uniformly. Posit arithmetic delivers greater accuracy per bit.",
    slug: "posit",
  },
  {
    title: "The quantum threat",
    text: "Quantum computers will break today's public-key cryptography. Devices deployed now require quantum-resistant security.",
    slug: "post-quantum",
  },
];

export const steps = [
  { title: "Architecture", text: "Requirements capture, specification and micro-architecture definition." },
  { title: "RTL design", text: "Synthesizable design optimised for power, performance and area." },
  { title: "Verification", text: "Comprehensive functional verification against a defined coverage plan." },
  { title: "FPGA prototyping", text: "Hardware validation with real workloads ahead of tape-out." },
  { title: "Delivery & support", text: "IP delivery, documentation and SoC integration support." },
];

export const team: { name: string; initials: string; role: string; text: string; photo?: string }[] = [
  {
    name: "Diksha Shekhawat",
    initials: "DS",
    photo: "/team/diksha-shekhawat",
    role: "Co-founder & CEO",
    text: "Leads company strategy, partnerships and customer engagements.",
  },
  {
    name: "Jugal Gandhi",
    initials: "JG",
    photo: "/team/jugal-gandhi",
    role: "Co-founder & CTO",
    text: "Leads architecture and engineering across the IP portfolio.",
  },
  {
    name: "Rushi Bhuva",
    initials: "RB",
    role: "Head of International Business",
    text: "Leads overseas partnerships and customer relations from North America.",
  },
];

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);

/** Target industries. These describe the markets Siliqon IP is designed for, not existing customers. */
export const industries = [
  { name: "Space and satellites", icon: "satellite", text: "Extended mission lifetimes demand protection that endures well beyond launch." },
  { name: "Defence and aerospace", icon: "shield", text: "Mission-critical platforms rely on trusted hardware and protected links." },
  { name: "Telecom and data centres", icon: "server", text: "High-throughput infrastructure needs strong security without added latency." },
  { name: "Industrial automation", icon: "factory", text: "Connected production lines depend on authenticated machines and firmware." },
  { name: "IoT and edge", icon: "chip", text: "Constrained devices need lightweight, efficient protection at scale." },
  { name: "Robotics and physical AI", icon: "robot", text: "Autonomous systems must execute only verified code and models." },
];

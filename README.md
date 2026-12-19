# Siliqon Semiconductors — website

Static Next.js site, deployed to GitHub Pages at **https://siliqon-semiconductor.github.io** by the workflow in `.github/workflows/nextjs.yml` on every push to `main`.

## Editing content

Almost everything lives in **`src/data/site.ts`**:

| What | Where |
| --- | --- |
| Contact email (turns on the enquiry form) | `site.email` |
| LinkedIn link (footer + contact page) | `site.linkedin` |
| Products, their copy and applications | `products` |
| Home page "Four limits" | `limits` |
| Engineering process steps | `steps` |
| Founders | `founders` |

Email and LinkedIn are empty on purpose; anything left empty is simply hidden.

Public copy is deliberately broad. Specifications, architecture and evaluation details are offered "under NDA" via the contact page.

## Design system

- **Type:** Play (display and text) with Share Tech Mono for small technical marks, self-hosted via `@fontsource`. A fluid type scale (`--step--1` … `--step-5`) adapts from phones to large desktops.
- **Colour:** OKLCH tokens in `src/app/globals.css`, defined once with `light-dark()` so light and dark themes stay in sync. All text pairs meet WCAG AA (4.5:1) in both themes.
- **Geometry:** every angle is 30°, taken from the isometric hexagon in the logo: chamfered buttons, the section slash, the lattice backgrounds and the isometric die in the hero.
- **Logo:** `src/components/brand/` holds a vector trace of the official artwork. Ink uses `currentColor` and the blue uses `--logo-accent`, so the logo adapts to either theme.
- **Theme:** follows the visitor's system setting until they use the toggle; the choice is remembered.
- **Motion:** the hero die is the only ambient animation (it pauses off-screen and in background tabs). Product diagrams animate on hover. Everything respects `prefers-reduced-motion`.

## Run locally

Requires Node.js 20.9+ (22 recommended).

```bash
npm ci
npm run dev        # http://localhost:3000
npm run build      # static site written to out/
```

# Silliqon Semiconductors website

Static-export Next.js website configured for GitHub Pages at **https://siliqon-semiconductors.github.io**. The repository itself must be named exactly `siliqon-semiconductors.github.io` and belong to the GitHub account or organisation `siliqon-semiconductors`.

## Publish on GitHub Pages
1. Create the repository `siliqon-semiconductors.github.io` under the `siliqon-semiconductors` GitHub account or organisation.
2. Extract this ZIP and upload the *contents* of the `silliqon/` folder to the repository root. `package.json` must sit at the root.
3. In the repository, open **Settings → Pages**. Set **Build and deployment → Source** to **GitHub Actions**.
4. Push or merge the files into the `main` branch. The included workflow builds the static site and deploys it to GitHub Pages.
5. Open the repository's **Actions** tab and wait for the `Deploy to GitHub Pages` workflow to complete.

Subsequent pushes to `main` publish automatically. No Vercel account or custom-domain DNS configuration is needed for this GitHub Pages URL. GitHub account permissions and the initial repository creation remain manual steps.

## Run locally
Requires Node.js 20.9+.
```bash
npm install
npm run dev
```
For a production static build: `npm run build`. Next.js writes the deployable site to `out/`.

## Before public launch
Replace placeholder founder details, contact details, product specifications, publications, patents, and company copy with verified information. The contact form currently opens the visitor's email application; connect a form backend for direct website delivery. Replace the geometric logo placeholder with the approved final Silliqon vector logo if required.

## Stack
Next.js App Router with static export, React, TypeScript, GSAP, Three.js, React Three Fiber, and Tailwind CSS.
 

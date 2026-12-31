# Fireball Corp — 2027 Brand Refresh

**Mission-driven technology. Engineered for impact.**

Fireball Corp is a woman- and minority-owned small business delivering technology and engineering services for public-sector and enterprise organizations. Founded in 2020, Fireball draws on more than 30 years of technology experience and focuses on practical, secure, adaptable mission solutions.

Fireball is the technology and federal services brand within the [T.A.M.I. Core](https://tamicore.com) brand ecosystem, while retaining its own corporate identity.

- Website: [fireballcorp.com](https://www.fireballcorp.com)
- Original website design: **Jayden Johnson**
- Refresh: Fireball Corp, 2027
- Review branch: `brand-refresh-2027`

## What the refresh includes

- Expanded positioning beyond PaaS to reflect the breadth of Fireball's technology capabilities.
- New F-orbit symbol, Fireball wordmarks, browser favicons and mobile home-screen icon.
- T.A.M.I. Core-aligned colors: midnight navy, lavender, gold and Fireball ember.
- Responsive navigation, light and dark themes, and theme-aware logos.
- Refreshed Home, Services, About and Contact pages, retaining the original website architecture and imagery.
- Links connecting Fireball to the T.A.M.I. Core brand ecosystem.

## Technology capabilities

1. Software & Application Engineering
2. Cybersecurity & Zero Trust
3. Cloud & Infrastructure Engineering
4. DevSecOps & Automation
5. Enterprise Platforms & Digital Experience
6. Systems Integration & Modernization
7. Data & Digital Transformation
8. AI Readiness & Intelligent Automation
9. Technology Strategy & Delivery

## Technical stack

React, TypeScript, TanStack Start / Router, Vite, Tailwind CSS and Lucide icons. The existing Lovable project and its configuration remain the basis of this refresh.

## Repository structure

```text
public/
  brand/                  Logo and icon SVG assets
  favicon.ico             Browser favicon
  favicon.svg             Scalable favicon
  apple-touch-icon.png    Mobile home-screen icon
  favicon-192x192.png
  favicon-512x512.png
src/
  components/             Updated shared header and footer
  lib/capabilities.ts     Technology practice areas
  routes/                 Home, Services, About and Contact
  styles.css              Brand colors and theme styling
README.md
```

The refresh upload ZIP is a **patch**, not a complete project. It includes updated/new source files and assets only, and must be applied over the existing `fireballcorp-design` repository. It intentionally excludes dependency files, build output and existing unchanged components/assets.

## Local development

From a full repository checkout, using the existing Bun lockfile:

```sh
bun install --frozen-lockfile
bun run dev
bun run build
bunx tsc --noEmit
```

The separately prepared full-source archive uses its own npm lockfile; for that archive use `npm ci`, `npm run dev`, `npm run build` and `npx tsc --noEmit`.

## Review and release

1. Create `brand-refresh-2027` from `main` in `fireball-corp/fireballcorp-design`.
2. Extract the refresh ZIP and upload its `public/`, `src/` and `README.md` entries to the branch root. Do not upload the ZIP itself.
3. Review the changed files and open a pull request targeting `main`.
4. Install dependencies and validate the production build and TypeScript checks.
5. Verify navigation, both themes, responsive layout, icons, accessibility, About content and contact links.
6. Confirm business capabilities, contracting identifiers and ownership descriptions with Fireball before public release.
7. Confirm the connected GitHub repository in Lovable. Merge and publish the existing Lovable project only after review.
8. Verify both `fireballcorp.com` and `www.fireballcorp.com` after deployment. Leave business email DNS records intact.

If a release needs to be reversed, revert the refresh merge rather than deleting the original repository or Lovable project.

## Contact and deployment notes

The contact form prepares an email draft for the visitor to review and send; it does not automatically deliver a message. No backend email service is configured. Do not submit sensitive information through the contact form.

The prepared full-source refresh previously passed a production build and TypeScript check. The uploaded branch must be tested again against its actual dependency lockfile. The live production deployment and email delivery have not been verified.

## Brand and attribution

This refresh builds on Jayden Johnson's original Fireball website design and retains the original project architecture. Fireball's association with T.A.M.I. Core describes brand positioning, not a change to the legal corporate entity, registrations, or certifications.

© Fireball Corp. All rights reserved.

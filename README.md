# Mega HCM Landing Page

Static marketing landing page for Mega HCM — built with Vite, React 19, TypeScript, Tailwind CSS v4, and Framer Motion.

## Prerequisites

- Node.js 20 or later
- npm

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Production build

```bash
npm run build
npm run preview
```

Preview runs at [http://localhost:4173](http://localhost:4173).

## Project structure

```
public/assets/          # 39 migrated image assets
src/
  components/
    layout/             # Header, MobileNav, Footer
    sections/           # 15 page sections
    ui/                 # Shared UI primitives
  constants/assets.ts   # Single source of truth for asset paths
  data/                 # Typed dummy content for all sections
  hooks/                # Scroll lock, count-up, scroll reveal
  styles/index.css      # Tailwind + design tokens
```

## Asset layout

| Folder | Contents |
|--------|----------|
| `logo/` | Company logo SVG |
| `hero/` | Carousel images (3) |
| `mockups/` | Laptop, phone, dashboard PNGs |
| `logos/` | Client/partner logos (11) |
| `badges/` | App Store, Google Play |
| `social/` | Footer social icons (6 SVGs) |
| `cta/` | CTA banner curved edge |

To re-run asset migration (if starting from `imageassets/`):

```powershell
powershell -ExecutionPolicy Bypass -File scripts/migrate-assets.ps1
```

## Deploy to Vercel

1. Push the repo to GitHub.
2. Import the project in [Vercel](https://vercel.com/new).
3. Framework preset: **Vite**
4. Build command: `npm run build`
5. Output directory: `dist`
6. Deploy.

The included `vercel.json` adds SPA fallback rewrites for client-side routing.

### Deploy via CLI

```bash
npm i -g vercel
vercel
```

Follow prompts to link the project. Production deploy:

```bash
vercel --prod
```

## Sections (top to bottom)

1. Hero — email capture, AI badge, feature carousel
2. Social Proof — stats, client logos
3. Metrics Split — T-layout stat cards
4. MegaHcm Core — sidebar tabs + laptop mockup
5. Module Tabs — pills + bento dashboard
6. Feature Highlight — 3 icon cards
7. Hub & Spoke — radial feature layout
8. Feature Split — checklist + attendance dashboard
9. Built for Every Role — role badges
10. Integrations Hub — app icon grid
11. Mobile Showcase — 3 phone mockups
12. Testimonials — quote carousel
13. Logo Grid — partner tile grid
14. CTA Banner — curved edge + email capture
15. FAQ — accordion

## Notes

- Email forms are static (no backend) — submit shows an inline success message.
- Nav links scroll smoothly to section anchors.
- `prefers-reduced-motion` disables autoplay and heavy animations.

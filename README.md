# Royal Empire Bouncer — Website

Premium multi-page website for Royal Empire Bouncer (Patna, Bihar).
React 19 · Vite · TypeScript · React Router · Tailwind CSS v4 · Motion · React Hook Form + Zod · Lucide.

## Commands
| Command | Purpose |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Dev server at http://localhost:5173 |
| `npm run build` | Type-check + production build to `dist/` |
| `npm run preview` | Serve the production build |
| `npm run assets` | Re-generate optimised images/videos from `/resources` |

## Before launch — fill these in
1. **`src/config/site.ts`** — phone, WhatsApp, email, business hours, street address, production domain, social links.
   Every button that depends on these switches on automatically once a value is set (nothing links to a dead target meanwhile).
2. **`.env`** — copy `.env.example` and set `VITE_ENQUIRY_ENDPOINT` (Formspree / Getform / Web3Forms / own API, JSON POST).
   Without it, the form validates but tells visitors honestly that it was *not* sent and offers WhatsApp / email / copy.
3. **`public/robots.txt`, `public/sitemap.xml`** — replace the placeholder domain.
4. **Legal pages** — `src/pages/PrivacyPolicy.tsx`, `src/pages/TermsAndConditions.tsx`: complete `[BRACKETED]` items and get them reviewed.

## Content & images
- Services copy: `src/data/services.ts` · FAQs: `src/data/faqs.ts` · Gallery: `src/data/gallery.ts` · Navigation: `src/data/navigation.ts`
- Image registry: `src/data/images.ts`. Source files live in `/resources`; `npm run assets` writes WebP (720w/1600w) and
  compressed muted MP4 loops to `public/media/`. To add photos: put them in `/resources`, add them to `scripts/optimize-assets.mjs`,
  run `npm run assets`, then register in `images.ts`.
- Stock images (`resources/stock`, Unsplash licence) are labelled **"Illustrative image"** on screen wherever shown.

## Deployment
Single-page app — the host must rewrite unknown paths to `index.html`. `vercel.json` (Vercel) and `public/_redirects` (Netlify) are included.
For best local-SEO results, consider pre-rendering routes (e.g. `vite-plugin-prerender` or a static host with prerendering).

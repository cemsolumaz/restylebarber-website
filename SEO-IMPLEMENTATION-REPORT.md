# Re-Style Barbers — SEO, Local SEO & AI Search (GEO/AEO) Implementation Report

**Official Domain:** `https://restylebarber.co.uk/`  
**Business Name:** Re-Style Barbers  
**Verified Location:** 5 Iron Bridge, Exeter, Devon, EX4 3RB, United Kingdom  
**Verified Telephone:** +44 7482 636566  
**Verified Google Maps:** `https://maps.app.goo.gl/bp6w2omDkBg23TPj9`  
**Language / Locale:** British English (`en-GB`)  

---

## 1. Summary of Implemented Improvements

The existing React + TypeScript + Vite site for **Re-Style Barbers** was upgraded with a full build-time static pre-rendering, Technical SEO, Local SEO, Schema.org JSON-LD, and AI Search / Answer Engine Optimisation (GEO/AEO) architecture while **preserving 100% of the existing dark editorial visual design, typography, photography, animations, logo, and hidden-image rules (`IMG-S001`)**.

Key upgrades:
- **Build-time Static Pre-Rendering (SSR -> Static HTML):** Every public route (`/`, `/cuts`, `/lookbook`, `/lookbook/:style`, `/visit`) plus `/404.html` is pre-rendered during `npm run build` so search crawlers and AI retrieval bots receive complete HTML, `<title>`, meta description, canonical URL, Open Graph, Twitter/X Card, JSON-LD, services, prices, address, phone, and FAQ answers before any JavaScript executes.
- **Genuine HTTP 404 Handling on Cloudflare Pages:** Removed the catch-all SPA `/* /index.html 200` redirect and generated `dist/404.html` (`noindex, nofollow`) alongside static per-route `index.html` files.
- **Centralised SEO & Structured Data Architecture:** Single source of truth in `src/data/seoConfig.ts` wired to `businessConfig.ts`, `services.ts`, `lookbook.ts`, and `imageRegistry.ts`.
- **Interconnected Schema.org JSON-LD `@graph`:** `["HairSalon", "LocalBusiness"]` (`https://restylebarber.co.uk/#business`), `WebSite`, per-route `WebPage` / `CollectionPage` / `ContactPage`, `OfferCatalog` / `Service` for all 5 verified services, `BreadcrumbList`, and `FAQPage`.
- **AI Crawler Policy & Optional Manifest:** Added `public/robots.txt` explicitly distinguishing search/citation crawlers (`Googlebot`, `Bingbot`, `Applebot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Perplexity-User`) from AI model-training crawlers (`GPTBot`, `Google-Extended`, `CCBot`, `ClaudeBot`), plus optional `public/llms.txt`.
- **Verified FAQ Section & Local Entity Copy:** Added concise, factually verified Exeter entity copy and a native HTML `<details>`/`<summary>` FAQ accordion on the homepage.
- **Cookie-Free Referral & Contact Event Tracking:** Added lightweight, UK PECR/GDPR-friendly referral detection (Google, Bing, ChatGPT, Perplexity, Gemini, Copilot, Apple) and `tel:` / `Get directions` click events.

---

## 2. Modified Files

- `index.html` — Cleaned into a pre-render template (`lang="en-GB"`, `<!--SEO_HEAD-->`, `<!--APP_HTML-->`, hero preloads).
- `package.json` — Updated `build` script to run `tsc --noEmit && vite build && vite build --ssr src/entry-server.tsx --outDir dist-ssr && node scripts/prerender.mjs`.
- `.gitignore` — Added `dist-ssr/`.
- `src/App.tsx` — Exported `AppRoutes` for shared client (`BrowserRouter`) and SSR (`StaticRouter`) rendering; replaced wildcard redirect with `<NotFoundPage />`.
- `src/main.tsx` — Enabled `ReactDOM.hydrateRoot` for pre-rendered HTML with automatic fallback to `createRoot` in dev mode.
- `src/data/businessConfig.ts` — Standardised `brandName` to `Re-Style Barbers` and `country` to `United Kingdom`.
- `src/components/Layout.tsx` — Added `useRouteSeo()` and privacy-conscious `tel_click` tracking.
- `src/components/MirrorRevealHero.tsx` — Added concise local entity eyebrow (`Re-Style Barbers — Men’s Barber in Exeter`) and Exeter Iron Bridge supporting copy while preserving visual layout.
- `src/components/Reveal.tsx` — Starts visible during SSR so static HTML is 100% readable without JS.
- `src/pages/HomePage.tsx` — Added verified business entity summary, semantic `<address>`, verified `<details>` FAQ accordion, and `tel:` / directions click tracking.
- `src/pages/VisitPage.tsx` — Added semantic `<address>`, verified business summary, and click tracking.
- `src/styles/main.css` — Added minimal hairline styling for `.faq-list` and `.visit-address-text`.
- `public/sitemap.xml` — Now auto-generated during every production build with accurate `<lastmod>` dates.
- **Removed:** `public/_redirects` (so unknown URLs return genuine HTTP 404 via `dist/404.html` on Cloudflare Pages).

---

## 3. New Files

- `src/data/seoConfig.ts` — Central SEO metadata, verified FAQs, route registry, and Schema.org JSON-LD `@graph` builder.
- `src/hooks/useRouteSeo.ts` — Synchronises document `<title>`, meta description, canonical URL, OG tags, and JSON-LD during client-side navigation.
- `src/pages/NotFoundPage.tsx` — Editorial 404 page rendered for unknown URLs and pre-rendered into `dist/404.html`.
- `src/entry-server.tsx` — Lightweight React SSR entrypoint for build-time static pre-rendering.
- `scripts/prerender.mjs` — Build-time pre-renderer and canonical XML sitemap generator.
- `src/utils/analytics.ts` — Cookie-free organic/AI referral detector and interaction event dispatcher.
- `public/robots.txt` — Search & AI crawler access policy with canonical sitemap declaration.
- `public/llms.txt` — Optional verified public business manifest.
- `SEO-IMPLEMENTATION-REPORT.md` — This report.

---

## 4. Search Keyword Strategy

Keywords are integrated naturally across HTML titles, meta descriptions, headings, entity copy, service descriptions, lookbook pages, and FAQs without stuffing or unsupported superlatives:

- **Core Local & Brand Terms:** `Re-Style Barbers`, `Re-Style Barbers Exeter`, `Men’s Barber in Exeter`, `Exeter Barbers`, `Barbershop Exeter`, `Iron Bridge, Exeter`, `Exeter, Devon`, `Exeter city centre`, `Independent men’s barbershop`.
- **Verified Service Terms Only:** `Haircut (£18)`, `Skin Fade (£20)`, `Students (£16)`, `Clipper Cut (£14)`, `Beard Trim (£10)`.
- **Intentionally Excluded Until Verified:** `Online Barber Booking Exeter`, `Walk-in Barber Exeter`, and unsupported "Best/Top-rated" claims.

---

## 5. Technical SEO Implementation

- **Pre-Rendered Routes (9 canonical indexable pages + `404.html`):**
  - `/` -> `dist/index.html`
  - `/cuts` -> `dist/cuts/index.html`
  - `/lookbook` -> `dist/lookbook/index.html`
  - `/lookbook/haircut`, `/lookbook/skin-fade`, `/lookbook/students`, `/lookbook/clipper-cut`, `/lookbook/beard-trim` -> `dist/lookbook/*/index.html`
  - `/visit` -> `dist/visit/index.html`
  - `/404` -> `dist/404.html` (`noindex, nofollow`)
- **Metadata in Initial HTML:** Unique `<title>`, `<meta name="description">`, `<meta name="robots">`, `<link rel="canonical">`, Open Graph (`og:type`, `og:locale`, `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`), and Twitter/X (`summary_large_image`) tags on every route.
- **Heading Hierarchy:** Verified exactly one `<h1>` per page across all 9 public routes.
- **Preview Protection:** `public/_headers` retains `X-Robots-Tag: noindex, nofollow` specifically on `https://*.pages.dev/*` preview URLs while `https://restylebarber.co.uk/` remains indexable.

---

## 6. Structured Data Implementation

Generated dynamically from `src/data/seoConfig.ts` into `<script id="restyle-jsonld" type="application/ld+json">` on every route:
- `["HairSalon", "LocalBusiness"]` (`@id: https://restylebarber.co.uk/#business`) with verified NAP (`5 Iron Bridge, Exeter, Devon, EX4 3RB, GB`, `+44 7482 636566`), `priceRange: "£10–£20"`, `hasMap`, `areaServed` (Exeter, Devon, South West England), genuine shop photos (excluding hidden `IMG-S001`), and `hasOfferCatalog` with all 5 verified `Service` + `Offer` (`GBP`) entries.
- `WebSite` (`@id: https://restylebarber.co.uk/#website`).
- Per-route `WebPage` / `CollectionPage` / `ContactPage` linked via `isPartOf` and `about`.
- `BreadcrumbList` on all sub-pages.
- `FAQPage` on `/` matching the visible `<details>` FAQ questions and answers verbatim.
- Zero fabricated reviews, ratings, coordinates, or opening hours.

---

## 7. AI Crawler Accessibility

`public/robots.txt` explicitly permits:
- Standard search crawlers: `Googlebot`, `Bingbot`, `Applebot`
- AI search/citation crawlers: `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Perplexity-User`

AI model-training crawlers (`GPTBot`, `Google-Extended`, `CCBot`, `ClaudeBot`) are set to `Disallow: /` by default pending explicit owner authorisation.

---

## 8. Local SEO Improvements

- Consistent NAP (`Re-Style Barbers`, `5 Iron Bridge, Exeter, Devon, EX4 3RB, United Kingdom`, `+44 7482 636566`) across visible HTML (`<address>`, `tel:` links), metadata, JSON-LD, and `llms.txt`.
- Verified Google Maps link (`https://maps.app.goo.gl/bp6w2omDkBg23TPj9`) linked both in visible UI (`Get directions`) and Schema `hasMap`.
- Natural Exeter geographic references (`Iron Bridge`, `Exeter city centre`, `Devon`, `South West England`, `United Kingdom`).

---

## 9. Build & Automated QA Results (Tests Actually Performed)

- **TypeScript + Client Build + SSR Pre-Render + Sitemap (`npm run build`):** Passed cleanly (`1.60 s` client build, `199 ms` SSR build, 10 static HTML files + `sitemap.xml` generated).
- **Bundle Sizes:**
  - `dist/assets/index-*.css`: `22.10 kB` (`5.08 kB` gzip)
  - `dist/assets/index-*.js`: `314.50 kB` (`97.25 kB` gzip)
  - `dist/assets/three.module-*.js`: `691.29 kB` (`177.03 kB` gzip, lazy-loaded only when needed)
- **Automated Static HTML & Schema Audit:** Verified all 9 public routes + `dist/404.html`:
  - `lang="en-GB"`, single `<h1>`, no unreplaced template markers, no accidental `noindex` on public pages, `noindex, nofollow` on `404.html`.
  - All JSON-LD blocks parse cleanly and reference `https://restylebarber.co.uk/#business`, verified NAP, and 5 services.
  - Core business info (`5 Iron Bridge`, `EX4 3RB`, `+44 7482 636566`, services, prices, and FAQ answers) exists in raw HTML without JavaScript.
  - Hidden Berkan portrait (`IMG-S001`) does not appear in `dist/index.html` or JSON-LD.
  - `dist/robots.txt`, `dist/sitemap.xml` (9 canonical URLs), and `dist/llms.txt` verified.
- **Not Yet Run Locally:** Live Lighthouse / CrUX field metrics require running against the deployed `https://restylebarber.co.uk/` URL after Cloudflare Pages publishes this build (Chrome remote debugging is not enabled in this local environment).

---

## 10. Remaining Issues

- Run Google Rich Results Test (`https://search.google.com/test/rich-results`) and PageSpeed Insights on `https://restylebarber.co.uk/` after Cloudflare Pages deploys to record live Core Web Vitals and Lighthouse scores.
- Verify `https://restylebarber.co.uk/non-existent-test-page` returns HTTP `404` on Cloudflare Pages.

---

## 11. Missing Business Information (Optional Future Additions)

Once confirmed by the owner, add these directly to `src/data/businessConfig.ts` (and `seoConfig.ts` will automatically include them in HTML & JSON-LD):
1. **Confirmed weekly opening hours** (`openingHours`) and exceptional closures -> enables live `Open now` badge and `openingHoursSpecification` schema.
2. **Verified geographic coordinates** (`latitude`, `longitude`) -> enables `GeoCoordinates` schema.
3. **Business email address** (`email`).
4. **Official social media URLs** (Instagram, Facebook, TikTok) -> enables `sameAs` entity linking.
5. **Walk-in / appointment policy** -> enables walk-in & booking FAQs once confirmed.

---

## 12. Manual Google Search Console Tasks

1. Add and verify the Domain property `restylebarber.co.uk` via Cloudflare DNS TXT record in Google Search Console.
2. Submit sitemap: `https://restylebarber.co.uk/sitemap.xml`.
3. Use **URL Inspection** on `/`, `/cuts`, `/lookbook`, and `/visit` to confirm live rendered HTML and request indexing.
4. Check **Enhancements** for `Breadcrumbs` and `FAQ` structured data after Google crawls.
5. Ensure **Google Business Profile** NAP matches `Re-Style Barbers`, `5 Iron Bridge, Exeter EX4 3RB`, `+44 7482 636566`, and website `https://restylebarber.co.uk/`.

---

## 13. Manual Bing Webmaster Tools, Bing Places & Apple Business Connect Tasks

1. Verify `https://restylebarber.co.uk/` in **Bing Webmaster Tools** (can import directly from Google Search Console) and submit `https://restylebarber.co.uk/sitemap.xml`.
2. **IndexNow Readiness:** Generate an IndexNow API key in Bing Webmaster Tools, place `<key>.txt` in `public/`, and submit updated URLs after major launches.
3. Claim/verify **Bing Places for Business** and **Apple Business Connect** with matching NAP (`5 Iron Bridge, Exeter EX4 3RB`, `+44 7482 636566`).

---

## 14. Required Cloudflare Dashboard Actions

Review these settings in the Cloudflare dashboard for `restylebarber.co.uk`:
1. **Always Use HTTPS:** Ensure enabled (HTTP -> HTTPS 301).
2. **Canonical `www` -> apex redirect:** Add a Redirect Rule redirecting `https://www.restylebarber.co.uk/*` -> `https://restylebarber.co.uk/$1` (`301 Permanent`).
3. **AI Crawl Control / Bot Fight Mode / WAF:** Confirm `Googlebot`, `Bingbot`, `Applebot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, and `Perplexity-User` are **not** challenged or blocked by Managed `robots.txt` or Bot Fight Mode. Do not disable general DDoS/WAF security.
4. **Cloudflare Web Analytics (Optional):** Enable privacy-first, cookie-free Cloudflare Web Analytics in the dashboard if desired.

---

## 15. Production Deployment Checklist

- [x] `npm run build` succeeds cleanly (TypeScript + Vite client + SSR pre-render + sitemap)
- [x] All 9 public routes pre-rendered with unique metadata and valid JSON-LD
- [x] `404.html` generated with `noindex, nofollow` and SPA `_redirects` catch-all removed
- [x] `robots.txt`, `sitemap.xml`, and `llms.txt` generated in `dist/`
- [x] Existing visual design and hidden `IMG-S001` rule preserved
- [ ] Push `main` to GitHub and confirm green Cloudflare Pages deployment
- [ ] Verify HTTP `200` on `/`, `/cuts`, `/lookbook`, `/visit` and HTTP `404` on an unknown URL
- [ ] Verify `https://restylebarber.co.uk/` in Google Rich Results Test & PageSpeed Insights
- [ ] Complete Google Search Console, Bing Webmaster Tools, and Cloudflare `www` -> apex redirect

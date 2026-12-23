# Garage website

Vite 8 + React 19 + React Router 7, plain JS (JSX), one CSS file. 1,463 addresses built from 12 shared screens in `src/pages`. No backend. All content lives in `src/data`. Every business detail, price and article is sample content until replaced.

## Commands

- `npm run dev` — start locally
- `npm run check` — count pages and find broken service links (must report 1,463)
- `npm run build` — single-page app build
- `npm run build:static` — build, then save a full HTML file for every address
- `npm run preview` — view the build

## Screens (`src/pages`)

| File | Address | Pages |
| --- | --- | --- |
| Home.jsx | `/` | 1 |
| Services.jsx | `/services` | 1 |
| Brands.jsx | `/brands` | 1 |
| Blog.jsx | `/blog` | 1 |
| Contact.jsx | `/contact` | 1 |
| LocalGarage.jsx | `/car-garage-al-quoz` | 1 |
| TextPage.jsx | `/about`, `/how-we-price`, `/warranty`, `/terms`, `/privacy`, `/cookie-policy` | 6 |
| ServicePage.jsx | `/services/:service` | 226 |
| BrandPage.jsx | `/brands/:brand` | 114 |
| ModelPage.jsx | `/brands/:brand/:model` | 496 |
| BrandServicePage.jsx | `/brands/:brand/:service` | 549 |
| ArticlePage.jsx | `/blog/:post` | 66 |

`App.jsx` looks up data for an address and passes it to the shared screen. `/brands/:brand/:child` checks models first, then services.

## Data (`src/data`)

- `site.js` — name, phone, WhatsApp, address, hours, areas, link helpers
- `services.js` — 22 categories, 204 sub-services, Services menu
- `brands.js` — 114 brands in 6 groups, models, services per brand
- `estimator.js` — car types, job groups, sample prices
- `content.js` — symptoms, car points, steps, faults, schedules, FAQs, `overrides` for text on one exact page
- `images.js` — which picture each page, category, brand and article uses
- `layouts.js` — order of sections on brand pages, by brand group or for one brand
- `posts.js` — 66 articles
- `textPages.js` — About, pricing, warranty and legal pages

## Shared components (`src/components`)

Layout, Header, Footer, CookieNotice, CarMap, BrandStrip, Estimator, SymptomFinder, Areas, Enquiry, `ui.jsx` (Seo, Section, PageHead, Picture, Actions, LinkList, ServiceCard, ServiceTiles, PostCard, Checklist, PricingTabs, PromiseBlock, Faq, Steps, Faults, Schedule, PriceTable).

## Other files

- `src/lib/routes.js` — full list of addresses, grouped by screen
- `src/lib/submitEnquiry.js` — where the enquiry form connects (`VITE_ENQUIRY_URL`)
- `src/lib/cookies.js` — saved cookie choice
- `src/entry-server.jsx`, `scripts/prerender.js` — static build

## Current design

Dark and orange workshop theme: near-black (`--floor`), orange (`--line`), white and light grey sections, Barlow / Barlow Condensed fonts (self-hosted via `@fontsource`). All tokens are CSS variables at the top of `src/styles.css`. Every page opens with a full-width picture header (`PageHead`, or `.hero` on Home). On phones the picture sits above the words.

Pictures in `public/images` are original drawings. To use a real photo, add the file there and change its name in `src/data/images.js`.

## Goal

Redesign toward a premium dark automotive workshop feel (reference: structure and quality level of goodspeed.ae — see `docs/reference-review.md`). Original design only: never copy the reference's name, text, photos, logo, code, CSS or exact layout.

## Rules

1. Keep the shared-screen approach. Never create a separate file per brand, model or service.
2. Keep all existing addresses. `npm run check` must still report 1,463.
3. Content goes in `src/data`, not inside screens.
4. Reuse components. Split `styles.css` into smaller files if it gets hard to manage.
5. Never read the time, `window` or `localStorage` during first render — use an effect (see `Contact.jsx`), or the static build breaks.
6. One `<h1>`, a title and a description on every page.
7. Everything must work with a keyboard, have readable contrast, and respect reduced motion.
8. Check 390, 768 and 1366px widths. No sideways page scrolling.
9. Don't add a UI library or other large package without asking first.
10. Don't commit, push or deploy unless asked.

## How to work

Work in stages; stop after each one, report what changed, and wait for approval before continuing:
1. Review + plan (colour/font options)
2. Colours, fonts, buttons, header, menus, footer
3. Home
4. ServicePage and Services
5. BrandPage, ModelPage, BrandServicePage and Brands
6. Blog, article, contact, local garage and text pages
7. Mobile, accessibility, speed and final checks

After every stage: run `npm run check` and `npm run build:static`, fix any errors, then report before moving on.

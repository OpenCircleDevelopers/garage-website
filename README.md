# Garage website

A Vite and React website with 1,463 addresses built from 12 shared screens.

## Run it

You need Node.js 20.19 or newer.

```bash
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site on your computer |
| `npm run build` | Builds a normal single-page app in `dist` |
| `npm run build:static` | Builds `dist` with a full HTML file for every address. Use this for a live site, because search engines get complete pages. |
| `npm run preview` | Shows the built site |
| `npm run check` | Counts the pages and finds broken service links |

Set `SITE_URL=https://example.com` before `npm run build:static` to also create `sitemap.xml`.
With `npm run build`, set your host to send every address to `index.html`.

## Screens

| Screen file in `src/pages` | Address | Pages |
| --- | --- | --- |
| `Home.jsx` | `/` | 1 |
| `Services.jsx` | `/services` | 1 |
| `Brands.jsx` | `/brands` | 1 |
| `Blog.jsx` | `/blog` | 1 |
| `Contact.jsx` | `/contact` | 1 |
| `LocalGarage.jsx` | `/car-garage-al-quoz` | 1 |
| `TextPage.jsx` | `/about`, `/how-we-price`, `/warranty`, `/terms`, `/privacy`, `/cookie-policy` | 6 |
| `ServicePage.jsx` | `/services/brake-repair` | 226 |
| `BrandPage.jsx` | `/brands/toyota` | 114 |
| `ModelPage.jsx` | `/brands/toyota/land-cruiser` | 496 |
| `BrandServicePage.jsx` | `/brands/toyota/ac-repair` | 549 |
| `ArticlePage.jsx` | `/blog/summer-car-care` | 66 |

Change a screen once and every page that uses it changes.

## Where to edit

| To change | Edit |
| --- | --- |
| Name, phone, WhatsApp, address, hours, areas | `src/data/site.js` |
| Services and starting prices | `src/data/services.js` |
| Brands, models and the services each brand has | `src/data/brands.js` |
| Estimator jobs and prices | `src/data/estimator.js` |
| Symptoms, shared text and FAQs | `src/data/content.js` |
| Text on one page only | `overrides` in `src/data/content.js` (Land Cruiser is the example) |
| Articles | `src/data/posts.js` |
| About, warranty and legal pages | `src/data/textPages.js` |
| Colours and layout | `src/styles.css` |

## Before you go live

- Replace the business details in `site.js`. The phone, address, email and distances are samples, and WhatsApp has no number yet.
- Replace the prices. They are samples.
- Write the articles. All 66 show the same sample text.
- Have the warranty, terms, privacy and cookie pages reviewed.
- Add real text to brand and model pages before asking Google to index them. Many near-identical pages can hurt search results.
- Connect the enquiry form: copy `.env.example` to `.env` and set `VITE_ENQUIRY_URL`. Until then it tells the visitor that nothing was sent.

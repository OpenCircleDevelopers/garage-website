# Reference review: goodspeed.ae

Reviewed 12 pages of goodspeed.ae (a Dubai car garage marketing site) by fetching the rendered text content. The fetch tool returns a markdown conversion, not the raw HTML/CSS/JS, so **nothing below about mobile breakpoints, exact widget mechanics, or form fields is confirmed** — those are marked "not visible" throughout. Business names, phone numbers and prices from the reference are recorded here only to describe what the reference does; none of it goes on our site.

## Cross-site patterns (true on every page)

- Every page ends in the same booking block: **"WhatsApp us"** + **"Call [number]"** + address + hours + "Get directions". This repeats 3–5 times per page, not just once at the bottom.
- A **three-step cost estimator** ("Your car" → "Jobs" → "Your estimate") appears on the home page and on every service/brand/model page, pre-filled with that page's make/model/service, and ends by sending the built-up estimate as a pre-filled WhatsApp message.
- A **symptom picker** ("What is your car doing?") appears on the home page and services page as a grid of plain-language symptom tiles, each linking to the matching service.
- A **"Car garage near you" area block** appears near the bottom of almost every page: four regional groups (Central Dubai / Coast / South and new Dubai / North and east), each area tappable for a distance and drive time.
- Brand and service pages are long and modular: hero → estimator → symptom/fault content → process steps → a price table → cross-links (other models/services/brands) → FAQ → area block → closing CTA. The same skeleton repeats at every level (service, brand, model, brand+service), with content specific to that page slotted in.
- Pricing is shown only as **starting ("from") prices** or ranges, never a firm quote, always followed by "confirmed after a free inspection."
- No reviews, star-rating graphics or testimonials were visible in any captured page (one bare "5.0 rating on Google" text mention on the home page, not a widget).
- No visible form on service/brand/model pages — every CTA there is a `tel:` or WhatsApp link. A booking/enquiry **form only appears referenced on `/contact/`**, and even there its fields weren't visible in the capture.
- The reference has **internal pricing inconsistencies** between pages (e.g. brake fluid "from 120" on one page, "from 150" on another) — worth noting as something to avoid, since our site already generates all prices from one shared `estimator.js`/`services.js` so this class of bug can't happen to us.

## Page-by-page

### Home (`/`)
1. Hero — headline, WhatsApp/Call, "5.0 rating" text, 3 trust bullets.
2. Three-step strip (Inspect / Estimate / Approve).
3. Cost estimator (make/model/year → jobs → total).
4. Symptom finder — 8 tiles linking straight to a service.
5. Brand logo grid (~48 logos).
6. Services grid (12 categories) + "popular jobs and starting prices" list.
7. Car inspection diagram — "tap a point on the car" with a matching info card (**this is effectively our existing `CarMap`/`SymptomFinder` idea** — reference confirms it's worth keeping and polishing, not inventing new).
8. "Parts that wear first in Dubai heat" — 5 items.
9. Five-step repair process.
10. Pricing guidance with a job picker.
11. "Our promise" — 3 cards + photo.
12. Featured guides (4 article cards).
13. Area/location block with the 4 regional groups.
14. FAQ (8 Q&As).
15. Contact block (call/WhatsApp/map/email — no form visible here; the real form is on `/contact/`).

### Services list (`/services/`)
Hero → 5 symptom-price "quick pick" buttons (pre-filled WhatsApp, each with a price) → a second mini cost-finder ("tap the symptom closest to yours") → 22-category directory with search/filter → "why cars need repair sooner in Dubai heat" → 8-step process → 23-row price table → brand logo grid → (page truncated past this point in our fetch; unverified: a "dealer vs independent" comparison and a ~10-question FAQ were reported by the tool's own summary, not confirmed text).

### Service detail — Brake repair (`/services/brake-repair/`)
Hero with 3 price chips → cost estimator → "inspection in our workshop" (2 checks) → 6 linked sub-service cards → 5-step diagnosis process → conditional free-pickup explainer (recovery truck if unsafe to drive) → "written report, old parts shown" differentiators → symptom explainer (hover/tap a symptom) → 20-row price table → pad-type comparison table (ceramic/semi-metallic/organic/OEM/aftermarket) → car-type segmentation (sedan/SUV/luxury/older) with brand cross-links → brand logo grid → 10-question FAQ → area block → closing CTA.

### Brands list (`/brands/`)
Hero with a "0 brands and counting" counter → brand finder (type-ahead search, "Showing 114 brands", 5 regional groups matching our own `brands.js` grouping almost exactly) → "most repaired" draggable brand carousel (24 brands) → per-region explainer blocks → 12 service tiles → 13-item price list → 3 workshop photos → 4-step process → **Good Speed vs. dealer comparison table** (5 rows) → CTA block → 10-question FAQ → area block → closing CTA.

### Brand detail — Toyota (`/brands/toyota-repair-dubai/`)
Hero → jump-link row → cost estimator → model grid (10+ models, with a Land Cruiser "feature card" pulled out specially) → symptom picker (only 1 panel captured, rest likely carousel/accordion) → "repair walkthroughs" (3 short clips, described but not confirmed as embedded video) → 4-row service-schedule table → 6-row price table → hybrid sub-section → 26 service tiles → parts-tier explainer (genuine/supplier/aftermarket) → 5-step process → used-car buying section → pickup CTA → 8-question FAQ → area block → closing CTA.

### Brand + model — Toyota Land Cruiser (`/brands/toyota-repair-dubai/land-cruiser/`)
Hero → cost estimator → 9 series/engine tiles → 4 generation cards (LC70/100/200/300) with known issues per generation → "signature fault" deep-dive (overheating) with a 4-part breakdown and a dune emergency warning → 5-row engine table → second fault deep-dive (suspension/KDSS/brake shudder) with 5 symptom rows → 4x4/diff-lock section → 10-row price table → 3 case-study mini-stories with photos → desert service-schedule table → used-buying checklist (6 items) → "worth repairing?" 3-tier verdict → 8-question FAQ → area block → closing CTA.

### Brand + service — BMW AC repair (`/brands/bmw-repair-dubai/ac-repair/`)
Hero → cost estimator → symptom triage with urgency markers → fault-code reader example (OBD code + explanation) → **"quick AC shop" vs. "Good Speed" comparison table** (4 rows) → known-bulletin deep-dive (11 affected models, 6-step fix) → 8 model cards → 6-step process → 4 workshop photos → 6-row price table → "why BMW AC works harder in Dubai heat" (4 causes) → repair-vs-replace decision rows → 8-question FAQ → "other BMW repairs" cross-links → area block → closing CTA.

### Blog list (`/blog/`)
Header → one long list of ~70 article cards (category tag + bold title + 1–3 sentence description), no visible search/filter/pagination in the capture (our own Blog.jsx already has a live search + category tabs, which is **better** than what was captured here).

### Article — Summer car care (`/blog/summer-car-care-dubai/`)
Byline (author/date/read time) → intro with 3 stat callouts → "what the heat attacks" (5 areas) → **8-item checklist with a "0 of 8 done" counter** (matches our `ArticlePage`'s existing checklist pattern) → battery/tyre/AC/cooling/fluids/paint/parking sub-sections, each visually distinct (bars, tiles, ladders) rather than plain prose → hybrid/EV note → desert-trip section → breakdown steps → boot-kit checklist → 7-question FAQ → closing CTA → author bio box → 3 related-article cards. Two "on this page"/"in this article" link lists (top and bottom) — unclear if anchor-linked.

### Contact (`/contact/`)
Hero → **live open/closed status widget** (captured mid-load as "Checking", confirming it's client-side — matches the approach our `Contact.jsx` already uses) → 4 contact-method cards (WhatsApp/Call/Visit/Form) → enquiry section with a "what to include" checklist (make/model/year, symptom, photo of warning light, short video, pickup location) → opening-hours list with today highlighted → 5-step "what happens after you contact us" → **breakdown/recovery section** (share live location, covered flatbed) → **fleet/company-car section** → cross-links to services/brands → 8-question FAQ → closing CTA.

### Local garage (`/car-garage-al-quoz/`)
Hero (price-anchored bullets) → location block ("simplified map, not to scale" — i.e. **not a live embed**, just a graphic + a link out to Google Maps) → drive-time list (8 destinations) → price-anchored service grid (10 items) → "why Al Quoz" (4 reasons) → **dealer-vs-independent comparison table** → 4-step process → 3 case-study cards with a pull-quote → 14 brand links → 3 workshop photos → 6-question FAQ → area block (same 4 regions as elsewhere) → closing photo + CTA.

### Text page — How we price (`/how-we-price/`)
Hero → 47-item price list across 6 groups → "on this page" TOC + "last updated" date stamp → 5-step pricing process → labour-pricing explainer → **4-tier parts explainer** (genuine/OEM-grade/aftermarket/used-on-request) → guide-price disclaimer → "if we find something extra" policy → "compare a quote with us" (send a competitor's quote for a line-by-line comparison) → 4-question FAQ → closing CTA.

## Features confirmed as genuinely interactive (worth matching)

- Three-step cost estimator, pre-filled per page, ending in a WhatsApp send.
- Symptom-to-service picker.
- Live open/closed status on Contact (client-side, like ours).
- Area list with per-area distance/time, feeding a directions action.
- Blog/service/brand search and filtering.
- Checklist with a live "done" counter on articles.

## Features described but NOT confirmed as real interactivity (text only, in our capture)

- "Fault-code reader" example panel (looks like static content, not a live lookup).
- "Repair walkthrough" video clips (described in text; no embed markup visible).
- Brand carousel drag/arrows (plausible but not confirmed).
- Accordion-style FAQs (answers were all visible in the capture, so collapse/expand couldn't be confirmed either way).

## Where the reference does things we should avoid

- **Inconsistent prices for the same job across different pages** (brake fluid at two different "from" prices; diagnostic scan at two different prices) — a direct consequence of hand-written content per page instead of one data source. Not a risk for us since prices come from `estimator.js`/`services.js` once.
- **No visible booking form anywhere except Contact**, and even there the fields aren't confirmed — "Book online" buttons on several pages have no visible destination. Our `Enquiry` component is already available on every relevant screen; keep it that way rather than making WhatsApp the only channel.
- Heavy repetition of the same CTA block 3–5 times per very long page — fine as a pattern, but worth trimming to the sections that actually earn a fresh CTA rather than pasting it after every section.
- No stated guarantee, warranty or certification content was visible in any capture — our site already has dedicated Warranty/Terms text pages, which is more substantial than what's visible in the reference's captured pages.

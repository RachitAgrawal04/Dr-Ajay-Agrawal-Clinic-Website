# Dr. Ajay Agrawal Clinic Website

Static, SEO-focused website for Dr. Ajay Agrawal Clinic (Aurangabad, Mathura).

- Live: [https://dr-ajay-agrawal.netlify.app/](https://dr-ajay-agrawal.netlify.app/)
- Stack: Static HTML + local compiled Tailwind CSS (`/assets/css/tailwind-all.css`) + shared CSS/JS (`/assets/css/index.css`, `/assets/js/index.js`)

## Site Architecture Overview

The site combines the city-wide Mathura homepage, five condition-specific service pages, an Aurangabad location directory page, a 17-post doctor-reviewed health blog, and an isolated patient review helper:

- **Homepage (`index.html`):** Senior MD General Physician & Internal Medicine positioning across Mathura & the Brij region (`#areas-served`, consultation flow, authentic clinic photos, Google Map `place_id` embed, bilingual Hindi summary, FAQs)
- **Service & Location Hubs (`services/*/`, `location/doctor-aurangabad-mathura/`):** Dedicated internal medicine, diabetes, BP/hypertension, thyroid, fever/infection, and Aurangabad clinic directory pages featuring clinical reference tables, WebP figures, seasonal OPD timetables, and transit matrices
- **Unified CSS & JS (`assets/css/index.css`, `assets/js/index.js`):** Single-DOM responsive navigation (`#site-nav-menu`), institutional tables (`.gov-table*`), clinical figures, accessible skip link, and `#appointment-modal` with inline validation + WhatsApp/Call/Copy confirmation flow
- **Crawl & Cache Controls (`_redirects`, `_headers`, `robots.txt`, `sitemap.xml`):** Forced `301!` canonical redirects, `max-age=3600` HTML revalidation, 1-year `immutable` image caching, and `noindex, nofollow` isolation on `/review/`

## Repository Structure

```text
.
├── _headers
├── _redirects
├── robots.txt
├── sitemap.xml                          # 25 canonical URLs (/, 5 services, 1 location, /blog/, 17 posts)
├── 404.html
├── google5c5b252759a6a7f1.html
├── optimize.py                          # PNG-to-WebP helper script
├── index.html
├── README.md
├── docs/
│   ├── ARCHITECTURE.md
│   ├── EDITING-GUIDE.md
│   └── LOCAL-SEO-BRAND-STRATEGY.md
├── services/
│   ├── bp-hypertension-doctor-mathura/index.html
│   ├── diabetes-doctor-mathura/index.html
│   ├── fever-infection-doctor-mathura/index.html
│   ├── general-physician-mathura/index.html
│   └── thyroid-doctor-mathura/index.html
├── location/
│   └── doctor-aurangabad-mathura/index.html
├── assets/
│   ├── css/
│   │   ├── tailwind-all.css
│   │   └── index.css
│   ├── js/
│   │   └── index.js
│   ├── img/
│   │   ├── home/                        # Homepage & clinic photos
│   │   ├── services/                    # 800x800 WebP consultation visuals
│   │   ├── gbp/                         # Source JPEG visuals for GBP
│   │   ├── blog/                        # Blog thumbnails & infographics
│   │   ├── logo/                        # Brand logos, OG banner & favicon-48.webp
│   │   └── reviews/                     # Raw review screenshots (404-blocked & disallowed)
│   └── downloads/
│       └── normal-tests-checklist.pdf
├── blog/
│   ├── index.html
│   ├── TEMPLATE.html
│   ├── README.md
│   └── *.html                           # 17 patient health articles
└── review/                              # noindex patient review helper (isolated from search)
    ├── index.html
    ├── app.js
    └── README.md
```

## Page & Asset Ownership

- `index.html`: City-wide homepage copy, `#services`, `#areas-served`, `#about`, clinic photos, FAQs, and `MedicalClinic`/`Physician`/`FAQPage` JSON-LD
- `services/*/index.html` & `location/doctor-aurangabad-mathura/index.html`: Condition-specific clinical guidance, WHO/ICMR reference tables, route tables, and localized schema
- `assets/css/index.css`: Shared component styles (`.btn-primary`, `.btn-accent`, `#site-nav-menu`, `.gov-panel`, `.gov-table*`, `.clinical-figure`, modal states, `.skip-link`)
- `assets/js/index.js`: Declarative modal triggers (`data-book-modal`, `data-modal-close`), inline validation, WhatsApp + direct Call/Copy confirmation UI, single-DOM mobile nav toggle (`#mobile-menu-btn`), UTM persistence, and GA4 events
- `sitemap.xml` and `robots.txt`: Crawl discovery for Google (`25` canonical URLs; non-public folders disallowed)
- `_headers` and `_redirects`: Netlify cache/security headers, `X-Robots-Tag: noindex, nofollow` on `/review/*`, forced `301!` blog redirects, and `404!` blocks for docs/scripts

## Local Preview

Use any static server so root-relative links and `?v=` assets work correctly:

```bash
python -m http.server 5500
```

Then open `http://localhost:5500`.

## Content Operations

### Update Core Pages (`index.html`, `services/*/`, `location/*/`)

- Edit page copy, seasonal OPD schedules, tables, or JSON-LD in the target `index.html`
- Update CSS/JS asset cache-busters (`?v=YYYYMMDD`) across HTML files whenever changing `assets/css/index.css` or `assets/js/index.js`
- Keep `<lastmod>` updated in `sitemap.xml`

### Add Blog Posts

Follow `blog/README.md`:

1. Create post from `blog/TEMPLATE.html` (replace placeholders, keep `<time datetime="...">`, medical review note, and `.callout-teal` service links)
2. Add card with matching `<time>` and image dimensions in `blog/index.html`
3. Add canonical `.html` URL in `sitemap.xml` and forced `301!` rule in `_redirects`

### Local SEO / Brand Work

Follow `docs/LOCAL-SEO-BRAND-STRATEGY.md` for ongoing off-site priorities (custom domain migration, Practo/citation consistency, GBP profile updates, and GSC indexing checks).

## Quality Checklist (before deploy)

- [ ] No missing local image, CSS, JS, or anchor targets
- [ ] Modal validates inline, opens WhatsApp, and renders Call/Copy confirmation cleanly
- [ ] FAQ `<details>` accordions and mobile menu toggle (`#mobile-menu-btn`) work cleanly across viewports
- [ ] Headings (`<h2>`, `<h3>`) stay free of decorative emojis
- [ ] Every JSON-LD block parses cleanly and matches visible FAQs/addresses/hours
- [ ] `sitemap.xml` parses as XML (`25+` URLs) and only `https://dr-ajay-agrawal.netlify.app/sitemap.xml` is submitted in Search Console
- [ ] Extensionless blog URLs redirect via `301!` rules in `_redirects`

## Related Documentation

- Architecture: `docs/ARCHITECTURE.md`
- Editing workflow: `docs/EDITING-GUIDE.md`
- Local SEO and brand strategy: `docs/LOCAL-SEO-BRAND-STRATEGY.md`
- Blog publishing: `blog/README.md`
- Review tool pipeline: `review/README.md`

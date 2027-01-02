# Architecture Guide

This repository is a static multi-page medical website with shared CSS/JS modules, condition-specific service hubs, a clinic location directory, and a structured blog archive.

## Goals

- Keep pages easy to edit as content grows with zero build pipeline
- Separate semantic HTML from shared presentation (`assets/css/`) and interactive scripts (`assets/js/`)
- Enforce clear URL hierarchy, canonical redirects, and entity signals across homepage, service hubs, location guide, and blogs

## Current Structure

```text
.
├── _headers                         # Netlify response headers, cache rules & review X-Robots-Tag
├── _redirects                       # Forced 301! canonical redirects and 404! internal blocks
├── robots.txt                       # Crawl allow rules, internal Disallow paths & sitemap pointer
├── sitemap.xml                      # XML sitemap covering 25 canonical URLs
├── 404.html                         # Custom static 404 page
├── google5c5b252759a6a7f1.html      # Google Search Console verification
├── optimize.py                      # PNG-to-WebP conversion utility
├── index.html                       # Mathura & Brij city-wide homepage
├── README.md
├── docs/
│   ├── ARCHITECTURE.md
│   ├── EDITING-GUIDE.md
│   └── LOCAL-SEO-BRAND-STRATEGY.md
├── services/                        # Condition-specific landing pages
│   ├── bp-hypertension-doctor-mathura/index.html
│   ├── diabetes-doctor-mathura/index.html
│   ├── fever-infection-doctor-mathura/index.html
│   ├── general-physician-mathura/index.html
│   └── thyroid-doctor-mathura/index.html
├── location/
│   └── doctor-aurangabad-mathura/index.html
├── assets/
│   ├── css/
│   │   ├── tailwind-all.css        # Local pre-compiled Tailwind CSS subset
│   │   └── index.css               # Shared site styles (nav, tables, figures, modal, focus rules)
│   ├── js/
│   │   └── index.js                # Shared single-DOM nav, modal confirmation & GA4/UTM tracking
│   ├── img/
│   │   ├── home/                   # Hero & actual clinic photos (waiting area, checkup, cabin)
│   │   ├── services/               # 800x800 WebP consultation images embedded on service pages
│   │   ├── gbp/                    # Source JPEG images for Google Business Profile uploads
│   │   ├── blog/                   # Blog featured images & infographics
│   │   ├── logo/                   # Brand assets, clinic OG banner & favicon-48.webp
│   │   └── reviews/                # Raw review screenshots (blocked from public access)
│   └── downloads/
│       └── normal-tests-checklist.pdf
├── blog/
│   ├── index.html                   # Blog hub with Service Guides grid & 17 article cards
│   ├── TEMPLATE.html
│   ├── README.md
│   └── *.html                       # 17 doctor-reviewed articles
└── review/                          # noindex patient review helper (isolated from Search)
    ├── index.html
    ├── app.js
    └── README.md
```

## Shared Front-End Boundaries

- **Core Pages (`index.html`, `services/*/`, `location/*/`)**
  - Semantic HTML (`<a href="#main-content" class="skip-link">`, single `<nav aria-label="Main navigation">` `#site-nav-menu`, structured `MedicalClinic` / `Physician` / `BreadcrumbList` / `FAQPage` JSON-LD)
  - Include `/assets/css/tailwind-all.css?v=20261224`, `/assets/css/index.css?v=20261224`, and `/assets/js/index.js?v=20261224` (`defer`)
- **`assets/css/index.css`**
  - Brand tokens & buttons (`.gradient-bg`, `.btn-primary`, `.btn-accent`)
  - Accessible navigation & helpers (`.skip-link`, `.visually-hidden`, `.site-nav-list` transitioning from hamburger to horizontal inline at `1024px`)
  - Institutional clinical layout patterns (`.gov-panel`, `.gov-table-wrap`, `.gov-table`, `.gov-table-compact`, `.clinical-figure`, `.clinical-gallery-3`, `.service-prose`, `.callout-teal`, `.callout-amber`, `.callout-red`, `a.prose-link`)
  - Appointment confirmation & error states (`.apt-error-banner`, `.apt-confirm-box`, `.apt-btn-whatsapp`, `.apt-btn-secondary`)
- **`assets/js/index.js`**
  - Event delegation (`[data-book-modal]`, `[data-modal-close]`, `[data-mobile-menu-toggle]`, `[data-mobile-menu-close]`) plus global `openModal`, `closeModal`, `submitAppointment`, `toggleMobileMenu`, `closeMobileMenu`
  - Inline modal validation and post-submit desktop/mobile confirmation card (WhatsApp link + direct `tel:+919634274830` fallback + Clipboard copy with legacy `<textarea>` fallback)
  - UTM capture (`sessionStorage`) & GA4 conversion events (`appointment_modal_open`, `appointment_submit`, `call_click`, `whatsapp_click`, `directions_click`)

## Important Tailwind CSS Constraint

`/assets/css/tailwind-all.css` is a static pre-compiled file (no Node/Tailwind CLI build step runs on Netlify). Before using any new utility class in HTML, verify that it exists in `assets/css/tailwind-all.css` or define the class explicitly in `assets/css/index.css`.

## SEO and Deployment Boundaries

- `robots.txt`: Allows public crawling, points to `https://dr-ajay-agrawal.netlify.app/sitemap.xml`, and disallows `/docs/`, `/blog/TEMPLATE.html`, `/review/`, and `/assets/img/reviews/` so crawlers do not crawl `/review/` (paired with `rel="nofollow"` on the footer link, `<meta name="robots" content="noindex, nofollow">`, and HTTP `X-Robots-Tag: noindex, nofollow`).
- `sitemap.xml`: Lists all 25 canonical public URLs (homepage, 5 service pages, Aurangabad location page, blog index, and 17 blog articles).
- `_headers`: Serves `Cache-Control: public, max-age=3600, must-revalidate` for HTML/CSS/JS/XML/robots, `max-age=31536000, immutable` for `.webp` and `/assets/img/*`, and `X-Robots-Tag: noindex, nofollow` + `no-cache` on `/review/*`.
- `_redirects`: Enforces `https://www` → apex `301!`, forced `301!` redirects from extensionless blog URLs to canonical `.html` (required because Netlify Pretty URLs is OFF), legacy favicon consolidation, and `404!` blocks for `/docs/*`, `/Google%20Analytics%20Insights/*`, markdown files, `/*.py`, and `/assets/img/reviews/*`.

## Scaling Guidance

Core service and location hubs (`services/*/`, `location/doctor-aurangabad-mathura/`) are already split out cleanly. Before adding significantly more sections or pages in the future, consider extracting repeated headers/footers/modals into a minimal static include generator (such as Eleventy or a small Python partial compiler) while keeping static HTML/CSS/JS output intact.

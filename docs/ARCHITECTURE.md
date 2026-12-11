# Architecture Guide

This repository is a static website with modular front-end assets and section-based content.

## Goals

- Keep pages easy to edit as content grows
- Separate content (HTML) from behavior (JS) and styles (CSS)
- Keep folder names predictable and topic-based

## Current Structure

```text
.
├── _headers                         # Netlify response headers and cache rules
├── _redirects                       # Netlify canonical redirects and private-doc blocks
├── robots.txt                       # Crawl allow rules and sitemap pointer
├── sitemap.xml                      # Main XML sitemap for homepage and blog posts
├── 404.html                         # Custom static 404 page
├── google5c5b252759a6a7f1.html      # Google Search Console verification
├── index.html
├── README.md
├── docs/
│   ├── ARCHITECTURE.md
│   ├── EDITING-GUIDE.md
│   └── LOCAL-SEO-BRAND-STRATEGY.md
├── assets/
│   ├── css/
│   │   ├── tailwind-all.css        # Local Tailwind utilities for all pages
│   │   └── index.css               # Shared custom styles and focus rules
│   ├── js/
│   │   └── index.js                # Homepage interactions and GA4 conversion tracking
│   ├── img/
│   │   ├── home/                   # Homepage-specific images
│   │   ├── blog/                   # Blog thumbnails and post images
│   │   ├── logo/                   # Brand assets & favicon-48.webp
│   │   └── reviews/                # Raw review screenshots (archive/reference)
│   └── downloads/
│       └── normal-tests-checklist.pdf
├── blog/
│   ├── index.html
│   ├── TEMPLATE.html
│   └── *.html
└── review/
    ├── index.html
    ├── app.js
    └── README.md
```

## Homepage Asset Boundaries

- `index.html`
  - page sections, semantic markup, SEO metadata, schema
  - references `/assets/css/tailwind-all.css`, `/assets/css/index.css`, and `/assets/js/index.js`
- `assets/css/index.css`
  - reusable utility classes (`.btn-primary`, `.gradient-bg`, FAQ animation classes)
- `assets/js/index.js`
  - modal logic, WhatsApp appointment submission, tel-click analytics

## SEO and Deployment Boundaries

- `robots.txt`
  - allows crawl access and points crawlers to `https://dr-ajay-agrawal.netlify.app/sitemap.xml`
- `sitemap.xml`
  - lists homepage, blog index, and canonical blog post URLs
  - must stay valid XML; do not submit individual blog pages as sitemaps in Search Console
- `_headers`
  - controls Netlify cache/security headers
  - gives `/sitemap.xml` an explicit `application/xml` content type
- `_redirects`
  - redirects extensionless blog URLs to canonical `.html` URLs
- `docs/LOCAL-SEO-BRAND-STRATEGY.md`
  - operating plan for Google Business Profile, reviews, citations, service pages, and local brand identity

## Editing Rules

1. Put new reusable homepage styles in `assets/css/index.css` (not inline in `index.html`).
2. Put homepage JS behavior in `assets/js/index.js`.
3. Keep image assets in topic folders (`img/home`, `img/blog`, etc.).
4. Use lowercase kebab-case names for new files.
5. Prefer extending existing classes/components before creating new ad-hoc patterns.
6. Keep the public brand identity consistent: `Dr. Ajay Agrawal Clinic, Aurangabad, Mathura`.
7. When changing URLs, update `sitemap.xml`, `_redirects`, internal links, and canonical tags together.

## Scaling Guidance

If `index.html` grows too much, split by page before introducing a build system:

- `about/index.html`
- `services/index.html`
- `contact/index.html`
- `location/doctor-aurangabad-mathura/index.html`

At that stage, move shared layout chunks (header/footer) to a static include workflow (e.g., Eleventy) while preserving SEO-friendly output.

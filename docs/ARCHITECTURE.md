# Architecture Guide

This repository is a static website with modular front-end assets and section-based content.

## Goals

- Keep pages easy to edit as content grows
- Separate content (HTML) from behavior (JS) and styles (CSS)
- Keep folder names predictable and topic-based

## Current Structure

```text
.
├── index.html
├── README.md
├── docs/
│   ├── ARCHITECTURE.md
│   └── EDITING-GUIDE.md
├── assets/
│   ├── css/
│   │   └── index.css               # Homepage custom styles
│   ├── js/
│   │   └── index.js                # Homepage interactions and analytics hooks
│   ├── img/
│   │   ├── home/                   # Homepage-specific images
│   │   ├── blog/                   # Blog thumbnails and post images
│   │   ├── logo/                   # Brand assets
│   │   └── reviews/                # Raw review screenshots (archive/reference)
│   └── downloads/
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
  - Tailwind CDN + Tailwind theme config
- `assets/css/index.css`
  - reusable utility classes (`.btn-primary`, `.gradient-bg`, FAQ animation classes)
- `assets/js/index.js`
  - modal logic, WhatsApp appointment submission, tel-click analytics

## Editing Rules

1. Put new reusable homepage styles in `assets/css/index.css` (not inline in `index.html`).
2. Put homepage JS behavior in `assets/js/index.js`.
3. Keep image assets in topic folders (`img/home`, `img/blog`, etc.).
4. Use lowercase kebab-case names for new files.
5. Prefer extending existing classes/components before creating new ad-hoc patterns.

## Scaling Guidance

If `index.html` grows too much, split by page before introducing a build system:

- `about/index.html`
- `services/index.html`
- `contact/index.html`

At that stage, move shared layout chunks (header/footer) to a static include workflow (e.g., Eleventy) while preserving SEO-friendly output.

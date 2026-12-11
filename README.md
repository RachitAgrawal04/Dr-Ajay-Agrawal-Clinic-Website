# Dr. Ajay Agrawal Clinic Website

Static, SEO-focused website for Dr. Ajay Agrawal Clinic (Aurangabad, Mathura).

- Live: [https://dr-ajay-agrawal.netlify.app/](https://dr-ajay-agrawal.netlify.app/)
- Stack: static HTML + local compiled Tailwind CSS (`/assets/css/tailwind-all.css`) + modular CSS/JS

## What changed (repo organization)

The homepage is now modularized for long-term maintainability:

- Custom homepage CSS moved to `assets/css/index.css`
- Homepage JS behavior moved to `assets/js/index.js`
- Homepage hero image organized under responsive WebP files in `assets/img/home/`
- Removed legacy duplicate hero asset from `assets/img/`
- Architecture, editing, and local SEO strategy docs live under `docs/`

This reduces `index.html` complexity and makes future UI/behavior edits safer.

## Repository Structure

```text
.
├── _headers
├── _redirects
├── robots.txt
├── sitemap.xml
├── 404.html
├── google5c5b252759a6a7f1.html
├── index.html
├── README.md
├── docs/
│   ├── ARCHITECTURE.md
│   ├── EDITING-GUIDE.md
│   └── LOCAL-SEO-BRAND-STRATEGY.md
├── assets/
│   ├── css/
│   │   ├── tailwind-all.css
│   │   └── index.css
│   ├── js/
│   │   └── index.js
│   ├── img/
│   │   ├── home/
│   │   ├── blog/
│   │   ├── logo/
│   │   └── reviews/
│   └── downloads/
│       └── normal-tests-checklist.pdf
├── blog/
│   ├── index.html
│   ├── TEMPLATE.html
│   ├── README.md
│   └── *.html
└── review/
    ├── index.html
    ├── app.js
    └── README.md
```

## Page Ownership

- `index.html`: content sections, semantic structure, SEO/meta/schema
- `assets/css/index.css`: homepage visual system and component classes
- `assets/js/index.js`: modal behavior, appointment WhatsApp handoff, tel-click analytics
- `sitemap.xml` and `robots.txt`: crawl discovery for Google
- `_headers` and `_redirects`: Netlify headers, cache rules, XML sitemap header, and canonical URL redirects

## Local Preview

Use any static server so root-relative links work correctly:

```bash
python -m http.server 5500
```

Then open `http://localhost:5500`.

## Content Operations

### Update Homepage Content

Edit `index.html` for:

- copy/text changes
- contact/address/hours
- SEO/meta/schema values

### Update Homepage Styles or Interactions

- Styles: `assets/css/index.css`
- JS logic: `assets/js/index.js`

### Add Blog Posts

Follow `blog/README.md`:

1. Create post from template
2. Add card in `blog/index.html`
3. Add URL in `sitemap.xml`

### Local SEO / Brand Work

Follow `docs/LOCAL-SEO-BRAND-STRATEGY.md` for:

- Google Business Profile priorities
- consistent clinic naming and NAP
- review prompts
- service/location page roadmap
- citation and off-site presence checklist

## Quality Checklist (before deploy)

- [ ] No missing image/script/style references
- [ ] Modal opens/closes and submits correctly
- [ ] FAQ expands/collapses smoothly
- [ ] Mobile layout remains clean for hero, CTA, footer
- [ ] `sitemap.xml` parses as XML and only the root sitemap is submitted in Search Console
- [ ] Extensionless blog URLs redirect to canonical `.html` URLs through `_redirects`
- [ ] `index.html`, `assets/css/index.css`, `assets/js/index.js` have no new errors

## Related Documentation

- Architecture: `docs/ARCHITECTURE.md`
- Editing workflow: `docs/EDITING-GUIDE.md`
- Local SEO and brand strategy: `docs/LOCAL-SEO-BRAND-STRATEGY.md`
- Blog publishing: `blog/README.md`
- Review tool pipeline: `review/README.md`

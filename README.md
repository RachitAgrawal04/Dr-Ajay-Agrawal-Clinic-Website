# Dr. Ajay Agrawal Clinic Website

Static, SEO-focused website for Dr. Ajay Agrawal Clinic (Aurangabad, Mathura).

- Live: [https://dr-ajay-agrawal.netlify.app/](https://dr-ajay-agrawal.netlify.app/)
- Stack: static HTML + Tailwind CDN + modular CSS/JS

## What changed (repo organization)

The homepage is now modularized for long-term maintainability:

- Custom homepage CSS moved to `assets/css/index.css`
- Homepage JS behavior moved to `assets/js/index.js`
- Homepage hero image organized under `assets/img/home/hero-clinic.png`
- Removed legacy duplicate hero asset from `assets/img/`
- Architecture and editing docs added under `docs/`

This reduces `index.html` complexity and makes future UI/behavior edits safer.

## Repository Structure

```text
.
├── index.html
├── README.md
├── docs/
│   ├── ARCHITECTURE.md
│   └── EDITING-GUIDE.md
├── assets/
│   ├── css/
│   │   └── index.css
│   ├── js/
│   │   └── index.js
│   ├── img/
│   │   ├── home/
│   │   ├── blog/
│   │   ├── logo/
│   │   └── reviews/
│   └── downloads/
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

## Quality Checklist (before deploy)

- [ ] No missing image/script/style references
- [ ] Modal opens/closes and submits correctly
- [ ] FAQ expands/collapses smoothly
- [ ] Mobile layout remains clean for hero, CTA, footer
- [ ] `index.html`, `assets/css/index.css`, `assets/js/index.js` have no new errors

## Related Documentation

- Architecture: `docs/ARCHITECTURE.md`
- Editing workflow: `docs/EDITING-GUIDE.md`
- Blog publishing: `blog/README.md`
- Review tool pipeline: `review/README.md`

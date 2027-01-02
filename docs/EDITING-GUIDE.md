# Editing Guide

Practical checklist for safe content, SEO, and UI updates across `index.html`, `/services/*/`, `/location/*/`, `/blog/`, and `/review/`.

## Before Editing

- Confirm whether the change belongs on `index.html`, a `/services/*/` or `/location/*/` hub, `/blog/`, or `/review/`
- Verify any Tailwind utility class exists in `/assets/css/tailwind-all.css` before using it (no Tailwind JIT compiler runs on deploy); otherwise add styles to `/assets/css/index.css`
- Keep medical claims factual, guideline-aligned, and conservative (never fabricate registration numbers, college names, or unverified clinic equipment)
- Preserve the core entity identity: `Dr. Ajay Agrawal Clinic, Main Market, in front of Kela Devi Temple, Aurangabad, Mathura 281006`, phone `+91 9634274830`

## Core Page & Service Hub Changes

### Content & Semantics

- Keep exactly one `<h1>` per page, with `<h2>`/`<h3>` tags free of decorative emojis (place any icon outside heading tags inside `<span aria-hidden="true">`)
- Use `.gov-table-wrap` (`tabindex="0"`, `role="region"`, `aria-labelledby`), `.gov-table` / `.gov-table-compact`, `<caption>`, and `scope="col"`/`"row"` on `<th>` for clinical tables
- Match image `width` and `height` HTML attributes to actual `.webp` pixel dimensions
- Preserve consistent winter (`Mon–Sat 9–2 & 4–6 PM · Sun 9–2 PM`) and summer (`Mon–Sat 9–2 & 5–8 PM · Sun 9–1 PM`) OPD timings
- Keep Google Maps external links using `place_id:ChIJ09YTLztxczkRP4O_cwlm0Gs`, keep `<iframe>` embeds querying the verified full clinic address (`Dr. Ajay Agrawal Clinic, Main Market, Aurangabad, Mathura, Uttar Pradesh 281006` + `z=16&output=embed`, since legacy keyless `output=embed` does not geocode raw `place_id:`), and keep `tel:+919634274830` links standardized

### Styles & Cache-Busting

- Edit shared custom styles in `assets/css/index.css` (do not re-introduce inline style overrides on `index.html`, `/services/*/`, or `/location/*/`)
- Keep `.prose-link` written as `a.prose-link` cleanly after `a:not(.hover\:underline)` so inline underlines are preserved
- When updating `assets/css/index.css` or `assets/js/index.js`, bump `?v=YYYYMMDD` query strings across all HTML templates so cached visitors fetch the latest file within 1 hour

### Behavior

- Edit shared interactive behavior in `assets/js/index.js`
- Keep `openModal`, `closeModal`, `submitAppointment`, `toggleMobileMenu`, and `closeMobileMenu` working alongside declarative `data-book-modal`, `data-modal-close`, `data-mobile-menu-toggle`, and `data-mobile-menu-close` hooks
- Keep `#site-nav-menu` as a single semantic `<nav aria-label="Main navigation">` (do not duplicate desktop and mobile nav link lists in the DOM)

## Blog Changes

- Follow `blog/README.md`
- Use `.webp` featured images for `og:image` and `twitter:image` (avoid `.svg` social preview cards)
- Wrap published and medically reviewed dates in `<time datetime="YYYY-MM-DD">` and link every article to relevant `/services/*/` or `/location/*/` pages
- Add new canonical blog URLs to `sitemap.xml` and add forced `301!` extensionless redirects in `_redirects`

## SEO / Deployment Files

- `sitemap.xml`: update `<lastmod>` when pages are meaningfully updated; validate XML before deploy
- `robots.txt`: keep pointing to `https://dr-ajay-agrawal.netlify.app/sitemap.xml`; disallow `/review/` (alongside `/docs/`, `/blog/TEMPLATE.html`, and `/assets/img/reviews/`) and keep `rel="nofollow"` on the footer `/review/` link
- `_headers`: maintain `max-age=3600, must-revalidate` on HTML/CSS/JS, `immutable` on images, and `X-Robots-Tag: noindex, nofollow` on `/review/*`
- `_redirects`: always use forced `301!` for blog extensionless → `.html` redirects (`404!` for non-public docs/scripts)
- Search Console: submit only `https://dr-ajay-agrawal.netlify.app/sitemap.xml`, not individual blog pages

## Quality Checklist

- [ ] No broken local assets, image dimensions, `#fragment` links, or `tel:+919634274830` links
- [ ] All `<script type="application/ld+json">` blocks parse as valid JSON and match visible FAQs/addresses/hours
- [ ] Accessible `<nav aria-label="...">` landmarks and keyboard focus states work cleanly
- [ ] Modal validates inline, preserves WhatsApp + Call fallback confirmation, and closes via button/Escape/backdrop
- [ ] Hero, nav, gallery, and `.gov-table-wrap` layouts work cleanly on mobile (`390px`), tablet (`768px`), and desktop (`1280px+`)
- [ ] `sitemap.xml` parses as XML with updated `<lastmod>` dates and `301!` rules in `_redirects`

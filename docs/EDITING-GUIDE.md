# Editing Guide

Practical checklist for safe content and UI updates.

## Before Editing

- Confirm whether change is homepage (`index.html`) or blog/review pages
- Reuse existing color tokens (`primary-*`, `accent-*`) and utility classes
- Keep medical claims factual and patient-friendly
- Preserve the core local identity: `Dr. Ajay Agrawal Clinic, Aurangabad, Mathura, near Kela Devi Temple`

## Homepage Changes

### Content

- Update section copy directly in `index.html`
- Keep headings short and clear
- Maintain Hindi copy quality when editing bilingual sections
- Keep the homepage, schema, meta title, and visible hero copy aligned around the same clinic identity

### Styles

- Edit `assets/css/index.css`
- Avoid inline style blocks in `index.html`
- Test mobile spacing for sections you changed

### Behavior

- Edit `assets/js/index.js`
- Keep `openModal`, `closeModal`, and `submitAppointment` globally available because HTML uses inline handlers

## Blog Changes

- Follow `blog/README.md`
- Use realistic, consistent thumbnail style
- Keep canonical, OG/Twitter, and JSON-LD updated per post
- Add new canonical blog URLs to `sitemap.xml`
- Add extensionless-to-`.html` redirects in `_redirects` when new blog posts are published

## SEO / Deployment Files

- `sitemap.xml`: update when adding/removing public pages; validate it as XML before deploy
- `robots.txt`: keep pointing to the root sitemap
- `_headers`: update only for intentional cache/security/content-type changes
- `_redirects`: keep canonical redirects here, especially for blog URLs
- Search Console: submit only `https://dr-ajay-agrawal.netlify.app/sitemap.xml`, not individual blog pages

## Local SEO Changes

- Follow `docs/LOCAL-SEO-BRAND-STRATEGY.md` before changing clinic positioning
- Keep name, address, phone, hours, and Google Maps links consistent across homepage, schema, GBP, and citations
- Prefer specific Mathura/Aurangabad service pages over keyword stuffing the homepage

## Quality Checklist

- [ ] No broken links (`tel:`, blog URLs, map links)
- [ ] All changed images load correctly
- [ ] FAQ accordion and modal still work
- [ ] Hero and CTA remain prominent on mobile
- [ ] Schema still describes the same clinic, doctor, address, phone, and map place
- [ ] Sitemap parses as XML
- [ ] New public URLs are in sitemap and redirects are updated where needed
- [ ] No new diagnostics in `index.html`, `assets/css/index.css`, `assets/js/index.js`

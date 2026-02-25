# Dr. Ajay Agrawal Clinic Website

Static, SEO-focused website for **Dr. Ajay Agrawal Clinic (Aurangabad, Mathura, India)**.

- Live site: [https://dr-ajay-agrawal.netlify.app/](https://dr-ajay-agrawal.netlify.app/)
- Purpose: present clinic information, services, reviews, contact/location, and publish health blog articles.

This repository is intentionally simple: **pure HTML + CDN CSS** with a small amount of vanilla JavaScript for UI + analytics event tracking.

---

## What’s in this repo (high-level)

### Main website (homepage)

The homepage is a single-page layout in `index.html`:

- Hero + primary CTA (“Schedule an Appointment”)
- Services grid
- Conditions Treated section (condition-specific SEO)
- “Why patients choose Dr Ajay Agrawal” trust section
- Dedicated Hindi local SEO block (`lang="hi"`)
- About section
- Patient reviews (embedded screenshots)
- Expanded FAQ section (real patient questions + FAQ schema)
- Contact section with:
  - address, phone, email
  - seasonal opening hours (Summer/Winter)
  - Google Map embed
  - Google “View / Directions / Reviews” links
- Appointment modal (UI only)

### Blog

The `blog/` folder contains:

- A blog listing page (`blog/index.html`)
- Individual blog posts (HTML files)
- Blog publishing workflow (`blog/README.md`)

Blog posts include:

- Strong on-page structure (H1, sections)
- A Hindi summary block (`lang="hi"`)
- Quick Summary block + practical CTA section
- Local assets in `assets/img/blog/` (`.webp` and lightweight `.svg` featured images)

### Smart Google Review Generator (`/review`)

An internal tool at `/review` that helps patients post ready-made Google reviews:

- **100 SEO-rich seed reviews** across 6 categories (Trust, Quick Recovery, Behavior, Expertise, Preventive Care, General)
- **Firestore backend** stores reviews with a 30-day cooldown system
- **Smart rotation**: each page load shows 3 random reviews (different categories preferred); once a review is copied, it enters a 30-day cooldown before being shown again
- **One-tap flow**: patient taps "Copy & Review", text is copied to clipboard, Google review page opens in a new tab
- **Admin console commands** available on `/review/` (run in browser DevTools Console):
  - `await _seedDatabase()` → seed/overwrite all 100 reviews
  - `await _seedMissingReviews()` → add only missing review IDs
  - `await _reviewStats()` → show total/available/on-cooldown counts
  - `await _resetReview('rev_005')` → reset one review cooldown
  - `await _resetAllCooldowns()` → reset all cooldowns
- Protected by Firestore security rules (read-only in production, timestamp-only updates allowed)
- See `review/README.md` for full pipeline documentation

---

## Tech stack

- **HTML**: static pages (no build step)
- **Tailwind CSS (CDN)**: [https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css](https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css)
- **Google Fonts**: Inter
- **Vanilla JavaScript**:
  - open/close appointment modal
  - Google Analytics events for call clicks + appointment interactions
- **SEO files**:
  - `robots.txt`
  - `sitemap.xml`
  - `google5c5b252759a6a7f1.html` (Google Search Console verification)

---

## Repository structure

```text
.
├── index.html                  # Main homepage
├── robots.txt                  # SEO crawling directives
├── sitemap.xml                 # XML sitemap for search engines
├── _headers                    # Netlify headers config
├── google5c5b252759a6a7f1.html # Google Search Console verification
├── README.md                   # This file
├── assets/
│   └── img/
│       ├── logo/               # Branding assets
│       ├── reviews/            # Patient review screenshots
│       └── blog/               # Blog post images
├── blog/
│   ├── index.html              # Blog listing page
│   ├── TEMPLATE.html           # Template for new blog posts
│   ├── README.md               # Blog publishing workflow
│   └── *.html                  # Individual blog posts
└── review/
    ├── index.html              # Review generator page (internal tool)
  ├── app.js                  # Review logic + 100 seed reviews + console helpers
    └── README.md               # Review system documentation
```

---

## Features (detailed)

### UI/UX

- Mobile-first responsive layout (Tailwind utility classes)
- Clear primary CTAs: call button + appointment request button
- Structured content sections with anchor navigation (`#services`, `#about`, `#testimonials`, `#contact`)
- Blog section with cards and featured images

### Performance-aware touches

- Uses modern **WebP images** for blog thumbnails and review images
- Uses `loading="lazy"` for review images and the map iframe
- Loads CSS via `media="print"` + `onload` trick on the homepage to reduce render-blocking impact

### SEO (strong baseline)

Homepage and blog pages include:

- `canonical` URLs
- Open Graph + Twitter meta
- Descriptions + keywords
- `robots` meta (`index, follow, max-image-preview:large`)

Site-wide SEO files:

- `robots.txt` referencing `sitemap.xml`
- `sitemap.xml` listing main page + blog pages with `lastmod`, `changefreq`, `priority`

### Recent SEO/content upgrades (2026-02-25)

- Homepage upgraded with condition-targeted sections and bilingual (English + Hindi) local intent content
- FAQ schema expanded to real clinic questions (walk-in, what to bring, payments, consultation time, etc.)
- Two trending blog posts added:
  - `blog/diabetes-sugar-control-tips-home.html`
  - `blog/monsoon-diseases-prevention-mathura.html`
- Older blog posts refreshed for consistency:
  - updated social image metadata (post image instead of logo on older templates)
  - upgraded Hindi summary styling
  - normalized footer year and shared structure cues

### Structured data (Schema.org)

Homepage includes multiple JSON-LD schemas:

- `MedicalClinic`
- `WebSite`
- `FAQPage`

Blog pages include:

- `Blog` schema on `blog/index.html`
- `BlogPosting` schema on each post

### Analytics

- Google Analytics (gtag) installed on the homepage
- Custom events:
  - `call_click`
  - `appointment_open`
  - `appointment_submit`

---

## Local development

This is a static site. You can preview it in any of these ways:

### Option A: simplest

Open `index.html` in your browser.

### Option B: recommended (local HTTP server)

Using VS Code “Live Server” extension, or any local server, so that root-relative links like `/blog/` behave exactly like production.

---

## Deployment

### Netlify (current hosting)

This site is already deployed on Netlify.

Typical deployment options:

- Drag-and-drop the repository folder into Netlify
- Or connect GitHub repo → automatic deploy on push

### GitHub Pages

Because this is static HTML, GitHub Pages also works:

1. Push this repo to GitHub
2. Settings → Pages → Deploy from branch
3. Choose `main` and `/ (root)`

---

## Content & maintenance guide

### Update clinic details (homepage)

Edit `index.html` to change:

- phone number / CTA buttons (`tel:` links)
- address, hours, email
- Google Maps embed query
- Schema values (clinic name, geo, opening hours)

### Add a new blog post

Follow `blog/README.md`. In short:

1. Copy an existing post file and update the content
2. Add the new card to `blog/index.html`
3. Add the URL to `sitemap.xml` and refresh `lastmod`

---

## Strengths (what this site already does well)

- **Great “static-first” reliability**: no servers, no databases, minimal moving parts.
- **Strong SEO fundamentals**: canonicals, OpenGraph/Twitter tags, sitemap + robots, and rich structured data.
- **Good local intent signals**: address, phone, map, opening hours, and `MedicalClinic` schema.
- **Clear conversion path**: “Call Now” + appointment modal entry.
- **Blog content system**: consistent templates + Hindi summaries + images in `assets/`.
- **Reasonable performance choices**: WebP images + lazy-loading + lightweight JS.

---

## Weaknesses (what’s missing / what can break)


### 1) The appointment form is UI-only (no backend)

In `index.html`, the appointment modal form has no action endpoint and no JavaScript handler to send data.

Impact:

- Users can fill the form, but requests are **not delivered anywhere**.
- No success/error state, no confirmation message, no spam protection.

### 2) Manual content sync can drift

Because this is a static repo, each new article needs manual updates in multiple places:

- `blog/index.html` (new card + blog schema)
- `sitemap.xml`
- `README.md` / docs when structure or content inventory changes

Impact:

- Pages can exist in the repo but be missing in index docs/metadata if one update is skipped
- Search and content discoverability can lag behind published files

### 4) Tailwind via CDN (no build pipeline)

Using the Tailwind CDN is convenient, but it’s not “award-winning” engineering.

Impact:

- Larger CSS payload than necessary (no purging)
- Harder to enforce consistent design tokens at scale
- No automated minification / bundling / hashing

### 5) Accessibility gaps around the modal

The appointment modal is visually fine, but it lacks accessibility behaviors expected in production UI:

- no focus trap
- no ESC key close
- no ARIA `role="dialog"` + `aria-modal="true"`
- focus doesn’t return to the triggering button

### 6) Missing “trust & compliance” pages

For a medical/clinic website, visitors and platforms expect certain pages/policies:

- Privacy policy (especially with Google Analytics)
- Disclaimer (“not medical advice” for blog)
- Terms (optional but professional)
- Cookie notice (jurisdiction-dependent)

### 7) Content completeness

The site is clear, but professional clinic sites often add:

- Doctor profile page (credentials, registrations, experience, affiliations)
- Services detail pages (each service gets its own SEO-targeted page)
- Photos of clinic, facilities, staff (with consent)
- Pricing/fees guidance (even a range)
- Emergency instructions and “when to seek urgent care” on the homepage

### 8) SEO growth opportunities

Even with a strong baseline, there are gaps:

- No separate location pages (nearby areas / neighborhoods)
- No “FAQ by service” pages
- Blog doesn’t expose RSS feed
- Sitemap `lastmod` requires manual updates

---

## Known limitations / assumptions

- This repo is a **static** website: there is no server-side appointment booking system.
- Blog content is static HTML and must be manually added to index + sitemap.

---

## License / content ownership

This project is intended for educational use only.

- Website code: can be reused for this clinic/site.
- Clinic name, logos, and review screenshots: belong to Dr. Ajay Agrawal and should not be reused without permission.

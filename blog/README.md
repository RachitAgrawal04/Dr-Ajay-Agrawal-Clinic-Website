# Blog Publishing Workflow

Quick guide for adding blog posts to Dr. Ajay Agrawal Clinic website.

---

## Adding a New Blog Post

### Step 1: Create the Post

1. Copy `TEMPLATE.html` → `your-post-slug.html`
2. Use lowercase slugs with hyphens (e.g., `diabetes-management-tips.html`)

### Step 2: Update Placeholders

Replace all `[PLACEHOLDER]` values in the template:

- `[ARTICLE_TITLE]`: Diabetes Management Tips for Daily Life
- `[SLUG]`: diabetes-management-tips
- `[META_DESCRIPTION]`: Practical tips for managing diabetes... (150-160 chars)
- `[IMAGE_NAME]`: diabetes-management (without .webp)
- `[YYYY-MM-DD]`: 2026-12-14
- `[DISPLAY_DATE]`: 14 Dec 2026
- `[READ_TIME]`: 8
- `[CATEGORY]`: Thyroid & Hormones
- `[FAQ_QUESTION_1]` / `[FAQ_ANSWER_1]`: Synced 1:1 between FAQPage JSON-LD and the visible `<details>` FAQ section

### Step 3: Add Featured Image

1. Create/get image (1200x630 recommended)
2. Prefer realistic medical-style thumbnails in WebP (or high-quality PNG)
3. Save to `/assets/img/blog/[IMAGE_NAME].webp` (preferred) or `/assets/img/blog/[IMAGE_NAME].png`
4. Keep a consistent visual style across all blog cards
5. Keep file size under 150KB for performance
6. **Include Dr. Ajay Agrawal Clinic branding** on featured images and infographics

### Step 4: Write Content

- **Intro**: 2-3 sentences hook
- **Quick Summary box**: 4-6 key points (practical + action-oriented)
- **Hindi summary**: ~50 words (use Google Translate + review)
- **Main sections**: Use H2 for each section
- **CTA section**: Customize for the topic (Call + Message + Directions)
- **One trust/safety block**: warning signs, checklist, or myth-vs-fact

### Step 5: Update Blog Index

Add a card to `blog/index.html`:

```html
<article class="bg-white rounded-xl shadow border overflow-hidden card-hover flex flex-col">
  <a href="/blog/[SLUG].html">
    <img src="/assets/img/blog/[IMAGE_NAME].webp" alt="[IMAGE_ALT]" width="1200" height="675" class="w-full" loading="lazy" />
  </a>
  <div class="p-5 flex-1 flex flex-col">
    <a href="/blog/[SLUG].html">
      <h2 class="text-lg font-semibold">[TITLE]</h2>
    </a>
    <p class="text-sm text-gray-600 mt-1 flex-1">[EXCERPT]</p>
    <div class="text-xs text-gray-500 mt-3">By Dr. Ajay Agrawal • <time datetime="[YYYY-MM-DD]">[DISPLAY_DATE]</time> • [READ_TIME] min read</div>
  </div>
</article>
```

Also add a matching `BlogPosting` item in the JSON-LD `blogPost` array inside `blog/index.html`.

### Step 6: Update Sitemap

Add to `/sitemap.xml`:

```xml
<url>
  <loc>https://dr-ajay-agrawal.netlify.app/blog/[SLUG].html</loc>
  <lastmod>[YYYY-MM-DD]</lastmod>
  <changefreq>monthly</changefreq>
  <priority>0.8</priority>
</url>
```

### Step 7: Update Redirects

Add a forced extensionless redirect (`301!`) to `/_redirects` so shared or mistyped URLs consolidate to the canonical `.html` page without Netlify shadow-matching returning `200 OK` on both URLs:

```text
/blog/[SLUG] /blog/[SLUG].html 301!
```

### Step 8: Deploy

1. Commit changes
2. Push to main branch
3. Netlify auto-deploys

### Step 9: Post-Deploy

- [ ] Verify page loads correctly
- [ ] Test schema with [Rich Results Test](https://search.google.com/test/rich-results)
- [ ] Confirm `https://dr-ajay-agrawal.netlify.app/sitemap.xml` is the only submitted sitemap in Search Console

---

## Schema & E-E-A-T Checklist

Each blog post should have:

- [x] `BlogPosting` schema with `datePublished`, `dateModified`, `author` (`jobTitle`, `url`), and `reviewedBy`
- [x] `BreadcrumbList` schema + `<nav aria-label="Main navigation">` & `<nav aria-label="Breadcrumb">`
- [x] `FAQPage` schema (synced cleanly when FAQs exist)
- [x] Published & medically reviewed `<time datetime="YYYY-MM-DD">` elements
- [x] Zero decorative emojis inside `<h2>` / `<h3>` heading tags
- [x] Canonical URL + `.webp` `og:image` and `twitter:image` (never `.svg`)
- [x] CSS/JS `?v=` cache-buster + GA4 tracking (`G-GCW1S18B87`) + `/assets/js/index.js` (`defer`)
- [x] Favicon pointing to `/assets/img/logo/favicon-48.webp`
- [x] `.callout-teal` + footer links to `/services/*/` and `/location/*/` hub pages

---

## Image Guidelines

- Format: WebP preferred (PNG acceptable)
- Dimensions: 1200×630 (16:9)
- Max size: 150KB
- Alt text: descriptive, keyword-rich
- **Branding: Include "Dr. Ajay Agrawal Clinic" on featured images and infographics**

---

## Content Guidelines

- **Length**: 800-1500 words ideal
- **Reading level**: 8th grade (accessible)
- **Hindi summary**: Always include
- **CTAs**: Call button + Message button
- **Related posts**: Link 2-3 other articles
- **Local SEO terms**: Include natural Mathura + Hindi query variations where relevant

---

## Blog Content Quality Framework

Every blog post must achieve these quality pillars:

### 1. Practical Value
- Include **actionable steps** the reader can do today (action boxes with ✅)
- Provide cost estimates, dosages, timelines — real numbers, not vague advice
- Include checklists, meal plans, or self-assessment tools

### 2. Relatable Framing
- Open with a **scenario the reader recognizes** ("You're brushing your hair and counting strands...")
- Use second-person ("you") to speak directly to the reader
- Reference Indian-specific context (chai, dal, Mathura, typical Indian diet)

### 3. Searchability & E-E-A-T
- Use **symptom-based titles** that match real Google queries ("Why is my hair falling out?" not "Hair loss overview")
- Include primary keywords in: title, H1, meta description, first paragraph, and H2s
- Use long-tail keywords naturally in body text across **Mathura & the Brij region** (avoid competing for generic pan-India topics unrelated to the clinic)
- Add **FAQPage schema** for FAQ-rich posts (enables Google rich results)
- Wrap published and medically reviewed dates in `<time datetime="YYYY-MM-DD">` and keep headings (`<h2>`, `<h3>`) free of decorative emojis
- Link every post (via a `.callout-teal` box and footer links) to relevant `/services/*/` or `/location/*/` landing pages

### 4. Engagement Hooks
- **Strong headline**: Specific, benefit-oriented, curiosity-driven
- **Relatable anecdotes**: Real patient stories (anonymized) in case-box format
- **Clear subheadings**: Every H2 should be scannable and meaningful
- **Myth-busting sections**: Call out common misconceptions with ❌/✅ formatting

### 5. Strong Storytelling
- Include at least one **case study** per blog (real patient scenario, anonymized)
- Use the doctor's **personal voice** in a dedicated "Note from the doctor" section
- Build narrative arc: Problem → Understanding → Solution → Action

### 6. Value-Driven Content
- Every section must answer: "What should I do with this information?"
- Include **doctor's verdict** on popular remedies, supplements, and treatments
- Provide **comparison tables** (Normal vs. Abnormal, Myth vs. Fact, Treatment A vs. B)

### 7. Easy-to-Scan Structure
- **Visual hierarchy**: H1 → H2 → H3, no jumps
- **Styled callout boxes**: insight-box (💡), action-box (✅), redflag-box (🚨), myth-box (❌/✅)
- **Tables** for data-dense content (nutrient tables, test panels, treatment comparisons)
- **Interactive checklists** for self-assessment
- **Infographics/images** to break up text

### 8. Consistency & SEO Optimization
- Use the **same design system** across all posts (Merriweather serif for H2/H3, Inter for body)
- Consistent **brand colors**: brand-600 (#2563eb), brand-700 (#1d4ed8), brand-800 (#1e40af)
- Every post has: Quick Summary → Hindi Summary → Main Content → FAQs → CTA → Author → Social Share → Related Posts
- Cross-link within blog cluster (e.g., hairfall posts link to each other + stress/nutrition posts)

---

## Content Cluster Strategy

### Hair Health Cluster (Added: March 2026)

A **topic cluster** of 3 interlinked blogs targeting the high-volume "hair fall" search space:

| # | Blog | Slug | Search Intent | Key Assets |
|---|------|------|---------------|------------|
| 1 | Why Is My Hair Falling Out? 8 Causes | `hairfall-causes-young-adults-india` | Informational (WHY) | Hair cycle diagram, nutrient table, self-check |
| 2 | The Hair Fall Diet: What to Eat & Avoid | `hairfall-diet-home-remedies-india` | Actionable (HOW) | Meal plan, nutrient infographic, remedy fact-check |
| 3 | When Should You See a Doctor? | `hairfall-when-to-see-doctor-treatment` | Navigational (WHAT NEXT) | Test panel table, treatment comparison, consultation timeline |

**Cluster strategy:**
- Each blog links to the other two hairfall blogs + 2 existing relevant blogs
- Targets different stages of the patient journey: Awareness → Action → Decision
- Combined keyword coverage: 50+ primary and long-tail keywords
- All images branded with "Dr. Ajay Agrawal Clinic"

**Generated assets for this cluster:**
- `hairfall-causes-symptoms.webp` - Featured image: Young man examining hair
- `hairfall-diet-remedies.webp` - Featured image: Hair-healthy Indian foods
- `hairfall-when-to-see-doctor.webp` - Featured image: Doctor consultation
- `hair-growth-cycle-diagram.webp` - Infographic: Hair growth cycle phases
- `hairfall-warning-signs.webp` - Infographic: Warning signs of abnormal hair fall
- `hairfall-nutrients-foods.webp` - Infographic: Essential nutrients with food sources

### Existing Clusters

| Cluster | Posts |
|---------|-------|
| Patient Education | Normal Tests, Blood Test Results, Awkward Questions |
| Preventive Care | Annual Checkups, Health Tech Tools |
| Lifestyle | Stress Management, Adolescent Mental Health |
| Seasonal | Monsoon Diseases, Diabetes Control |

---

## Blog Inventory (17 Published Articles)

| # | Title | Slug | Published | Category |
|---|-------|------|-----------|----------|
| 1 | The One Gift Your Parents Won’t Ask For This Christmas | `christmas-gift-parents-health-mathura` | 2026-12-14 | Family & Preventive Care |
| 2 | Always Tired, Gaining Weight & Losing Hair? Why Thyroid Hides | `why-thyroid-hides-as-weakness-mathura` | 2026-12-14 | Thyroid & Hormones |
| 3 | Winter Cough in Mathura: Smog, Infection, or Doctor Visit? | `winter-cough-smog-infection-mathura` | 2026-12-11 | Winter Health |
| 4 | Monsoon Fever Self-Medication Risk | `monsoon-self-medication-danger` | 2026-08-07 | Monsoon Health |
| 5 | Typhoid Is Back in Mathura | `typhoid-monsoon-mathura-families` | 2026-08-07 | Monsoon Health |
| 6 | Why Is My Hair Falling Out? 8 Causes | `hairfall-causes-young-adults-india` | 2026-03-01 | Hair Health |
| 7 | The Hair Fall Diet: What to Eat & Avoid | `hairfall-diet-home-remedies-india` | 2026-03-01 | Hair Health |
| 8 | Hair Fall: When Should You See a Doctor? | `hairfall-when-to-see-doctor-treatment` | 2026-03-01 | Hair Health |
| 9 | 10 Tips to Control Sugar (Diabetes) at Home | `diabetes-sugar-control-tips-home` | 2026-02-25 | Diabetes Care |
| 10 | Monsoon Diseases Prevention in Mathura | `monsoon-diseases-prevention-mathura` | 2026-02-25 | Seasonal |
| 11 | Why You Still Feel Unwell After Normal Tests | `why-you-still-feel-unwell-normal-tests` | 2026-01-12 | Patient Education |
| 12 | 5 Medical Questions You're Too Afraid to Ask | `awkward-medical-questions-to-ask-doctor` | 2026-01-12 | Patient Education |
| 13 | Health Tech Tools for Patients 2026 | `health-tech-tools-for-patients-2026` | 2026-01-12 | Health Tech |
| 14 | How to Read Blood Test Results | `how-to-read-blood-test-results` | 2026-01-12 | Patient Education |
| 15 | Preventive Health Checkups: Annual Checklist | `preventive-health-checkups-annual` | 2025-09-27 | Preventive Care |
| 16 | Stress Management for Working Professionals | `stress-management-working-professionals` | 2025-09-27 | Lifestyle |
| 17 | Adolescent Mental Health: Early Warning Signs | `adolescent-mental-health-early-warning-signs` | 2025-09-27 | Mental Health |

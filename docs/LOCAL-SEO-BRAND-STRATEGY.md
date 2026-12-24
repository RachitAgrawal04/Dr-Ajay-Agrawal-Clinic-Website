# Local SEO and Brand Strategy

Goal: make "Dr. Ajay Agrawal Clinic, Aurangabad, Mathura" the clearest local entity for searches like doctor in Mathura, physician in Mathura, general physician near me, diabetes doctor Mathura, BP doctor Mathura, and clinic near Kela Devi Temple.

Google local visibility cannot be guaranteed, and it cannot be bought directly. The practical strategy is to improve three signals together:

- Relevance: Google clearly understands what the clinic treats and where it is.
- Distance: the listing is accurate for Aurangabad, Mathura searchers.
- Prominence: the clinic is mentioned, reviewed, linked, and trusted across the web.

## Brand Identity

Use one primary identity everywhere:

**Dr. Ajay Agrawal Clinic, Aurangabad, Mathura**

Use this local disambiguator wherever space allows:

**Near Kela Devi Temple, Main Market, Aurangabad, Mathura**

Use these supporting phrases naturally:

- MD Physician in Aurangabad, Mathura
- General Medicine clinic in Mathura
- Family physician in Aurangabad, Mathura
- Diabetes, BP, thyroid, fever and infection care

Avoid switching between many brand names. Do not use "Agarwal" unless it is intentionally included as a typo variant in content or Search Console keyword analysis. The public brand should remain "Agrawal".

## Google Business Profile Priorities

1. Confirm the business name exactly matches the real-world signage and documents.
2. Confirm primary category is the most accurate medical category available, likely "Doctor" or "General practitioner" depending on GBP options.
3. Add secondary categories only if they are accurate.
4. Fill services with specific patient search terms:
   - General physician consultation
   - Diabetes treatment
   - Hypertension/BP treatment
   - Thyroid treatment
   - Fever, dengue, malaria and typhoid care
   - Preventive health checkups
5. Add clinic photos monthly:
   - front signage
   - entrance from road/market
   - reception/waiting area
   - consultation room
   - doctor photo
   - nearby landmark context
6. Publish one GBP post per week:
   - seasonal health tip
   - clinic hours reminder
   - blog article summary
   - fever/diabetes/BP awareness post
7. Reply to every review with a short, specific, privacy-safe response.

## Review Strategy

Reviews are a major local prominence signal. Ask genuine patients after successful visits, but never offer discounts or rewards for reviews. Avoid urging patients to copy-paste scripted sentences verbatim, as automated spam filters increasingly flag repetitive wording—encourage patients to write naturally in their own words.

Natural details to encourage patients to mention if true:

- What they visited for (such as diabetes, BP, fever, thyroid, cough, or general checkup)
- Which Mathura locality or area they visited from (such as Aurangabad, Krishna Nagar, Civil Lines, Township, or Vrindavan)
- Whether the clinic opposite Kela Devi Temple was easy to locate

Do not fabricate reviews or gate negative feedback. The goal is to help real patients describe real care clearly.

## Website Architecture & Hub Status

Dedicated service and location hubs are implemented alongside the city-wide Mathura homepage:

1. `/` — **City-Wide Core Page:** `Best Doctor & MD Physician in Mathura` (includes `#areas-served` Mathura & Brij locality reach and physician consultation scope)
2. `/services/general-physician-mathura/` — `Internal Medicine & Health Checkups Mathura` (differentiated from `/` to avoid cannibalization; includes age-wise screening matrix, symptom workup table, and patient checklist)
3. `/services/diabetes-doctor-mathura/` — WHO/ICMR glycemic target table, complication screening schedule, UP diet guidance & 15–15 hypoglycemia action
4. `/services/bp-hypertension-doctor-mathura/` — BP reference classification, seasonal Mathura winter/summer adjustments & home cuff protocol
5. `/services/thyroid-doctor-mathura/` — TSH/FT4 pattern table, levothyroxine morning absorption rules & normal-TSH fatigue checks
6. `/services/fever-infection-doctor-mathura/` — Seasonal fever differential & accurate test-day timing (`NS1` vs `Blood Culture` vs `Widal`), home SpO2 triage & antibiotic stewardship
7. `/location/doctor-aurangabad-mathura/` — Clinic photo gallery, official clinic directory table, seasonal OPD schedule, and neighborhood transit matrix across Mathura District

All 6 sub-pages include:

- One clear `<h1>`, institutional `.gov-panel` overview, clinical reference tables, WebP visual figure, Hindi summary, synced `FAQPage` schema + `<details>` FAQs, `MedicalClinic` + `BreadcrumbList` JSON-LD, and internal links to related blogs and sibling services

## Content Strategy

Focus new posts strictly on **Mathura & Brij Internal Medicine / General Physician** patient questions rather than generic pan-India topics that pit a local clinic against national aggregators:

- Seasonal infections (monsoon dengue/typhoid/malaria, winter smog cough)
- Chronic care realities in UP households (diabetes diet timing, thyroid chai timing, seasonal BP shifts)
- Clinical report literacy (how physicians interpret TSH, CBC, Widal, HbA1c, KFT/LFT)
- Pre-visit preparation and antibiotic/painkiller safety

Every article includes:

- Doctor author byline + `"Medically reviewed"` timestamp (`<time datetime="YYYY-MM-DD">`)
- Short Hindi summary
- Mathura-specific context
- Clear `.callout-teal` links into relevant `/services/*/` and `/location/*/` hubs
- Call (`tel:+919634274830`) and direction CTA (`place_id:ChIJ09YTLztxczkRP4O_cwlm0Gs`)

## Citations and Off-Site Presence

Build consistent listings with the exact same NAP:

Name: Dr. Ajay Agrawal Clinic  
Address: Main Market, in front of Kela Devi Temple, Aurangabad, Mathura, Uttar Pradesh 281006  
Phone: +91 9634274830  
Website: https://dr-ajay-agrawal.netlify.app/

Target citation sources:

- Google Business Profile
- Practo
- Justdial
- LinkedIn
- Sulekha
- Lybrate
- IndiaMART/local directories only if medically appropriate
- Facebook page
- Instagram profile
- YouTube channel
- local news/community websites

The important part is consistency. Even small variations in name, phone, or address can split trust signals.

## Measurement

Track monthly:

- GBP calls
- GBP direction requests
- GBP website clicks
- Search Console impressions for non-branded queries
- Search Console clicks for "doctor Mathura" and condition queries
- indexed blog/service pages
- review count and average rating
- top pages by organic traffic

Separate branded and non-branded search:

- Branded: "Dr Ajay Agrawal", "Dr Ajay Agrawal Clinic"
- Semi-branded: "Dr Ajay Agrawal Aurangabad", "Dr Ajay Agrawal Kela Devi Temple"
- Non-branded: "doctor in Mathura", "diabetes doctor Mathura", "general physician near me"

### GBP UTM Links for GA4 Attribution

- **Website URL:** `https://dr-ajay-agrawal.netlify.app/?utm_source=google&utm_medium=organic&utm_campaign=gbp`
- **Booking URL:** `https://dr-ajay-agrawal.netlify.app/?utm_source=google&utm_medium=organic&utm_campaign=gbp_booking&book=1`
- **Product landing pages:** append `?utm_source=google&utm_medium=organic&utm_campaign=gbp_product` (or `&book=1`) to each `/services/.../` URL.

## Implementation Checklist (In-Repo vs Off-Site)

Completed in Repository:

- Root XML sitemap (`sitemap.xml`) covering all 25 URLs (`/` + 5 `/services/*/` + `/location/doctor-aurangabad-mathura/` + `/blog/` + 17 posts) with current `<lastmod>` dates
- Forced `301!` canonical redirects (`_redirects`), 1-hour HTML revalidation (`_headers`), and `noindex` isolation on `/review/`
- Differentiated homepage vs `/services/general-physician-mathura/`, city-wide `#areas-served` Mathura/Brij coverage, MD entity disambiguation vs Civil Lines specialties, `place_id` Google Maps embeds, authentic clinic photos, institutional reference tables, and internal blog → service links

Remaining High-Impact Off-Site Priorities (Manual Owner Actions):

- **Custom domain migration:** Move from `.netlify.app` to a dedicated `.in` or `.com` domain for medical YMYL trust (keep `301!` redirects from Netlify subdomain)
- **UP Medical Council / NMC Registration No. & Medical College:** Once confirmed from Dr. Agrawal's certificate, add them visibly in `#about` and `Physician` JSON-LD (`hasCredential`) in `index.html`
- **Google Search Console:** Verify Netlify **Pretty URLs** is OFF, and manually run **URL Inspection → Request Indexing** for the 6 `/services/*/` and `/location/*/` URLs
- **Practo & Citation Consistency:** Create and verify a Practo profile linking back to the clinic website, update GBP experience (`22 years` → `26+ years`), align Justdial Sunday hours (`9:00 am - 12:00 pm` → clinic hours), and add the website URL across Justdial and Medisage


# Smart Google Review Generator

Conceived and engineered by **[Rachit Agrawal](https://www.linkedin.com/in/rachit-agrawal-261062251/)** for Dr. Ajay Agrawal Clinic, this tool solves a practical UX bottleneck in local healthcare: satisfied patients, especially older or less tech-savvy visitors, often want to leave a Google review but drop off when faced with a blank text box and multi-step navigation. This page just gives them an editable review template, that they can customize on their own.

Built as a zero-backend, serverless web app (Vanilla JS + Firebase Firestore on Netlify), it compresses the review flow into a single tap. The engine dynamically samples three category-diverse, natural templates from a 200-review pool, copies the chosen review via the Clipboard API (with legacy mobile fallbacks), enforces a 100-day Firestore cooldown to prevent repetition, and redirects seamlessly to Google Reviews. Combined with session caching and back-navigation recovery, it bridges the digital literacy gap while driving consistent, organic local SEO across Mathura.

**Live URL**: [https://dr-ajay-agrawal.netlify.app/review/](https://dr-ajay-agrawal.netlify.app/review/)

---

## How It Works — Full Pipeline

### What the patient sees

1. Patient opens `/review/` (shared via QR code, WhatsApp link, etc.)
2. Page loads → fetches all reviews from Firestore → filters out reviews on cooldown (used in last 100 days)
3. From the available pool, 3 random reviews are picked (preferring different categories for variety)
4. Patient taps **"Copy & Review ⭐️"** on any card
5. Review text is copied to clipboard → redirects to Google Reviews page of the business
6. Patient pastes the text and submits a 5-star Google review

### What happens behind the scenes

```
Page Load
  │
  ▼
fetchAvailableReviews()
  │  Reads ALL docs from Firestore 'reviews' collection
  │  Filters: only reviews where last_used_timestamp is null
  │           OR older than COOLDOWN_DAYS (100 days)
  │
  ▼
pickThreeReviews(pool)
  │  Groups available reviews by category
  │  Picks 1 from each category (shuffled), then fills to 3
  │  Result: 3 diverse, non-repeating reviews
  │
  ▼
renderCards(reviews)
  │  Creates review cards with copy buttons
  │
  ▼
Patient clicks "Copy & Review"
  │
  ├─► navigator.clipboard.writeText(text)  [or fallback]
  ├─► updateTimestamp(docId)               [Firestore write]
  │     Sets last_used_timestamp = Date.now()
  │     This review enters 100-day cooldown
  └─► window.location.assign(GOOGLE_REVIEW_URL)       [opens Google]
```

### Key behavior: cooldown, NOT deletion

- **Reviews are NOT deleted when clicked.** They enter a 100-day cooldown.
- After 100 days, the review becomes available again for the next patient.
- This ensures the 200-review pool is recycled indefinitely.
- With 200 reviews and 3 shown per visit, the pool lasts ~66 unique patient visits before cooldowns start overlapping.
- If fewer than 3 reviews are available, generic fallback reviews fill the gap.

---

## Seed Reviews

The app includes **200 SEO-rich seed reviews** in `app.js` (`rev_001` to `rev_217`), spread across 5 active categories (plus 3 `General` fallback templates):

| Category | Description |
|----------|-------------|
| Trust | Reliability, experience, family doctor |
| Quick Recovery | Fast diagnosis, rapid improvement |
| Behavior | Politeness, patience, empathy |
| Expertise | Chronic disease, specialist knowledge |
| Preventive Care | Health checkups, lifestyle guidance |
| General | Generic fallback reviews |

### Seeding Firestore

Reviews live in the `SEED_REVIEWS` array in `app.js` but must be pushed to Firestore once.

**First-time setup:**

1. Go to Firebase Console → Firestore → Rules
2. Apply **temporary seed rules** (allows create):
   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /reviews/{reviewId} {
         allow read, create, update: if true;
       }
     }
   }
   ```
3. Open `/review/` in browser → DevTools Console → run:
   ```js
   await _seedDatabase()        // writes all 200 seed reviews
   ```
4. Switch back to **production rules** (see below)

**Adding new reviews later:**

1. Add entries to `SEED_REVIEWS` in `app.js` with new IDs
2. Deploy the updated `app.js`
3. Temporarily switch to seed rules
4. Run in console:
   ```js
   await _seedMissingReviews()  // only adds new IDs, doesn't overwrite existing
   ```
5. Switch back to production rules

---

## Firestore Security Rules

### Production rules (normal operation)

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /reviews/{reviewId} {
      allow read: if true;
      allow update: if
        request.resource.data.diff(resource.data).changedKeys().hasOnly(['last_used_timestamp'])
        && request.resource.data.last_used_timestamp is number;
      allow create, delete: if false;
    }
  }
}
```

**What this allows:**
- ✅ Anyone can **read** reviews (needed to display them)
- ✅ Anyone can **update** only the `last_used_timestamp` field (needed for cooldown)
- ❌ No one can **create** or **delete** reviews from the client

### Temporary seed rules (for seeding only)

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /reviews/{reviewId} {
      allow read, create, update: if true;
    }
  }
}
```

⚠️ **Only use temporarily. Switch back to production rules immediately after.**

---

## Admin Console Commands

> **Production safety:** `window._*` console admin bindings in `app.js` are commented out by default so public visitors cannot trigger admin helpers from DevTools; uncomment temporarily during local maintenance if needed.

All commands are available in the browser DevTools console at `/review/` (when enabled):

| Command | Purpose | Needs temp rules? |
|---------|---------|-------------------|
| `await _seedDatabase()` | Seed/overwrite all 200 reviews | ✅ Yes (create) |
| `await _seedMissingReviews()` | Add only new review IDs | ✅ Yes (create) |
| `await _reviewStats()` | View total/available/cooldown counts | ❌ No |
| `await _resetReview('rev_005')` | Reset one review's cooldown | ❌ No |
| `await _resetAllCooldowns()` | Make all reviews available again | ❌ No |

### Typical admin workflows

**Check how many reviews are available:**
```js
await _reviewStats()
// Shows table of on-cooldown reviews + summary counts
```

**Reset everything (make all reviews available again):**
```js
await _resetAllCooldowns()
```

---

## FAQ

### Are reviews removed after being clicked?

**No.** Clicking a review does NOT delete it. It only sets `last_used_timestamp` to the current time, putting it on a 100-day cooldown. After 100 days, it re-enters the available pool automatically.

### Can I permanently delete a used review?

No, deletion helpers are intentionally removed. The system uses cooldown rotation only.

### What if all reviews are on cooldown?

If fewer than 3 reviews are available, the app fills remaining slots with generic fallback reviews ("Great doctor! Highly recommended." etc.).

### Do I need to disable ad blockers?

Yes — ad blockers and privacy extensions can block Firestore network calls (`ERR_BLOCKED_BY_CLIENT`). Disable them for this site, or test in Incognito with extensions off.

### What Firestore collection is used?

`reviews` — each document ID matches the seed review ID (e.g., `rev_001`).

---

## Search Isolation & Review Quality Note

- `/review/` is intentionally excluded from search indexing via `<meta name="robots" content="noindex, nofollow">` in `review/index.html`, HTTP `X-Robots-Tag: noindex, nofollow` + `Cache-Control: no-cache, must-revalidate` in `_headers`, and `Disallow: /review/app.js` in `robots.txt`.
- **Google Maps filter caution:** Repeated copy-paste templates risk triggering Google Business Profile automated spam/fake-engagement filters. Use templates only as optional inspiration and encourage genuine patients to write in their own words.

## Tech Stack

- **Frontend**: Vanilla JS + local compiled Tailwind CSS (`/assets/css/tailwind-all.css`) + `/assets/css/index.css`
- **Backend**: Firebase Firestore (client SDK, compat v10)
- **Hosting**: Netlify (static files + `_headers` `noindex` isolation)
- **No server needed** — all logic runs in the browser

// ============================================================
//  Smart Google Review Generator — app.js
//  Dr. Ajay Agrawal Clinic
// ============================================================

// ── 1. CONFIGURATION ─────────────────────────────────────────
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyDa88eHqHAX1VEUU2eGZ8aq2Z46sV7eKs0",
  authDomain: "dr-ajay-clinic-site.firebaseapp.com",
  projectId: "dr-ajay-clinic-site",
  storageBucket: "dr-ajay-clinic-site.firebasestorage.app",
  messagingSenderId: "1098720581810",
  appId: "1:1098720581810:web:1f871ff125aa1467aa91ab",
  measurementId: "G-3CJBFJ5YY9",
};

// Clinic's Google My Business review link
const GOOGLE_REVIEW_URL =
  "https://g.page/r/CT-Dv3MJZtBrEAI/review";

// How many days before a review can be reused (cooldown)
const COOLDOWN_DAYS = 30;

// ── 2. SEED DATA (20 reviews) ─────────────────────────────────
// Run seedDatabase() once from the browser console to populate
// Firestore: _seedDatabase();
const SEED_REVIEWS = [
  {
    id: "rev_001",
    text: "Dr. Ajay Agrawal is the most experienced doctor in Mathura. He diagnoses the problem very quickly and the treatment always works. Highly recommended for anyone in Aurangabad or nearby areas!",
    category: "Trust",
    last_used_timestamp: null,
  },
  {
    id: "rev_002",
    text: "I was suffering from a bad throat infection for weeks. Dr. Ajay's treatment worked in just 3 days. His diagnosis was spot on and the medicines were very affordable. Thank you, Doctor!",
    category: "Quick Recovery",
    last_used_timestamp: null,
  },
  {
    id: "rev_003",
    text: "Very humble and down-to-earth doctor. The clinic fees are also very reasonable compared to others in Mathura. Dr. Agrawal never rushes through the consultation — he listens to every detail.",
    category: "Behavior",
    last_used_timestamp: null,
  },
  {
    id: "rev_004",
    text: "Best general physician in Aurangabad, Mathura. Dr. Agrawal listens patiently, explains the diagnosis in simple language, and always gives the right treatment. Five stars without a doubt!",
    category: "Trust",
    last_used_timestamp: null,
  },
  {
    id: "rev_005",
    text: "My father had high fever for 4 days. After one visit to Dr. Ajay Agrawal, he recovered completely within 2 days. The doctor's accurate diagnosis and prompt treatment made all the difference!",
    category: "Quick Recovery",
    last_used_timestamp: null,
  },
  {
    id: "rev_006",
    text: "Dr. Ajay Agrawal has been our family doctor for over 10 years. Trustworthy, knowledgeable, and always available in emergencies. Best internal medicine specialist in Mathura, no doubt.",
    category: "Trust",
    last_used_timestamp: null,
  },
  {
    id: "rev_007",
    text: "Very professional clinic. Clean environment, punctual appointments, and the staff is extremely courteous. Dr. Agrawal is a gem of a doctor — thorough, caring, and genuinely invested in his patients.",
    category: "Behavior",
    last_used_timestamp: null,
  },
  {
    id: "rev_008",
    text: "I had a severe allergic reaction and Dr. Ajay diagnosed it accurately within minutes. His treatment was spot on and I felt relief the very next day. Very grateful for his expertise!",
    category: "Quick Recovery",
    last_used_timestamp: null,
  },
  {
    id: "rev_009",
    text: "Genuine doctor who prioritizes patient health over everything else. He never over-prescribes and always chooses the simplest, safest treatment. Truly a rare find in today's world of medical practice.",
    category: "Trust",
    last_used_timestamp: null,
  },
  {
    id: "rev_010",
    text: "Dr. Agrawal treated my diabetes with great care and patience. His dietary advice alongside the medication made a huge difference in my HbA1c levels. Best diabetes doctor in Mathura!",
    category: "Expertise",
    last_used_timestamp: null,
  },
  {
    id: "rev_011",
    text: "I visited Dr. Ajay Agrawal for uncontrolled hypertension. Within 2 months of his treatment plan, my blood pressure is now perfectly normal. His expertise in managing chronic conditions is outstanding.",
    category: "Expertise",
    last_used_timestamp: null,
  },
  {
    id: "rev_012",
    text: "After struggling with thyroid issues for years, Dr. Agrawal's precise medication adjustment finally brought my TSH levels to normal. No other doctor in Mathura could manage it this well!",
    category: "Expertise",
    last_used_timestamp: null,
  },
  {
    id: "rev_013",
    text: "My whole family had typhoid last monsoon. Dr. Ajay Agrawal treated all of us simultaneously, monitored our recovery closely, and we all recovered within 10 days. Exceptional doctor!",
    category: "Quick Recovery",
    last_used_timestamp: null,
  },
  {
    id: "rev_014",
    text: "I was anxious about my chest pain and Dr. Agrawal did a thorough evaluation, ruled out serious causes, and reassured me completely. He is calm, empathetic, and extremely knowledgeable.",
    category: "Behavior",
    last_used_timestamp: null,
  },
  {
    id: "rev_015",
    text: "Dr. Ajay Agrawal is the go-to MD physician in Aurangabad, Mathura for general medicine. His 20+ years of experience shows in every consultation. I have been his patient for 5 years and fully trust him.",
    category: "Trust",
    last_used_timestamp: null,
  },
  {
    id: "rev_016",
    text: "Very affordable and effective treatment. Dr. Agrawal prescribed the correct medicines without ordering unnecessary tests. In a world of over-treatment, his restrained and evidence-based approach is refreshing.",
    category: "Behavior",
    last_used_timestamp: null,
  },
  {
    id: "rev_017",
    text: "Got a full preventive health check-up done at Dr. Agrawal's clinic. He reviewed all my reports in detail, explained the risk areas, and gave me a clear lifestyle plan. Best preventive care in Mathura!",
    category: "Preventive Care",
    last_used_timestamp: null,
  },
  {
    id: "rev_018",
    text: "Dr. Ajay Agrawal correctly diagnosed my Vitamin D deficiency when four other doctors had missed it. His attention to detail and comprehensive approach to general medicine is truly commendable.",
    category: "Expertise",
    last_used_timestamp: null,
  },
  {
    id: "rev_019",
    text: "Visited Dr. Agrawal for a recurring stomach infection. He identified the root cause, gave a targeted treatment, and advised dietary changes. No more recurrence in 6 months — absolutely brilliant!",
    category: "Quick Recovery",
    last_used_timestamp: null,
  },
  {
    id: "rev_020",
    text: "If you are looking for the best general physician near Aurangabad, Mathura, look no further. Dr. Ajay Agrawal is experienced, accessible, affordable, and genuinely cares about his patients' well-being.",
    category: "Trust",
    last_used_timestamp: null,
  },
];

// Fallback reviews used when all Firestore reviews are on cooldown
const FALLBACK_REVIEWS = [
  { id: "fallback_1", text: "Great doctor! Highly recommended.", category: "General" },
  { id: "fallback_2", text: "Excellent treatment. Very satisfied.", category: "General" },
  { id: "fallback_3", text: "Professional and caring. 5 stars!", category: "General" },
];

// ── 3. FIREBASE INITIALISATION ───────────────────────────────
const app = firebase.initializeApp(FIREBASE_CONFIG);
const db = firebase.firestore();
const COLLECTION = "reviews";

// ── 4. SEED HELPER (run once from console) ────────────────────
async function seedDatabase() {
  const batch = db.batch();
  SEED_REVIEWS.forEach((review) => {
    const ref = db.collection(COLLECTION).doc(review.id);
    batch.set(ref, review);
  });
  await batch.commit();
  console.log("✅ Database seeded with", SEED_REVIEWS.length, "reviews.");
}
// Expose for one-time console use only
window._seedDatabase = seedDatabase;

// ── 5. FETCH & FILTER ────────────────────────────────────────
async function fetchAvailableReviews() {
  const cutoff = Date.now() - COOLDOWN_DAYS * 24 * 60 * 60 * 1000;

  try {
    const snapshot = await db.collection(COLLECTION).get();
    const available = [];
    snapshot.forEach((doc) => {
      const data = doc.data();
      const ts = data.last_used_timestamp;
      // Available if never used (null/undefined) or cooldown has expired
      if (!ts || ts < cutoff) {
        available.push({ docId: doc.id, ...data });
      }
    });
    return available;
  } catch (err) {
    console.error("Firestore fetch failed:", err);
    return [];
  }
}

// ── 6. RANDOMISE (prefer different categories) ───────────────
function pickThreeReviews(pool) {
  if (pool.length === 0) return [];
  if (pool.length <= 3) return [...pool];

  // Group by category
  const byCategory = {};
  pool.forEach((r) => {
    const cat = r.category || "General";
    (byCategory[cat] = byCategory[cat] || []).push(r);
  });

  const categories = Object.keys(byCategory);
  const picked = [];

  // First pass: one from each category (shuffled)
  const shuffledCats = categories.sort(() => Math.random() - 0.5);
  for (const cat of shuffledCats) {
    if (picked.length >= 3) break;
    const catPool = byCategory[cat];
    const item = catPool[Math.floor(Math.random() * catPool.length)];
    picked.push(item);
  }

  // Second pass: fill remaining slots from any category
  if (picked.length < 3) {
    const pickedIds = new Set(picked.map((p) => p.id));
    const remaining = pool.filter((r) => !pickedIds.has(r.id));
    const shuffled = remaining.sort(() => Math.random() - 0.5);
    for (const r of shuffled) {
      if (picked.length >= 3) break;
      picked.push(r);
    }
  }

  return picked;
}

// ── 7. RENDER CARDS ──────────────────────────────────────────
function renderCards(reviews) {
  const container = document.getElementById("reviews-container");
  const skeleton = document.getElementById("skeleton-loader");

  if (skeleton) skeleton.remove();

  if (!reviews || reviews.length === 0) {
    container.innerHTML = `
      <div class="text-center text-slate-500 py-8">
        <p class="text-lg">No reviews available right now.</p>
        <p class="text-sm mt-1">Please check back later.</p>
      </div>`;
    return;
  }

  container.innerHTML = "";

  reviews.forEach((review) => {
    const card = document.createElement("div");
    card.className =
      "review-card bg-white rounded-2xl shadow-md p-5 flex flex-col gap-4 border border-slate-100";
    card.dataset.id = review.docId || review.id;
    card.dataset.text = review.text;

    const stars = `<span class="text-yellow-400 text-lg" aria-hidden="true">★★★★★</span>`;
    const badge = `<span class="inline-block text-xs font-semibold bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">${escapeHtml(review.category)}</span>`;

    card.innerHTML = `
      <div class="flex items-center justify-between">
        ${badge}
        ${stars}
      </div>
      <p class="text-slate-700 text-sm leading-relaxed flex-1">${escapeHtml(review.text)}</p>
      <button
        class="copy-btn w-full bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-semibold py-3 rounded-xl transition-all duration-150 flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        aria-label="Copy this review and open Google review page"
      >
        <span class="btn-label">Copy &amp; Review ⭐️</span>
      </button>`;

    container.appendChild(card);
  });

  // Attach click handlers
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", handleCopyClick);
  });
}

// ── 8. COPY & REDIRECT HANDLER ───────────────────────────────
async function handleCopyClick(e) {
  const btn = e.currentTarget;
  const card = btn.closest(".review-card");
  const text = card.dataset.text;
  const docId = card.dataset.id;
  const label = btn.querySelector(".btn-label");

  btn.disabled = true;

  try {
    await navigator.clipboard.writeText(text);
    showCopiedFeedback(label, btn, true);
  } catch {
    // Clipboard API failed — fallback: select text
    const didCopy = fallbackCopyText(text);
    showCopiedFeedback(label, btn, didCopy);
  }

  // Update Firestore timestamp (fire and forget)
  updateTimestamp(docId);

  // Redirect after short delay so user sees feedback
  setTimeout(() => {
    window.open(GOOGLE_REVIEW_URL, "_blank", "noopener,noreferrer");
  }, 900);
}

function showCopiedFeedback(labelEl, btn, success) {
  const original = labelEl.textContent;
  labelEl.textContent = success ? "✅ Copied! Opening Google…" : "📋 Please copy manually, then…";
  btn.classList.replace("bg-blue-600", "bg-green-600");
  btn.classList.replace("hover:bg-blue-700", "hover:bg-green-700");
  setTimeout(() => {
    labelEl.textContent = original;
    btn.classList.replace("bg-green-600", "bg-blue-600");
    btn.classList.replace("hover:bg-green-700", "hover:bg-blue-700");
    btn.disabled = false;
  }, 3000);
}

// Clipboard API fallback using execCommand (deprecated but retained for
// older mobile browsers where navigator.clipboard is unavailable)
function fallbackCopyText(text) {
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.cssText = "position:fixed;top:-9999px;left:-9999px;opacity:0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    // eslint-disable-next-line no-restricted-syntax -- intentional legacy fallback
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

// ── 9. UPDATE TIMESTAMP IN FIRESTORE ────────────────────────
async function updateTimestamp(docId) {
  // Skip update for fallback reviews (they have no Firestore document)
  if (!docId || docId.startsWith("fallback_")) return;
  try {
    await db.collection(COLLECTION).doc(docId).update({
      last_used_timestamp: Date.now(),
    });
  } catch (err) {
    console.warn("Could not update timestamp:", err);
  }
}

// ── 10. UTILITY ──────────────────────────────────────────────
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// ── 11. MAIN ENTRY POINT ─────────────────────────────────────
async function init() {
  let pool = await fetchAvailableReviews();

  if (pool.length < 3) {
    // Not enough live reviews — top up with fallbacks
    const needed = 3 - pool.length;
    const extra = FALLBACK_REVIEWS.slice(0, needed);
    pool = [...pool, ...extra];
  }

  const selected = pickThreeReviews(pool);
  renderCards(selected);
}

document.addEventListener("DOMContentLoaded", init);

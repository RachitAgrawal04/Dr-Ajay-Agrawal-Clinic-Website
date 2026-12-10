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
const REDIRECT_DELAY_SECONDS = 3;
const SELECTION_CACHE_KEY = "cached_reviews_v1";
const SELECTION_CACHE_TTL_MS = 2 * 60 * 60 * 1000;
const USED_REVIEW_IDS_KEY = "used_review_ids_v1";

// ── 2. SEED DATA (100 reviews) ────────────────────────────────
// Run seedDatabase() once from the browser console to populate
// Firestore: _seedDatabase();
// To add only new reviews without overwriting: _seedMissingReviews();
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
  {
    id: "rev_021",
    text: "I had persistent body ache and weakness for weeks. Dr. Ajay Agrawal identified the issue quickly and treated it effectively. Feeling fully energetic again. Thank you for the right guidance.",
    category: "Quick Recovery",
    last_used_timestamp: null,
  },
  {
    id: "rev_022",
    text: "One of the few doctors who explains every medicine and test clearly. Dr. Agrawal listens patiently and never makes patients feel rushed. Very reassuring consultation experience.",
    category: "Behavior",
    last_used_timestamp: null,
  },
  {
    id: "rev_023",
    text: "I took my mother for recurring cough and breathing discomfort. Dr. Ajay's diagnosis was precise and her condition improved significantly within days. Truly dependable physician.",
    category: "Trust",
    last_used_timestamp: null,
  },
  {
    id: "rev_024",
    text: "Excellent doctor for seasonal infections in Mathura. We visited with high fever and got immediate relief from day one. Treatment was simple, effective, and affordable.",
    category: "Quick Recovery",
    last_used_timestamp: null,
  },
  {
    id: "rev_025",
    text: "Dr. Ajay Agrawal handled my father's long-standing BP fluctuations with a very practical plan. After regular follow-up, readings are stable now. Highly experienced and systematic.",
    category: "Expertise",
    last_used_timestamp: null,
  },
  {
    id: "rev_026",
    text: "Very clean clinic and polite staff. Dr. Agrawal is calm, respectful, and gives enough time to every patient. It is rare to find such genuine care today.",
    category: "Behavior",
    last_used_timestamp: null,
  },
  {
    id: "rev_027",
    text: "I consulted for repeated acidity and stomach discomfort. Dr. Ajay found the root cause and treated it properly. No recurrence since then. Excellent diagnostic skills.",
    category: "Expertise",
    last_used_timestamp: null,
  },
  {
    id: "rev_028",
    text: "Our family trusts Dr. Ajay Agrawal completely for general health issues. His diagnosis is accurate and medicines are always minimal yet very effective.",
    category: "Trust",
    last_used_timestamp: null,
  },
  {
    id: "rev_029",
    text: "Visited for migraine-related headaches. Dr. Agrawal's treatment and lifestyle advice reduced the frequency drastically. Very knowledgeable and practical approach.",
    category: "Expertise",
    last_used_timestamp: null,
  },
  {
    id: "rev_030",
    text: "Best part is that Dr. Ajay explains reports in very simple language. I finally understood my health issues clearly and followed the treatment confidently.",
    category: "Behavior",
    last_used_timestamp: null,
  },
  {
    id: "rev_031",
    text: "I had severe viral fever with weakness. Dr. Agrawal treated me promptly and I recovered faster than expected. Very reliable doctor in Aurangabad area.",
    category: "Quick Recovery",
    last_used_timestamp: null,
  },
  {
    id: "rev_032",
    text: "Consulted for thyroid follow-up. Dr. Ajay adjusted medication carefully and monitored progress in detail. Reports improved steadily. Highly recommended for endocrine issues.",
    category: "Expertise",
    last_used_timestamp: null,
  },
  {
    id: "rev_033",
    text: "Dr. Ajay Agrawal is humble and never suggests unnecessary tests. Honest treatment, fair fees, and excellent results. A doctor you can trust without hesitation.",
    category: "Trust",
    last_used_timestamp: null,
  },
  {
    id: "rev_034",
    text: "I went for persistent fatigue and low appetite. Dr. Agrawal identified nutritional deficiencies and gave a practical recovery plan. I feel much better now.",
    category: "Quick Recovery",
    last_used_timestamp: null,
  },
  {
    id: "rev_035",
    text: "Very patient and empathetic doctor. He listens fully before prescribing anything, which builds a lot of confidence. Great experience every visit.",
    category: "Behavior",
    last_used_timestamp: null,
  },
  {
    id: "rev_036",
    text: "Dr. Ajay's preventive guidance helped me improve my sugar control and daily routine. His focus on long-term health is truly commendable.",
    category: "Preventive Care",
    last_used_timestamp: null,
  },
  {
    id: "rev_037",
    text: "Took my child for recurrent cold and fever episodes. Dr. Agrawal gave the right treatment and clear precautions. Episodes reduced significantly.",
    category: "Quick Recovery",
    last_used_timestamp: null,
  },
  {
    id: "rev_038",
    text: "Dr. Ajay Agrawal combines clinical experience with a very human approach. He treats patients with dignity and explains all concerns with patience.",
    category: "Behavior",
    last_used_timestamp: null,
  },
  {
    id: "rev_039",
    text: "For elderly care, Dr. Agrawal is the best choice in Mathura. He carefully balances medicines and avoids over-treatment. My parents trust him completely.",
    category: "Trust",
    last_used_timestamp: null,
  },
  {
    id: "rev_040",
    text: "I had prolonged cough after infection and was worried. Dr. Ajay diagnosed the post-viral issue correctly and managed it effectively within a week.",
    category: "Quick Recovery",
    last_used_timestamp: null,
  },
  {
    id: "rev_041",
    text: "Excellent follow-up system. Dr. Agrawal tracks progress carefully and modifies treatment only when needed. Very scientific and patient-centered care.",
    category: "Expertise",
    last_used_timestamp: null,
  },
  {
    id: "rev_042",
    text: "Affordable consultation and genuinely useful advice. Dr. Ajay focuses on root cause rather than temporary fixes. One of the most trustworthy doctors around.",
    category: "Trust",
    last_used_timestamp: null,
  },
  {
    id: "rev_043",
    text: "Got my annual health check-up reviewed here. Dr. Agrawal explained risk factors, diet, sleep, and exercise in a practical way. Very helpful preventive consultation.",
    category: "Preventive Care",
    last_used_timestamp: null,
  },
  {
    id: "rev_044",
    text: "I appreciate how clearly Dr. Ajay communicates diagnosis and treatment duration. No confusion, no panic, just clear medical guidance and confidence.",
    category: "Behavior",
    last_used_timestamp: null,
  },
  {
    id: "rev_045",
    text: "Consulted for persistent sinus and throat problems. Dr. Agrawal's treatment worked quickly and recurrence has reduced a lot. Very effective clinical judgment.",
    category: "Expertise",
    last_used_timestamp: null,
  },
  {
    id: "rev_046",
    text: "Best physician near Aurangabad for day-to-day and chronic health issues. Dr. Ajay is experienced, practical, and always gives confidence to patients.",
    category: "Trust",
    last_used_timestamp: null,
  },
  {
    id: "rev_047",
    text: "I recovered from severe gastritis under Dr. Agrawal's care. He suggested simple diet changes and precise medicines. Relief was quick and sustained.",
    category: "Quick Recovery",
    last_used_timestamp: null,
  },
  {
    id: "rev_048",
    text: "My routine reports showed early warning signs and Dr. Ajay advised timely lifestyle corrections. His preventive approach likely saved me from bigger problems.",
    category: "Preventive Care",
    last_used_timestamp: null,
  },
  {
    id: "rev_049",
    text: "Very professional, kind, and highly competent doctor. Dr. Agrawal's diagnosis has been accurate for every family member we consulted for.",
    category: "Trust",
    last_used_timestamp: null,
  },
  {
    id: "rev_050",
    text: "If you want honest advice and effective treatment in Mathura, visit Dr. Ajay Agrawal. Great doctor, great results, and excellent patient care.",
    category: "Trust",
    last_used_timestamp: null,
  },
  {
    id: "rev_051",
    text: "Best general physician in Aurangabad, Mathura. Dr. Ajay Agrawal gives accurate diagnosis, practical treatment, and excellent follow-up for fever, cough, and infection cases.",
    category: "Trust",
    last_used_timestamp: null,
  },
  {
    id: "rev_052",
    text: "If you are searching for a diabetes doctor in Mathura, Dr. Ajay Agrawal is highly recommended. My sugar readings improved steadily with his medicine and diet plan.",
    category: "Expertise",
    last_used_timestamp: null,
  },
  {
    id: "rev_053",
    text: "Top physician near me in Aurangabad Mathura. Dr. Agrawal treated my severe throat infection quickly and I returned to work within days. Very effective treatment.",
    category: "Quick Recovery",
    last_used_timestamp: null,
  },
  {
    id: "rev_054",
    text: "Dr. Ajay Agrawal is a trusted internal medicine specialist in Mathura. He explains reports clearly and gives affordable medicines without unnecessary tests.",
    category: "Trust",
    last_used_timestamp: null,
  },
  {
    id: "rev_055",
    text: "For high blood pressure treatment in Mathura, I suggest Dr. Ajay Agrawal Clinic. His hypertension management plan stabilized my BP in a short time.",
    category: "Expertise",
    last_used_timestamp: null,
  },
  {
    id: "rev_056",
    text: "Best doctor for viral fever in Aurangabad. Dr. Ajay diagnosed correctly on first visit and recovery started from the same day. Very reliable physician.",
    category: "Quick Recovery",
    last_used_timestamp: null,
  },
  {
    id: "rev_057",
    text: "I visited Dr. Ajay Agrawal for thyroid imbalance and got excellent guidance. One of the most experienced thyroid doctors in Mathura for long-term care.",
    category: "Expertise",
    last_used_timestamp: null,
  },
  {
    id: "rev_058",
    text: "Highly recommended family doctor in Mathura. Dr. Agrawal is patient, kind, and accurate in diagnosis for both acute illness and chronic disease management.",
    category: "Behavior",
    last_used_timestamp: null,
  },
  {
    id: "rev_059",
    text: "Best clinic near Aurangabad Mathura for general medicine consultation. Clean setup, polite staff, and Dr. Ajay Agrawal gives complete attention to each patient.",
    category: "Behavior",
    last_used_timestamp: null,
  },
  {
    id: "rev_060",
    text: "For stomach infection and acidity treatment in Mathura, Dr. Ajay Agrawal is excellent. He identified the root cause and prevented recurrence.",
    category: "Quick Recovery",
    last_used_timestamp: null,
  },
  {
    id: "rev_061",
    text: "Best preventive health checkup doctor in Mathura. Dr. Agrawal reviewed all my blood reports and gave a clear lifestyle roadmap for better long-term health.",
    category: "Preventive Care",
    last_used_timestamp: null,
  },
  {
    id: "rev_062",
    text: "I searched for the best MD physician in Aurangabad and found Dr. Ajay Agrawal. His consultation quality and treatment outcomes are truly outstanding.",
    category: "Trust",
    last_used_timestamp: null,
  },
  {
    id: "rev_063",
    text: "Great doctor for chronic disease management in Mathura. Dr. Ajay helped me control both diabetes and BP with a safe, sustainable treatment strategy.",
    category: "Expertise",
    last_used_timestamp: null,
  },
  {
    id: "rev_064",
    text: "Dr. Ajay Agrawal Clinic offers affordable and effective medical treatment in Aurangabad. Genuine doctor who prioritizes patient well-being over everything.",
    category: "Trust",
    last_used_timestamp: null,
  },
  {
    id: "rev_065",
    text: "Best physician for cough and cold treatment in Mathura. My recurring chest congestion improved quickly under Dr. Agrawal's care.",
    category: "Quick Recovery",
    last_used_timestamp: null,
  },
  {
    id: "rev_066",
    text: "If you need a doctor who explains diagnosis in simple Hindi and English, visit Dr. Ajay Agrawal. Very patient-friendly and professional approach.",
    category: "Behavior",
    last_used_timestamp: null,
  },
  {
    id: "rev_067",
    text: "Best doctor in Mathura for general weakness and vitamin deficiency cases. Dr. Ajay diagnosed my issue correctly and recovery was fast and complete.",
    category: "Quick Recovery",
    last_used_timestamp: null,
  },
  {
    id: "rev_068",
    text: "Trusted internal medicine clinic near me in Aurangabad. Dr. Agrawal gives evidence-based treatment and avoids unnecessary antibiotic use.",
    category: "Trust",
    last_used_timestamp: null,
  },
  {
    id: "rev_069",
    text: "For senior citizen medical care in Mathura, Dr. Ajay Agrawal is the best choice. He carefully adjusts medicines and monitors progress regularly.",
    category: "Expertise",
    last_used_timestamp: null,
  },
  {
    id: "rev_070",
    text: "Excellent doctor for seasonal flu and viral infection in Aurangabad, Mathura. Quick diagnosis, effective medicines, and very reassuring consultation.",
    category: "Quick Recovery",
    last_used_timestamp: null,
  },
  {
    id: "rev_071",
    text: "Dr. Ajay Agrawal is among the most trusted physicians in Mathura for thyroid, diabetes, and hypertension. His clinical judgement is superb.",
    category: "Expertise",
    last_used_timestamp: null,
  },
  {
    id: "rev_072",
    text: "Best clinic in Aurangabad Mathura for preventive consultation. Dr. Agrawal gave practical diet, sleep, and exercise guidance based on my reports.",
    category: "Preventive Care",
    last_used_timestamp: null,
  },
  {
    id: "rev_073",
    text: "I looked for a good general physician near me and found Dr. Ajay Agrawal Clinic. Very experienced doctor, calm behavior, and excellent outcomes.",
    category: "Trust",
    last_used_timestamp: null,
  },
  {
    id: "rev_074",
    text: "For recurring migraine and stress-related headaches, Dr. Ajay's treatment worked really well. Best doctor in Mathura for practical long-term relief.",
    category: "Expertise",
    last_used_timestamp: null,
  },
  {
    id: "rev_075",
    text: "Highly recommended doctor in Aurangabad for family health needs. Dr. Agrawal gives honest advice, proper diagnosis, and affordable medicine plans.",
    category: "Trust",
    last_used_timestamp: null,
  },
  {
    id: "rev_076",
    text: "Best physician for post-illness weakness recovery in Mathura. Dr. Ajay identified deficiencies correctly and helped me regain strength quickly.",
    category: "Quick Recovery",
    last_used_timestamp: null,
  },
  {
    id: "rev_077",
    text: "Professional, ethical, and compassionate doctor. Dr. Ajay Agrawal listens to every symptom and customizes treatment instead of giving generic prescriptions.",
    category: "Behavior",
    last_used_timestamp: null,
  },
  {
    id: "rev_078",
    text: "One of the best MBBS MD medicine doctors in Mathura. Dr. Agrawal's expertise in chronic illness care has helped my family immensely.",
    category: "Expertise",
    last_used_timestamp: null,
  },
  {
    id: "rev_079",
    text: "Dr. Ajay Agrawal Clinic is my first choice for general physician consultation in Aurangabad. Fast relief, clear explanation, and trustworthy treatment.",
    category: "Trust",
    last_used_timestamp: null,
  },
  {
    id: "rev_080",
    text: "If you need the best doctor in Mathura for fever, BP, sugar, thyroid, and preventive care, visit Dr. Ajay Agrawal. Excellent care every time.",
    category: "Trust",
    last_used_timestamp: null,
  },
  {
    id: "rev_081",
    text: "Best doctor for joint pain and body aches in Mathura. Dr. Ajay Agrawal diagnosed my vitamin D and calcium deficiency quickly and the treatment worked wonders.",
    category: "Quick Recovery",
    last_used_timestamp: null,
  },
  {
    id: "rev_082",
    text: "Dr. Ajay Agrawal is a highly skilled MD physician in Aurangabad, Mathura. His deep knowledge of internal medicine helped me recover from a complicated UTI fast.",
    category: "Expertise",
    last_used_timestamp: null,
  },
  {
    id: "rev_083",
    text: "Looking for a doctor who doesn't over-prescribe? Dr. Agrawal gives minimal, targeted medicines. Honest, affordable, and effective general physician in Mathura.",
    category: "Trust",
    last_used_timestamp: null,
  },
  {
    id: "rev_084",
    text: "Best clinic in Aurangabad for complete health checkup and blood test review. Dr. Ajay explains every parameter clearly and suggests only necessary follow-ups.",
    category: "Preventive Care",
    last_used_timestamp: null,
  },
  {
    id: "rev_085",
    text: "I suffered from chronic acidity for months. Dr. Agrawal's root-cause approach cured it permanently. No other gastro doctor in Mathura gave such lasting results.",
    category: "Expertise",
    last_used_timestamp: null,
  },
  {
    id: "rev_086",
    text: "Dr. Ajay Agrawal is an exceptional physician for elderly patients. He handles multi-medicine cases carefully and always keeps side effects in check.",
    category: "Behavior",
    last_used_timestamp: null,
  },
  {
    id: "rev_087",
    text: "Top-rated general physician near Aurangabad, Mathura for monsoon-related illnesses — dengue, malaria, typhoid screening. Dr. Agrawal is thorough and quick.",
    category: "Quick Recovery",
    last_used_timestamp: null,
  },
  {
    id: "rev_088",
    text: "Consulted Dr. Ajay Agrawal for sleep problems and anxiety symptoms. His balanced approach of medication plus lifestyle advice improved my condition remarkably.",
    category: "Expertise",
    last_used_timestamp: null,
  },
  {
    id: "rev_089",
    text: "I recommend Dr. Agrawal Clinic for annual preventive health checkups in Mathura. He identifies risks early and gives a clear, actionable wellness plan.",
    category: "Preventive Care",
    last_used_timestamp: null,
  },
  {
    id: "rev_090",
    text: "Dr. Ajay treated my child's persistent fever when two other doctors couldn't. Accurate blood work analysis and precise medication — recovered in 3 days.",
    category: "Quick Recovery",
    last_used_timestamp: null,
  },
  {
    id: "rev_091",
    text: "The best internal medicine doctor in Mathura for managing diabetes and cholesterol together. Dr. Agrawal's coordinated treatment plan is scientific and effective.",
    category: "Expertise",
    last_used_timestamp: null,
  },
  {
    id: "rev_092",
    text: "Warm, respectful, and incredibly knowledgeable. Dr. Ajay Agrawal treats every patient like family. Best bedside manner of any doctor in Aurangabad.",
    category: "Behavior",
    last_used_timestamp: null,
  },
  {
    id: "rev_093",
    text: "Excellent doctor for post-COVID weakness and long COVID symptoms in Mathura. Dr. Agrawal's step-by-step recovery plan restored my energy completely.",
    category: "Quick Recovery",
    last_used_timestamp: null,
  },
  {
    id: "rev_094",
    text: "I searched Google for 'best general physician near me in Mathura' and found Dr. Ajay Agrawal. After one visit, I knew I'd found the right doctor for life.",
    category: "Trust",
    last_used_timestamp: null,
  },
  {
    id: "rev_095",
    text: "Dr. Agrawal's clinic in Aurangabad is clean, organized, and the staff is helpful. Waiting time is minimal and consultation is thorough every single time.",
    category: "Behavior",
    last_used_timestamp: null,
  },
  {
    id: "rev_096",
    text: "Best doctor in Mathura for kidney function monitoring and uric acid management. Dr. Ajay tracks reports meticulously and adjusts treatment precisely.",
    category: "Expertise",
    last_used_timestamp: null,
  },
  {
    id: "rev_097",
    text: "If you want a doctor who gives you a full preventive health roadmap — diet, exercise, sleep, and stress management — Dr. Ajay Agrawal is the one to visit.",
    category: "Preventive Care",
    last_used_timestamp: null,
  },
  {
    id: "rev_098",
    text: "Dr. Ajay Agrawal Clinic is the most reliable medical practice in Aurangabad, Mathura. Accurate diagnosis, effective treatment, and genuine patient care since years.",
    category: "Trust",
    last_used_timestamp: null,
  },
  {
    id: "rev_099",
    text: "Had severe food poisoning while visiting Mathura. Dr. Agrawal's emergency treatment and rehydration plan got me back on my feet within 24 hours. Lifesaver!",
    category: "Quick Recovery",
    last_used_timestamp: null,
  },
  {
    id: "rev_100",
    text: "Five stars for Dr. Ajay Agrawal — the most trusted, experienced, and affordable general physician and MD medicine specialist in Mathura. Highly recommended!",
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

// ── 4. SEED & ADMIN HELPERS (run from console) ───────────────
async function seedDatabase() {
  const batch = db.batch();
  SEED_REVIEWS.forEach((review) => {
    const ref = db.collection(COLLECTION).doc(review.id);
    batch.set(ref, review);
  });
  await batch.commit();
  console.log("✅ Database seeded with", SEED_REVIEWS.length, "reviews.");
}

async function seedMissingReviews() {
  const snapshot = await db.collection(COLLECTION).get();
  const existingIds = new Set();
  snapshot.forEach((doc) => existingIds.add(doc.id));

  const missing = SEED_REVIEWS.filter((review) => !existingIds.has(review.id));

  if (missing.length === 0) {
    console.log("ℹ️ No missing reviews found. Database is already up to date.");
    return 0;
  }

  const batch = db.batch();
  missing.forEach((review) => {
    const ref = db.collection(COLLECTION).doc(review.id);
    batch.set(ref, review);
  });

  await batch.commit();
  console.log("✅ Added", missing.length, "missing reviews.");
  return missing.length;
}
// ── 4b. ADMIN HELPERS (run from console) ──────────────────────
// View review stats: _reviewStats()
async function reviewStats() {
  const snapshot = await db.collection(COLLECTION).get();
  let total = 0, used = 0, available = 0;
  const cutoff = Date.now() - COOLDOWN_DAYS * 24 * 60 * 60 * 1000;
  const usedList = [];
  snapshot.forEach((doc) => {
    total++;
    const ts = doc.data().last_used_timestamp;
    if (ts && ts >= cutoff) {
      used++;
      usedList.push({ id: doc.id, usedOn: new Date(ts).toLocaleString() });
    } else {
      available++;
    }
  });
  console.table(usedList);
  console.log(`📊 Total: ${total} | Available: ${available} | On cooldown: ${used}`);
  return { total, available, used, usedList };
}

// Reset a specific review's cooldown: _resetReview('rev_005')
async function resetReview(docId) {
  await db.collection(COLLECTION).doc(docId).update({ last_used_timestamp: null });
  console.log(`🔄 Review ${docId} cooldown reset.`);
}

// Reset ALL cooldowns (makes every review available again)
async function resetAllCooldowns() {
  const snapshot = await db.collection(COLLECTION).get();
  const batch = db.batch();
  snapshot.forEach((doc) => {
    batch.update(doc.ref, { last_used_timestamp: null });
  });
  await batch.commit();
  console.log(`🔄 All ${snapshot.size} review cooldowns reset.`);
}

// Expose all helpers for console use
window._seedDatabase = seedDatabase;
window._seedMissingReviews = seedMissingReviews;
window._reviewStats = reviewStats;
window._resetReview = resetReview;
window._resetAllCooldowns = resetAllCooldowns;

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

  let copied = false;
  try {
    await navigator.clipboard.writeText(text);
    copied = true;
    showCopiedFeedback(label, btn, true);
  } catch {
    // Clipboard API failed — fallback: select text
    copied = fallbackCopyText(text);
    showCopiedFeedback(label, btn, copied);
  }

  if (copied) {
    sessionStorage.setItem("last_review_text", text);
  }

  showCopyOverlay(copied, REDIRECT_DELAY_SECONDS);

  // Update Firestore timestamp (fire and forget, once per session)
  if (markReviewUsed(docId)) {
    updateTimestamp(docId);
  }

  // Redirect after short delay so user sees feedback
  redirectToGoogleReview(REDIRECT_DELAY_SECONDS);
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
  }, REDIRECT_DELAY_SECONDS * 1000);
}

let overlayTimer;
let countdownTimer;
let redirectTimer;

function showCopyOverlay(success, delaySeconds = REDIRECT_DELAY_SECONDS) {
  const overlay = document.getElementById("copy-overlay");
  const countdownEl = document.getElementById("overlay-countdown");
  if (!overlay || !countdownEl) return;

  overlay.classList.remove("hidden");
  const baseText = success
    ? "Google Reviews will open in"
    : "Copy failed. Google Reviews will open in";

  let seconds = delaySeconds;
  const formatMessage = (s) =>
    `${baseText} ${s} ${s === 1 ? "second" : "seconds"}. Paste your review there.`;

  countdownEl.textContent = formatMessage(seconds);

  if (countdownTimer) clearInterval(countdownTimer);
  countdownTimer = setInterval(() => {
    seconds -= 1;
    if (seconds <= 0) {
      clearInterval(countdownTimer);
      countdownEl.textContent = "Opening Google Reviews…";
      return;
    }
    countdownEl.textContent = formatMessage(seconds);
  }, 1000);

  // Fallback hide in case navigation is blocked/cancelled (overlay also hides on pageshow)
  if (overlayTimer) clearTimeout(overlayTimer);
  overlayTimer = setTimeout(() => {
    overlay.classList.add("hidden");
  }, (delaySeconds + 2) * 1000);
}

function redirectToGoogleReview(delaySeconds = REDIRECT_DELAY_SECONDS) {
  if (redirectTimer) clearTimeout(redirectTimer);
  redirectTimer = setTimeout(() => {
    window.location.assign(GOOGLE_REVIEW_URL);
  }, delaySeconds * 1000);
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
  const cached = getCachedSelection();
  if (cached) {
    renderCards(cached);
    return;
  }

  let pool = await fetchAvailableReviews();

  if (pool.length < 3) {
    // Not enough live reviews — top up with fallbacks
    const needed = 3 - pool.length;
    const extra = FALLBACK_REVIEWS.slice(0, needed);
    pool = [...pool, ...extra];
  }

  const selected = pickThreeReviews(pool);
  cacheSelection(selected);
  renderCards(selected);
}

function setupCopyAgain() {
  const wrap = document.getElementById("copy-again-wrap");
  const btn = document.getElementById("copy-again-btn");
  if (!wrap || !btn) return;

  const lastText = sessionStorage.getItem("last_review_text");
  if (!lastText) {
    wrap.classList.add("hidden");
    return;
  }

  wrap.classList.remove("hidden");

  if (btn.dataset.bound === "true") return;
  btn.dataset.bound = "true";

  btn.addEventListener("click", async () => {
    const textToCopy = sessionStorage.getItem("last_review_text");
    if (!textToCopy) return;

    const original = "Copy again";
    btn.disabled = true;
    let copied = false;
    try {
      await navigator.clipboard.writeText(textToCopy);
      copied = true;
    } catch {
      copied = fallbackCopyText(textToCopy);
    }
    btn.textContent = copied ? "Copied again" : "Copy failed";
    setTimeout(() => {
      btn.textContent = original;
      btn.disabled = false;
    }, 2000);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  init();
  setupCopyAgain();
});

window.addEventListener("pageshow", () => {
  // Clean up any leftover overlay/timers when returning via browser Back button (bfcache)
  if (countdownTimer) clearInterval(countdownTimer);
  if (overlayTimer) clearTimeout(overlayTimer);
  if (redirectTimer) clearTimeout(redirectTimer);
  const overlay = document.getElementById("copy-overlay");
  if (overlay) overlay.classList.add("hidden");

  setupCopyAgain();
});

function getCachedSelection() {
  try {
    const raw = sessionStorage.getItem(SELECTION_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.timestamp || !Array.isArray(parsed.reviews)) return null;
    if (Date.now() - parsed.timestamp > SELECTION_CACHE_TTL_MS) return null;
    return parsed.reviews;
  } catch {
    return null;
  }
}

function cacheSelection(reviews) {
  try {
    const payload = {
      timestamp: Date.now(),
      reviews: reviews.map((r) => ({
        docId: r.docId || r.id,
        id: r.id,
        text: r.text,
        category: r.category,
      })),
    };
    sessionStorage.setItem(SELECTION_CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Best-effort cache only
  }
}

function markReviewUsed(docId) {
  if (!docId || docId.startsWith("fallback_")) return false;
  try {
    const raw = sessionStorage.getItem(USED_REVIEW_IDS_KEY);
    const ids = raw ? JSON.parse(raw) : [];
    if (ids.includes(docId)) return false;
    ids.push(docId);
    sessionStorage.setItem(USED_REVIEW_IDS_KEY, JSON.stringify(ids));
    return true;
  } catch {
    return true;
  }
}

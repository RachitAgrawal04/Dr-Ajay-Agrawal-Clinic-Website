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
const COOLDOWN_DAYS = 100;
const REDIRECT_DELAY_SECONDS = 3;
const SELECTION_CACHE_KEY = "cached_reviews_v1";
const SELECTION_CACHE_TTL_MS = 2 * 60 * 60 * 1000;
const USED_REVIEW_IDS_KEY = "used_review_ids_v1";

// ── 2. SEED DATA (200 reviews) ────────────────────────────────
// Run seedDatabase() once from the browser console to populate
// Firestore: _seedDatabase();
// To add only new reviews without overwriting: _seedMissingReviews();
const SEED_REVIEWS = [

  { id: "rev_001", category: "Trust", last_used_timestamp: null, text: "Dr. Ajay Agrawal is one of the most experienced doctors in Mathura. He catches the issue quickly and the treatment actually works. Highly recommended for anyone across the city." },
  { id: "rev_002", category: "Quick Recovery", last_used_timestamp: null, text: "I was suffering from a bad throat infection for weeks. Dr. Ajay's treatment worked in just 3 days. His diagnosis was right on point and the medicines were very affordable. Thank you, Doctor!" },
  { id: "rev_003", category: "Behavior", last_used_timestamp: null, text: "Very humble and down-to-earth doctor. The clinic fees are also very reasonable compared to others in Mathura. Dr. Agrawal never rushes through the consultation and listens to every detail." },
  { id: "rev_004", category: "Trust", last_used_timestamp: null, text: "Best general physician in Mathura. Dr. Agrawal listens patiently, explains the diagnosis in simple language, and always gives the right treatment. Five stars without a doubt!" },
  { id: "rev_005", category: "Quick Recovery", last_used_timestamp: null, text: "My father had high fever for 4 days. After one visit to Dr. Ajay Agrawal, he recovered completely within 2 days. The doctor's accurate diagnosis and prompt treatment made all the difference." },
  { id: "rev_006", category: "Trust", last_used_timestamp: null, text: "Dr. Ajay Agrawal has been our family doctor for over 10 years. Trustworthy, knowledgeable, and always dependable when someone falls sick. Best internal medicine specialist in Mathura." },
  { id: "rev_007", category: "Behavior", last_used_timestamp: null, text: "Very professional clinic. Clean environment, smooth appointments, and the staff is extremely courteous. Dr. Agrawal is thorough, caring, and genuinely invested in his patients." },
  { id: "rev_008", category: "Quick Recovery", last_used_timestamp: null, text: "I had a severe allergic reaction and Dr. Ajay diagnosed it accurately within minutes. His treatment worked fast and I felt relief the very next day. Very grateful for his help!" },
  { id: "rev_009", category: "Trust", last_used_timestamp: null, text: "Genuine doctor who puts patient health first. He never over-prescribes and always chooses the simplest, safest treatment. Hard to find such honest medical practice today." },
  { id: "rev_011", category: "Expertise", last_used_timestamp: null, text: "I visited Dr. Ajay Agrawal for uncontrolled hypertension. Within 2 months of his treatment plan, my blood pressure is now completely normal. Great expertise in managing chronic conditions." },
  { id: "rev_012", category: "Expertise", last_used_timestamp: null, text: "After struggling with thyroid issues for years, Dr. Agrawal's precise medication adjustment finally brought my TSH levels back to normal. Really grateful we found him in Mathura." },
  { id: "rev_013", category: "Quick Recovery", last_used_timestamp: null, text: "My whole family had typhoid last monsoon. Dr. Ajay Agrawal treated all of us, monitored our recovery closely, and everyone recovered well within 10 days. Truly dependable doctor." },
  { id: "rev_014", category: "Behavior", last_used_timestamp: null, text: "I was anxious about my chest pain and Dr. Agrawal did a thorough evaluation, ruled out serious causes, and reassured me completely. He is calm, patient, and very knowledgeable." },
  { id: "rev_016", category: "Behavior", last_used_timestamp: null, text: "Very affordable and effective treatment. Dr. Agrawal prescribed the right medicines without ordering unnecessary tests. His restrained and practical approach is really refreshing." },
  { id: "rev_017", category: "Preventive Care", last_used_timestamp: null, text: "Got a full preventive health check-up done at Dr. Agrawal's clinic. He reviewed all my reports in detail, explained the risk areas, and gave me a clear lifestyle plan. Great preventive care in Mathura." },
  { id: "rev_018", category: "Expertise", last_used_timestamp: null, text: "Dr. Ajay Agrawal correctly caught my Vitamin D deficiency when other doctors had missed it. His attention to detail and practical approach to general medicine is really good." },
  { id: "rev_019", category: "Quick Recovery", last_used_timestamp: null, text: "Visited Dr. Agrawal for a recurring stomach infection. He found the root cause, gave targeted treatment, and advised simple diet changes. No recurrence in 6 months now." },
  { id: "rev_020", category: "Trust", last_used_timestamp: null, text: "If you are looking for a good general physician in Mathura, Dr. Ajay Agrawal is a great choice. Experienced, accessible, affordable, and genuinely cares about his patients." },
  { id: "rev_021", category: "Quick Recovery", last_used_timestamp: null, text: "I had persistent body ache and weakness for weeks. Dr. Ajay Agrawal identified the issue quickly and treated it effectively. Feeling energetic again. Thank you for the right guidance." },
  { id: "rev_023", category: "Trust", last_used_timestamp: null, text: "I took my mother for recurring cough and breathing discomfort. Dr. Ajay's diagnosis was precise and her condition improved significantly within days. Truly dependable physician." },
  { id: "rev_024", category: "Quick Recovery", last_used_timestamp: null, text: "Excellent doctor for seasonal infections in Mathura. We visited with high fever and started feeling relief from day one. Treatment was simple, effective, and affordable." },
  { id: "rev_025", category: "Expertise", last_used_timestamp: null, text: "Dr. Ajay Agrawal handled my father's long-standing BP fluctuations with a very practical plan. After regular follow-up, his readings are stable now. Very experienced and systematic." },
  { id: "rev_026", category: "Behavior", last_used_timestamp: null, text: "Very clean clinic and polite staff. Dr. Agrawal is calm, respectful, and gives enough time to every patient. It is rare to find such genuine care today." },
  { id: "rev_027", category: "Expertise", last_used_timestamp: null, text: "I consulted for repeated acidity and stomach discomfort. Dr. Ajay found the root cause and treated it properly. No recurrence since then. Very good diagnostic skills." },
  { id: "rev_029", category: "Expertise", last_used_timestamp: null, text: "Visited for migraine headaches. Dr. Agrawal's treatment and lifestyle advice reduced how often they happen by a lot. Very knowledgeable and practical approach." },
  { id: "rev_030", category: "Behavior", last_used_timestamp: null, text: "Best part is that Dr. Ajay explains reports in very simple language. I finally understood my health issues clearly and followed the treatment with confidence." },
  { id: "rev_031", category: "Quick Recovery", last_used_timestamp: null, text: "I had severe viral fever with weakness. Dr. Agrawal treated me promptly and I recovered faster than expected. Very reliable doctor in Mathura." },
  { id: "rev_032", category: "Expertise", last_used_timestamp: null, text: "Consulted for thyroid follow-up. Dr. Ajay adjusted my medication carefully and monitored progress properly. Reports improved steadily. Recommended for thyroid and sugar care." },
  { id: "rev_033", category: "Trust", last_used_timestamp: null, text: "Dr. Ajay Agrawal is humble and never suggests unnecessary tests. Honest treatment, fair fees, and good results. A doctor you can trust without hesitation." },
  { id: "rev_034", category: "Quick Recovery", last_used_timestamp: null, text: "I went for persistent fatigue and low appetite. Dr. Agrawal identified nutritional deficiencies and gave a practical recovery plan. I feel much better now." },
  { id: "rev_035", category: "Behavior", last_used_timestamp: null, text: "Very patient and polite doctor. He listens fully before prescribing anything, which builds a lot of confidence. Good experience every visit." },
  { id: "rev_038", category: "Behavior", last_used_timestamp: null, text: "Dr. Ajay Agrawal combines solid clinical experience with a very human approach. He treats patients with respect and explains every concern patiently." },
  { id: "rev_039", category: "Trust", last_used_timestamp: null, text: "For elderly care, Dr. Agrawal is a great choice in Mathura. He carefully balances medicines and avoids over-treatment. My parents trust him completely." },
  { id: "rev_040", category: "Quick Recovery", last_used_timestamp: null, text: "I had prolonged cough after an infection and was quite worried. Dr. Ajay diagnosed the post-viral issue correctly and got it under control within a week." },
  { id: "rev_041", category: "Expertise", last_used_timestamp: null, text: "Good follow-up system. Dr. Agrawal tracks progress carefully and changes medicines only when actually needed. Very sensible, patient-centered care." },
  { id: "rev_042", category: "Trust", last_used_timestamp: null, text: "Affordable consultation and genuinely useful advice. Dr. Ajay focuses on the root cause rather than temporary fixes. One of the most trustworthy doctors in Mathura." },
  { id: "rev_044", category: "Behavior", last_used_timestamp: null, text: "I appreciate how clearly Dr. Ajay communicates diagnosis and recovery time. No confusion, no panic, just clear medical guidance." },
  { id: "rev_045", category: "Expertise", last_used_timestamp: null, text: "Consulted for persistent sinus and throat problems. Dr. Agrawal's treatment worked quickly and the flare-ups have reduced a lot. Solid clinical judgment." },
  { id: "rev_046", category: "Trust", last_used_timestamp: null, text: "Very dependable physician in Mathura for both day-to-day and chronic health issues. Dr. Ajay is experienced, practical, and puts patients at ease." },
  { id: "rev_047", category: "Quick Recovery", last_used_timestamp: null, text: "I recovered from severe gastritis under Dr. Agrawal's care. He suggested simple diet changes and precise medicines. Relief was quick and lasting." },
  { id: "rev_048", category: "Preventive Care", last_used_timestamp: null, text: "My routine reports showed early warning signs and Dr. Ajay advised timely lifestyle changes. His preventive approach helped me avoid bigger issues later." },
  { id: "rev_049", category: "Trust", last_used_timestamp: null, text: "Very professional, kind, and competent doctor. Dr. Agrawal's diagnosis has been accurate for every family member we have brought here." },
  { id: "rev_050", category: "Trust", last_used_timestamp: null, text: "If you want honest advice and effective treatment in Mathura, visit Dr. Ajay Agrawal. Great doctor, steady results, and good patient care." },
  { id: "rev_051", category: "Trust", last_used_timestamp: null, text: "One of the best general physicians in Mathura. Dr. Ajay Agrawal gives accurate diagnosis, practical treatment, and good follow-up for fever, cough, and infections." },
  { id: "rev_052", category: "Expertise", last_used_timestamp: null, text: "If you are looking for a diabetes doctor in Mathura, Dr. Ajay Agrawal is really good. My sugar readings improved steadily with his medicine and diet guidance." },
  { id: "rev_053", category: "Quick Recovery", last_used_timestamp: null, text: "Very good physician in Mathura. Dr. Agrawal treated my bad throat infection quickly and I was back at work within days. Effective treatment." },
  { id: "rev_055", category: "Expertise", last_used_timestamp: null, text: "For high blood pressure treatment in Mathura, I strongly suggest Dr. Ajay Agrawal Clinic. His plan stabilized my BP in a short time." },
  { id: "rev_057", category: "Expertise", last_used_timestamp: null, text: "I visited Dr. Ajay Agrawal for thyroid imbalance and got great guidance. One of the most experienced doctors in Mathura for long-term thyroid management." },
  { id: "rev_058", category: "Behavior", last_used_timestamp: null, text: "Highly recommended family doctor in Mathura. Dr. Agrawal is patient, kind, and accurate in diagnosis for both sudden illness and chronic conditions." },
  { id: "rev_059", category: "Behavior", last_used_timestamp: null, text: "Great clinic in Mathura for general medicine consultation. Clean setup, polite staff, and Dr. Ajay Agrawal gives proper attention to every patient." },
  { id: "rev_060", category: "Quick Recovery", last_used_timestamp: null, text: "For stomach infection and acidity in Mathura, Dr. Ajay Agrawal is excellent. He identified the root cause and stopped it from coming back." },
  { id: "rev_061", category: "Preventive Care", last_used_timestamp: null, text: "Really good doctor in Mathura for preventive health checkups. Dr. Agrawal went through all my blood reports and gave a clear routine for long-term health." },
  { id: "rev_062", category: "Trust", last_used_timestamp: null, text: "Was looking for a reliable MD physician in Mathura and came to Dr. Ajay Agrawal. His consultation quality and treatment results have been great." },
  { id: "rev_063", category: "Expertise", last_used_timestamp: null, text: "Very good doctor for chronic conditions in Mathura. Dr. Ajay helped me control both diabetes and BP with a safe, manageable routine." },
  { id: "rev_064", category: "Trust", last_used_timestamp: null, text: "Dr. Ajay Agrawal Clinic offers affordable and effective treatment in Mathura. Genuine doctor who genuinely cares about patient recovery." },
  { id: "rev_066", category: "Behavior", last_used_timestamp: null, text: "If you want a doctor who explains your problem in simple Hindi and English, visit Dr. Ajay Agrawal. Very patient-friendly and calm." },
  { id: "rev_067", category: "Quick Recovery", last_used_timestamp: null, text: "Great doctor in Mathura for persistent weakness and vitamin deficiencies. Dr. Ajay diagnosed the cause properly and recovery was quick." },
  { id: "rev_068", category: "Trust", last_used_timestamp: null, text: "Trusted internal medicine clinic in Mathura. Dr. Agrawal gives sensible treatment and avoids prescribing unnecessary antibiotics." },
  { id: "rev_069", category: "Expertise", last_used_timestamp: null, text: "For senior citizen medical care in Mathura, Dr. Ajay Agrawal is a solid choice. He adjusts medicines carefully and keeps track of progress." },
  { id: "rev_072", category: "Preventive Care", last_used_timestamp: null, text: "Very good clinic in Mathura for preventive checkups. Dr. Agrawal gave practical diet, sleep, and walking advice based on my blood reports." },
  { id: "rev_073", category: "Trust", last_used_timestamp: null, text: "Found Dr. Ajay Agrawal Clinic while looking for a good general physician in Mathura. Very experienced doctor, calm nature, and good results." },
  { id: "rev_074", category: "Expertise", last_used_timestamp: null, text: "For recurring migraine and stress headaches, Dr. Ajay's treatment worked really well. Very practical advice for long-term relief." },
  { id: "rev_075", category: "Trust", last_used_timestamp: null, text: "Highly recommended doctor in Mathura for family health needs. Dr. Agrawal gives honest advice, proper diagnosis, and affordable medicines." },
  { id: "rev_076", category: "Quick Recovery", last_used_timestamp: null, text: "Really helpful doctor for post-illness weakness in Mathura. Dr. Ajay spotted the deficiencies properly and helped me regain my strength fast." },
  { id: "rev_077", category: "Behavior", last_used_timestamp: null, text: "Professional, ethical, and kind doctor. Dr. Ajay Agrawal listens to every symptom and tailors the prescription instead of giving generic medicines." },
  { id: "rev_079", category: "Trust", last_used_timestamp: null, text: "Dr. Ajay Agrawal Clinic is my first choice for general consultation in Mathura. Fast relief, clear explanation, and trustworthy treatment." },
  { id: "rev_080", category: "Trust", last_used_timestamp: null, text: "For fever, BP, sugar, thyroid, or routine checkups in Mathura, Dr. Ajay Agrawal is very dependable. Good care every single time." },
  { id: "rev_081", category: "Quick Recovery", last_used_timestamp: null, text: "Great doctor for joint pain and body aches in Mathura. Dr. Ajay diagnosed my vitamin D and calcium deficiency quickly and the treatment worked wonders." },
  { id: "rev_083", category: "Trust", last_used_timestamp: null, text: "Looking for a doctor who does not over-prescribe? Dr. Agrawal gives minimal, targeted medicines. Honest, affordable, and effective physician in Mathura." },
  { id: "rev_085", category: "Expertise", last_used_timestamp: null, text: "I suffered from chronic acidity for months. Dr. Agrawal's treatment finally sorted it out properly. Best relief I have gotten in Mathura." },
  { id: "rev_086", category: "Behavior", last_used_timestamp: null, text: "Dr. Ajay Agrawal is wonderful with elderly patients. He handles multiple medicines carefully and always watches out for side effects." },
  { id: "rev_087", category: "Quick Recovery", last_used_timestamp: null, text: "Very dependable physician in Mathura during monsoon illnesses like dengue, malaria, and typhoid. Dr. Agrawal is thorough and quick to act." },
  { id: "rev_088", category: "Expertise", last_used_timestamp: null, text: "Consulted Dr. Ajay Agrawal for sleep issues and restlessness. His balanced approach of light medication and routine advice improved things a lot." },
  { id: "rev_089", category: "Preventive Care", last_used_timestamp: null, text: "I recommend Dr. Agrawal Clinic for annual health checkups in Mathura. He catches risks early and gives a simple, doable wellness plan." },
  { id: "rev_090", category: "Quick Recovery", last_used_timestamp: null, text: "Dr. Ajay treated my child's persistent fever when two other visits hadn't helped. Proper report review and accurate medicine helped recovery within 3 days." },
  { id: "rev_091", category: "Expertise", last_used_timestamp: null, text: "Great internal medicine doctor in Mathura for managing diabetes and cholesterol together. Dr. Agrawal's treatment plan is clear and effective." },
  { id: "rev_092", category: "Behavior", last_used_timestamp: null, text: "Warm, respectful, and very knowledgeable. Dr. Ajay Agrawal treats every patient like family. One of the politest doctors in Mathura." },
  { id: "rev_094", category: "Trust", last_used_timestamp: null, text: "Found Dr. Ajay Agrawal on Google when I needed a good general physician in Mathura. After just one visit, I knew I had found the right doctor for our family." },
  { id: "rev_096", category: "Expertise", last_used_timestamp: null, text: "Very good doctor in Mathura for kidney function monitoring and uric acid management. Dr. Ajay tracks reports carefully and adjusts doses properly." },
  { id: "rev_097", category: "Preventive Care", last_used_timestamp: null, text: "If you want a doctor who guides you properly on diet, exercise, sleep, and routine health, Dr. Ajay Agrawal is the right person to visit." },
  { id: "rev_098", category: "Trust", last_used_timestamp: null, text: "Dr. Ajay Agrawal Clinic is one of the most reliable clinics in Mathura. Accurate diagnosis, effective treatment, and genuine patient care for years." },
  { id: "rev_099", category: "Quick Recovery", last_used_timestamp: null, text: "Had bad food poisoning while in Mathura. Dr. Agrawal's prompt treatment and hydration advice got me back on my feet within 24 hours. Really grateful!" },
  { id: "rev_100", category: "Trust", last_used_timestamp: null, text: "Five stars for Dr. Ajay Agrawal. One of the most trusted, experienced, and affordable general physicians in Mathura. Highly recommended!" },

  // ── 117 NEW HUMANIZED, PSYCHOLOGY-BACKED REVIEWS ─────────────
  { id: "rev_101", category: "Trust", last_used_timestamp: null, text: "Honestly, it is rare to meet a doctor who doesn't immediately hand you a long list of expensive tests. Dr. Ajay checked me properly, gave 3 basic medicines, and I was fine in two days." },
  { id: "rev_102", category: "Behavior", last_used_timestamp: null, text: "What I liked most is that Dr. Agrawal actually looks at you and listens while you talk instead of staring at a prescription pad. Very calming nature." },
  { id: "rev_103", category: "Quick Recovery", last_used_timestamp: null, text: "Was down with bad chills and body pain since three days. Took one course from Dr. Ajay and by the next evening the fever had completely broken. Very effective." },
  { id: "rev_104", category: "Expertise", last_used_timestamp: null, text: "My mother's fasting sugar had been stuck above 220 for almost a year. After switching to Dr. Ajay Agrawal in Mathura, her last two reports finally came down to normal range." },
  { id: "rev_105", category: "Preventive Care", last_used_timestamp: null, text: "Brought my yearly full-body lab reports here just to understand what the red marks meant. Dr. Ajay sat down and explained every single value in plain Hindi without scaring me." },
  { id: "rev_106", category: "Trust", last_used_timestamp: null, text: "Came from the other side of Mathura because a colleague insisted I show my dad here. Totally worth the travel. Straightforward doctor with zero drama." },
  { id: "rev_107", category: "Behavior", last_used_timestamp: null, text: "I usually get nervous asking too many questions at clinics, but Dr. Ajay answered every doubt with a smile. Even the clinic staff is polite and keeps things moving smoothly." },
  { id: "rev_108", category: "Quick Recovery", last_used_timestamp: null, text: "Had a dry cough that wasn't letting me sleep for nearly two weeks. Two local syrups didn't help at all. Dr. Agrawal figured out it was an allergy trigger and fixed it in 4 days." },
  { id: "rev_109", category: "Expertise", last_used_timestamp: null, text: "My father takes medicines for both BP and sugar, and he was feeling dizzy every morning. Dr. Ajay spotted a dosage overlap right away and adjusted it. He feels so much better now." },
  { id: "rev_110", category: "Trust", last_used_timestamp: null, text: "No unnecessary injections, no inflated bills, just sensible treatment that works. Been coming to Dr. Ajay Agrawal for our whole family for years." },
  { id: "rev_111", category: "Quick Recovery", last_used_timestamp: null, text: "Visited with terrible stomach cramps and nausea after eating outside. Got relief the very same night. Very reliable clinic." },
  { id: "rev_112", category: "Behavior", last_used_timestamp: null, text: "Took my grandmother here and loved how gently Dr. Ajay spoke to her. He took his time, spoke clearly so she could hear, and made her completely comfortable." },
  { id: "rev_113", category: "Preventive Care", last_used_timestamp: null, text: "My cholesterol was borderline high and I thought I'd have to start lifelong pills. Dr. Ajay told me to try 3 months of simple food and walking changes first. Respect his honesty." },
  { id: "rev_114", category: "Expertise", last_used_timestamp: null, text: "Had been dealing with constant acidity and chest heaviness for months. Thought it was heart trouble and panicked. Dr. Agrawal diagnosed it calmly and put me on the right course." },
  { id: "rev_115", category: "Trust", last_used_timestamp: null, text: "Very genuine doctor in Mathura. You can tell from the first 5 minutes that his years of experience are real." },
  { id: "rev_116", category: "Quick Recovery", last_used_timestamp: null, text: "Caught a nasty viral right before an important family function. Dr. Ajay's medicines worked super fast and I was back on my feet in 48 hours." },
  { id: "rev_117", category: "Behavior", last_used_timestamp: null, text: "Clean waiting area, zero chaos, and Rahul at the clinic is really helpful and respectful. Makes visiting a doctor much less stressful." },
  { id: "rev_118", category: "Expertise", last_used_timestamp: null, text: "Struggled with low energy and hair fall for months before coming here. Dr. Ajay checked for thyroid and B12 instead of just giving multivitamins. Turned out he was spot on." },
  { id: "rev_119", category: "Trust", last_used_timestamp: null, text: "Pocket-friendly consultation and medicines that are easily available. Doesn't push expensive branded drugs unnecessarily." },
  { id: "rev_120", category: "Preventive Care", last_used_timestamp: null, text: "Went for a routine checkup at 40 since diabetes runs in my family. Dr. Agrawal gave very realistic Indian diet tips that I can actually follow at home." },
  { id: "rev_121", category: "Quick Recovery", last_used_timestamp: null, text: "My wife had recurring fever that kept coming back every evening. Dr. Ajay suspected typhoid early, confirmed it with a basic test, and her recovery was super smooth." },
  { id: "rev_122", category: "Behavior", last_used_timestamp: null, text: "Half the stress goes away just talking to Dr. Ajay sir. He never scares patients with heavy medical words and always explains what is actually happening." },
  { id: "rev_123", category: "Trust", last_used_timestamp: null, text: "We shifted to Mathura recently and asked around for a trustworthy family doctor. Almost everyone mentioned Dr. Ajay Agrawal, and after two visits I completely see why." },
  { id: "rev_124", category: "Expertise", last_used_timestamp: null, text: "My uncle's BP used to spike suddenly every few weeks. Dr. Agrawal reviewed his full history, changed one evening tablet, and it has stayed steady since." },
  { id: "rev_125", category: "Quick Recovery", last_used_timestamp: null, text: "Severe ear and throat pain from weather change. Started feeling 50% better after just two doses. Great diagnosis." },
  { id: "rev_126", category: "Preventive Care", last_used_timestamp: null, text: "Liked that Dr. Ajay didn't just write a prescription and send me off. He explained why my fatty liver showed up on ultrasound and what small habits to fix." },
  { id: "rev_127", category: "Behavior", last_used_timestamp: null, text: "Very humble person. Even when the clinic is busy, he doesn't cut you off mid-sentence. Gives proper time to every single patient." },
  { id: "rev_128", category: "Trust", last_used_timestamp: null, text: "Honest diagnosis and very reasonable fee. If you live anywhere in Mathura and want a no-nonsense physician, go to Dr. Ajay Agrawal." },
  { id: "rev_129", category: "Expertise", last_used_timestamp: null, text: "Had painful swelling in my toe from high uric acid. Dr. Ajay explained the exact food triggers and put me on a short plan. Pain is completely gone now." },
  { id: "rev_130", category: "Quick Recovery", last_used_timestamp: null, text: "My son had nonstop sneezing and congestion for 10 days. One visit here sorted it out properly without heavy drowsy medicines." },
  { id: "rev_131", category: "Behavior", last_used_timestamp: null, text: "Very neat clinic and courteous staff. You don't feel like just another token number here." },
  { id: "rev_132", category: "Trust", last_used_timestamp: null, text: "Tried two different clinics for my constant weakness with no luck. One visit to Dr. Ajay Agrawal and the root issue was finally clear. Wish I had come here first." },
  { id: "rev_133", category: "Expertise", last_used_timestamp: null, text: "Been managing my Type 2 diabetes under Dr. Agrawal for over a year. My HbA1c dropped from 8.4 to 6.5 without adding extra pills. Very practical doctor." },
  { id: "rev_134", category: "Preventive Care", last_used_timestamp: null, text: "Brought my parents for their 6-month routine checkup. Dr. Ajay checked their BP, reviewed old prescriptions, and actually removed two redundant tablets they didn't need anymore." },
  { id: "rev_135", category: "Quick Recovery", last_used_timestamp: null, text: "Had terrible migraine pain that lasted two days straight. Dr. Ajay's treatment gave quick relief and his tips helped me spot my triggers too." },
  { id: "rev_136", category: "Trust", last_used_timestamp: null, text: "Old-school ethics with solid medical knowledge. You can trust Dr. Ajay blindly with your family's health." },
  { id: "rev_137", category: "Behavior", last_used_timestamp: null, text: "Really appreciated how patiently he wrote down the exact timing for each medicine so my elderly father wouldn't get confused at home." },
  { id: "rev_138", category: "Expertise", last_used_timestamp: null, text: "My thyroid levels kept swinging up and down for two years. Dr. Ajay adjusted the dose step by step instead of rushing, and my reports are finally stable." },
  { id: "rev_139", category: "Quick Recovery", last_used_timestamp: null, text: "Got hit with dengue-like fever and weakness last month. Dr. Agrawal monitored my platelets carefully without causing panic and guided my recovery smoothly." },
  { id: "rev_140", category: "Trust", last_used_timestamp: null, text: "Simple, clean clinic and a doctor who actually knows his work. Easily one of the most dependable physicians in Mathura." },
  { id: "rev_141", category: "Preventive Care", last_used_timestamp: null, text: "Got my pre-diabetes caught early here during a normal checkup. Dr. Ajay walked me through portion control and walking timings so clearly that I didn't even need medicines." },
  { id: "rev_142", category: "Behavior", last_used_timestamp: null, text: "Very warm and approachable. Both Dr. Ajay and his staff make you feel looked after the moment you walk in." },
  { id: "rev_143", category: "Quick Recovery", last_used_timestamp: null, text: "Had bad chest tightness and wheezing during winter fog. Dr. Ajay's treatment opened up my breathing within a day. Huge relief." },
  { id: "rev_144", category: "Expertise", last_used_timestamp: null, text: "I had been taking gas tablets every day for 6 months on my own. Dr. Ajay explained why that was masking the real problem and fixed my gut properly in 3 weeks." },
  { id: "rev_145", category: "Trust", last_used_timestamp: null, text: "My neighbor recommended Dr. Ajay Agrawal when my dad fell sick. Turned out to be the best advice. Very grounded and experienced doctor." },
  { id: "rev_146", category: "Quick Recovery", last_used_timestamp: null, text: "Recovered from a stubborn sinus headache in just three days. Minimal medicines and zero side effects." },
  { id: "rev_147", category: "Behavior", last_used_timestamp: null, text: "No ego at all despite having so many years of practice. Speaks softly, listens carefully, and treats everyone with respect." },
  { id: "rev_148", category: "Expertise", last_used_timestamp: null, text: "Very strong diagnostic sense. My sister had vague symptoms of tiredness and dizziness, and Dr. Ajay caught severe anemia right on the first visit." },
  { id: "rev_149", category: "Preventive Care", last_used_timestamp: null, text: "Showed my annual blood test reports to Dr. Ajay. Instead of brushing them off as fine, he pointed out low Vitamin D and borderline triglycerides early. Very thorough." },
  { id: "rev_150", category: "Trust", last_used_timestamp: null, text: "Whenever anyone at home falls sick in Mathura, we don't even think twice anymore. Straight to Dr. Ajay Agrawal Clinic." },
  { id: "rev_151", category: "Quick Recovery", last_used_timestamp: null, text: "Bad summer dehydration and stomach upset wiped me out completely. Dr. Ajay's treatment got my energy back by the next morning." },
  { id: "rev_152", category: "Behavior", last_used_timestamp: null, text: "I was really stressed about my ECG and blood reports, and Dr. Ajay took 10 full minutes to calm me down and explain everything line by line. Grateful for doctors like him." },
  { id: "rev_153", category: "Expertise", last_used_timestamp: null, text: "Good doctor for managing multiple conditions together. My dad has BP, sugar, and mild kidney concerns, and Dr. Ajay balances all his prescriptions safely." },
  { id: "rev_154", category: "Trust", last_used_timestamp: null, text: "Zero commercial attitude. He tells you honestly if you don't need a follow-up or a test. Hard to find that level of honesty nowadays." },
  { id: "rev_155", category: "Quick Recovery", last_used_timestamp: null, text: "Had skin hives and itching all over out of nowhere. Dr. Ajay figured out the allergic reaction immediately and the itching settled within hours." },
  { id: "rev_156", category: "Preventive Care", last_used_timestamp: null, text: "Came in for a general fitness check before starting gym again in my 30s. Got really practical advice on BP, hydration, and blood markers." },
  { id: "rev_157", category: "Behavior", last_used_timestamp: null, text: "Clean clinic, short wait time, and a doctor who actually remembers your case on the next visit. Very comforting experience." },
  { id: "rev_158", category: "Trust", last_used_timestamp: null, text: "Our entire extended family in Mathura visits Dr. Ajay Agrawal. Consistent treatment and fair charges every time." },
  { id: "rev_159", category: "Expertise", last_used_timestamp: null, text: "My mother's morning blood pressure used to shoot up to 160 despite regular medicine. Dr. Ajay tweaked the timing and combination, and it stays around 125 now." },
  { id: "rev_160", category: "Quick Recovery", last_used_timestamp: null, text: "High fever with bad shivering and sore throat. Started feeling human again in just 2 days after visiting Dr. Ajay." },
  { id: "rev_161", category: "Behavior", last_used_timestamp: null, text: "Staff is very cooperative, especially Rahul who manages things politely even during rush hours. Dr. Ajay himself is super calm and patient." },
  { id: "rev_162", category: "Trust", last_used_timestamp: null, text: "If you are tired of visiting clinics where the doctor barely gives you 2 minutes, try Dr. Ajay Agrawal. Complete opposite experience." },
  { id: "rev_163", category: "Preventive Care", last_used_timestamp: null, text: "Took my father for a routine heart and sugar risk checkup. Dr. Ajay explained what numbers to watch and how often to test so we don't waste money on unnecessary labs." },
  { id: "rev_164", category: "Expertise", last_used_timestamp: null, text: "Had burning urine and lower back pain for days. Dr. Ajay diagnosed the UTI properly and gave a clean 5-day course that cleared it completely." },
  { id: "rev_165", category: "Quick Recovery", last_used_timestamp: null, text: "Bad cough after viral fever lingered for three weeks. Dr. Ajay's prescription finally broke the cycle in 5 days." },
  { id: "rev_166", category: "Trust", last_used_timestamp: null, text: "Very sensible and experienced physician in Mathura. Gives only what is needed and explains why." },
  { id: "rev_167", category: "Behavior", last_used_timestamp: null, text: "Walked in feeling pretty worried about my symptoms and walked out completely relieved. Dr. Ajay has a very reassuring way of talking." },
  { id: "rev_168", category: "Expertise", last_used_timestamp: null, text: "Really good with long-term diabetes care. Doesn't just keep increasing the dose blindly, looks closely at meal timings and activity too." },
  { id: "rev_169", category: "Quick Recovery", last_used_timestamp: null, text: "My daughter had high viral fever and wouldn't eat anything. Dr. Ajay checked her gently and gave mild, effective medicines. She was playing again by day three." },
  { id: "rev_170", category: "Trust", last_used_timestamp: null, text: "Honest fees, accurate diagnosis, and polite behavior. Honestly everything you want in a neighborhood and city doctor." },
  { id: "rev_171", category: "Preventive Care", last_used_timestamp: null, text: "Visited Dr. Ajay to review my corporate health checkup report. He explained my liver enzymes and cholesterol clearly and helped me fix both naturally in 4 months." },
  { id: "rev_172", category: "Behavior", last_used_timestamp: null, text: "Very patient listener. I had a list of 6 questions written on my phone and he calmly answered every single one of them." },
  { id: "rev_173", category: "Expertise", last_used_timestamp: null, text: "Had constant morning stiffness and leg cramps for months. Dr. Ajay checked calcium and B12 levels and sorted it out quickly. Feeling so much lighter now." },
  { id: "rev_174", category: "Quick Recovery", last_used_timestamp: null, text: "Caught a terrible stomach bug during travel. Visited Dr. Ajay Agrawal Clinic in Mathura and recovered completely within two days." },
  { id: "rev_175", category: "Trust", last_used_timestamp: null, text: "Been visiting Dr. Ajay for almost 8 years now. Never once felt overcharged or rushed. Easily my top recommendation in Mathura." },
  { id: "rev_176", category: "Behavior", last_used_timestamp: null, text: "My elderly parents feel very comfortable going to Dr. Ajay even on their own because both the doctor and staff treat senior citizens with genuine care." },
  { id: "rev_177", category: "Expertise", last_used_timestamp: null, text: "Struggled with recurring vertigo and dizziness whenever I stood up. Dr. Ajay pinpointed the cause on the first visit and the treatment worked smoothly." },
  { id: "rev_178", category: "Preventive Care", last_used_timestamp: null, text: "Great place for a yearly health review in Mathura. No fear-mongering, just clear facts and practical habits to stay healthy." },
  { id: "rev_179", category: "Quick Recovery", last_used_timestamp: null, text: "Swollen tonsils and fever made it hard to even swallow water. Dr. Ajay's treatment gave relief by the very next morning." },
  { id: "rev_180", category: "Trust", last_used_timestamp: null, text: "Spot-on diagnosis. You don't have to keep making 4-5 rounds for a simple illness because his first prescription usually hits the mark." },
  { id: "rev_181", category: "Behavior", last_used_timestamp: null, text: "Very polite and grounded doctor. Explains what to eat, what to avoid, and when to come back so you are never left guessing." },
  { id: "rev_182", category: "Expertise", last_used_timestamp: null, text: "My father's sugar used to drop suddenly in the afternoons on his older medicines. Dr. Ajay redesigned his dosage cleanly and those scary episodes completely stopped." },
  { id: "rev_183", category: "Quick Recovery", last_used_timestamp: null, text: "Had bad back and joint aches after a viral infection. Dr. Agrawal's short recovery course got me moving normally again in less than a week." },
  { id: "rev_184", category: "Trust", last_used_timestamp: null, text: "Picked this clinic after reading Google reviews and I'm really glad I did. Everything people wrote about Dr. Ajay's honesty and skill is 100% true." },
  { id: "rev_185", category: "Preventive Care", last_used_timestamp: null, text: "Went to get my BP and sugar checked because of work stress. Dr. Ajay gave very realistic advice on sleep and evening walks rather than jumping straight to pills." },
  { id: "rev_186", category: "Behavior", last_used_timestamp: null, text: "No long confusing prescriptions, no attitude, just calm and respectful care. Refreshing experience." },
  { id: "rev_187", category: "Expertise", last_used_timestamp: null, text: "Very experienced MD physician in Mathura. Handled my mother's thyroid and BP together with great precision and regular check-ins." },
  { id: "rev_188", category: "Quick Recovery", last_used_timestamp: null, text: "Persistent fever and headache during monsoon season. Dr. Ajay ruled out dengue timely and got me back to work in 3 days." },
  { id: "rev_189", category: "Trust", last_used_timestamp: null, text: "Rare to find a senior doctor who is this approachable and affordable. Truly cares about patients getting well." },
  { id: "rev_190", category: "Behavior", last_used_timestamp: null, text: "Well-organized clinic and very neat inside. Even when you aren't feeling well, the calm atmosphere puts you at ease." },
  { id: "rev_191", category: "Expertise", last_used_timestamp: null, text: "Had frequent bloating and heartburn after almost every meal. Dr. Ajay adjusted my diet schedule along with a short medicine course and it completely settled." },
  { id: "rev_192", category: "Quick Recovery", last_used_timestamp: null, text: "My brother had a stubborn chest infection that wasn't going away for 10 days. Dr. Ajay changed the antibiotic to the right one and he improved dramatically in 48 hours." },
  { id: "rev_193", category: "Preventive Care", last_used_timestamp: null, text: "Dr. Ajay took the time to explain my lipid profile and HbA1c numbers in simple everyday language. Actually motivated me to clean up my routine." },
  { id: "rev_194", category: "Trust", last_used_timestamp: null, text: "No false promises and no unnecessary tests. Just honest, experienced medical advice. One of the best doctors in Mathura." },
  { id: "rev_195", category: "Behavior", last_used_timestamp: null, text: "Doctor listens properly and never makes you feel hurried. Staff member Rahul is also very helpful with queries and follow-ups." },
  { id: "rev_196", category: "Expertise", last_used_timestamp: null, text: "Consulted for long-standing cholesterol and borderline BP. Dr. Agrawal set up a simple plan that brought both right back into the safe zone." },
  { id: "rev_197", category: "Quick Recovery", last_used_timestamp: null, text: "Woke up with severe food poisoning and weakness. Timely medicines from Dr. Ajay saved me from needing hospital admission. Really thankful." },
  { id: "rev_198", category: "Trust", last_used_timestamp: null, text: "We travel across Mathura just to consult Dr. Ajay Agrawal whenever someone at home is unwell. His judgment has never let us down." },
  { id: "rev_199", category: "Behavior", last_used_timestamp: null, text: "Very kind and dignified doctor. Explains every medicine on the slip before handing it over so there's zero confusion." },
  { id: "rev_200", category: "Preventive Care", last_used_timestamp: null, text: "Took my parents for their annual health screening review. Dr. Ajay caught my mom's early Vitamin B12 deficiency and gave a very clear diet and supplement plan." },
  { id: "rev_201", category: "Expertise", last_used_timestamp: null, text: "Had unexplained weight gain and constant tiredness for months. Dr. Ajay suspected hypothyroidism immediately and the test confirmed it. Feeling much better on his dose." },
  { id: "rev_202", category: "Quick Recovery", last_used_timestamp: null, text: "Bad dust allergy triggered nonstop coughing and eye irritation. Dr. Ajay's treatment calmed it down within two days." },
  { id: "rev_203", category: "Trust", last_used_timestamp: null, text: "Straightforward, experienced, and genuinely ethical. Exactly the kind of family physician every household in Mathura needs." },
  { id: "rev_204", category: "Behavior", last_used_timestamp: null, text: "My mother usually dreads going to clinics, but she actually likes visiting Dr. Ajay because he talks so calmly and never scolds or rushes her." },
  { id: "rev_205", category: "Expertise", last_used_timestamp: null, text: "Really knows internal medicine well. Diagnosed my chronic sinus and reflux link when I thought they were two totally separate problems." },
  { id: "rev_206", category: "Quick Recovery", last_used_timestamp: null, text: "Came in with 102 fever and severe headache. Felt a huge drop in symptoms by the very next morning. Very effective care." },
  { id: "rev_207", category: "Preventive Care", last_used_timestamp: null, text: "Appreciated how Dr. Ajay focused on preventing future BP issues through salt control and sleep habits instead of putting me on strong pills right away." },
  { id: "rev_208", category: "Trust", last_used_timestamp: null, text: "Three generations of our family have shown to Dr. Ajay Agrawal. That kind of trust only builds when a doctor is consistently right." },
  { id: "rev_209", category: "Behavior", last_used_timestamp: null, text: "Very clean setup, polite team, and minimal waiting. Dr. Agrawal makes sure you understand everything clearly before you leave." },
  { id: "rev_210", category: "Expertise", last_used_timestamp: null, text: "Good doctor in Mathura for managing stubborn high BP. Takes proper readings, reviews history patiently, and adjusts doses carefully." },
  { id: "rev_211", category: "Quick Recovery", last_used_timestamp: null, text: "Was exhausted for weeks after recovering from typhoid. Dr. Ajay's nutrition and recovery plan brought my stamina back quickly." },
  { id: "rev_212", category: "Trust", last_used_timestamp: null, text: "Very reasonable fees and honest guidance. Doesn't scare you into buying expensive packages or tests." },
  { id: "rev_213", category: "Behavior", last_used_timestamp: null, text: "Spoke to me in simple Hindi and broke down all my blood reports without using confusing jargon. Made a big difference to my peace of mind." },
  { id: "rev_214", category: "Expertise", last_used_timestamp: null, text: "Visited for frequent headaches and poor sleep. Instead of handing out strong sleeping pills, Dr. Ajay looked at the actual cause and helped fix it properly." },
  { id: "rev_215", category: "Preventive Care", last_used_timestamp: null, text: "Best place in Mathura to get your yearly reports reviewed honestly. Tells you clearly what actually matters and what not to worry about." },
  { id: "rev_216", category: "Quick Recovery", last_used_timestamp: null, text: "Bad seasonal flu knocked out both me and my wife. One visit to Dr. Ajay Agrawal and we both recovered smoothly in 3 days." },
  { id: "rev_217", category: "Trust", last_used_timestamp: null, text: "If you are new to Mathura or just looking for a reliable MD doctor you can stick with long term, Dr. Ajay Agrawal is a genuinely safe choice." },
];

// Fallback reviews used when all Firestore reviews are on cooldown
const FALLBACK_REVIEWS = [
  { id: "fallback_1", text: "Great doctor! Highly recommended.", category: "General" },
  { id: "fallback_2", text: "Excellent treatment. Very satisfied.", category: "General" },
  { id: "fallback_3", text: "Professional and caring. 5 stars!", category: "General" },
];

// ── 3. FIREBASE INITIALISATION ───────────────────────────────
let app = null;
let db = null;
if (typeof firebase !== "undefined") {
  try {
    app =
      firebase.apps && firebase.apps.length
        ? firebase.app()
        : firebase.initializeApp(FIREBASE_CONFIG);
    db = firebase.firestore();
  } catch (err) {
    console.warn("Firebase init skipped:", err);
  }
}
const COLLECTION = "reviews";

// ── 4. SEED & ADMIN HELPERS (run from console) ───────────────
/* async function seedDatabase() {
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

  async function syncReviewsDatabase() {
  const snapshot = await db.collection(COLLECTION).get();
  const existingMap = new Map();
  snapshot.forEach((doc) => existingMap.set(doc.id, doc.data()));

  const seedIds = new Set(SEED_REVIEWS.map((r) => r.id));
  const ops = [];

  // 1. Delete the reviews already pasted on Google
  snapshot.forEach((doc) => {
    if (!seedIds.has(doc.id)) {
      ops.push({ type: "delete", ref: doc.ref });
    }
  });

  // 2. Update text on kept reviews (preserving active cooldowns) & add new ones
  SEED_REVIEWS.forEach((review) => {
    const ref = db.collection(COLLECTION).doc(review.id);
    if (existingMap.has(review.id)) {
      ops.push({
        type: "merge",
        ref,
        data: { id: review.id, text: review.text, category: review.category },
      });
    } else {
      ops.push({ type: "set", ref, data: review });
    }
  });

  // Commit in chunks of 400 (safely below Firebase's 500-write limit)
  for (let i = 0; i < ops.length; i += 400) {
    const batch = db.batch();
    ops.slice(i, i + 400).forEach((op) => {
      if (op.type === "delete") batch.delete(op.ref);
      else if (op.type === "merge") batch.set(op.ref, op.data, { merge: true });
      else batch.set(op.ref, op.data);
    });
    await batch.commit();
  }

  const deleted = ops.filter((o) => o.type === "delete").length;
  const updated = ops.filter((o) => o.type === "merge").length;
  const added = ops.filter((o) => o.type === "set").length;
  console.log(`✅ Sync complete | Deleted: ${deleted} | Updated: ${updated} | Added: ${added} | Total live: ${SEED_REVIEWS.length}`);
} */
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
  await db.collection(COLLECTION).doc(docId).update({ last_used_timestamp: 0 });
  console.log(`🔄 Review ${docId} cooldown reset.`);
}

// Reset ALL cooldowns (makes every review available again)
async function resetAllCooldowns() {
  const snapshot = await db.collection(COLLECTION).get();
  const batch = db.batch();
  snapshot.forEach((doc) => {
    batch.update(doc.ref, { last_used_timestamp: 0 });
  });
  await batch.commit();
  console.log(`🔄 All ${snapshot.size} review cooldowns reset.`);
}

// Expose helpers only when manually enabled during local maintenance
// window._seedDatabase = seedDatabase;
// window._seedMissingReviews = seedMissingReviews;
// window._reviewStats = reviewStats;
// window._resetReview = resetReview;
// window._resetAllCooldowns = resetAllCooldowns;
// window._syncReviewsDatabase = syncReviewsDatabase;

// ── 5. FETCH & FILTER ────────────────────────────────────────
async function fetchAvailableReviews() {
  if (!db) return [];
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
function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function pickThreeReviews(pool) {
  if (pool.length === 0) return [];
  if (pool.length <= 3) return shuffleArray(pool);

  // Group by category
  const byCategory = {};
  pool.forEach((r) => {
    const cat = r.category || "General";
    (byCategory[cat] = byCategory[cat] || []).push(r);
  });

  const categories = Object.keys(byCategory);
  const picked = [];

  // First pass: one from each category (shuffled)
  for (const cat of shuffleArray(categories)) {
    if (picked.length >= 3) break;
    const catPool = byCategory[cat];
    const item = catPool[Math.floor(Math.random() * catPool.length)];
    picked.push(item);
  }

  // Second pass: fill remaining slots from any category
  if (picked.length < 3) {
    const pickedIds = new Set(picked.map((p) => p.id));
    const remaining = shuffleArray(pool.filter((r) => !pickedIds.has(r.id)));
    for (const r of remaining) {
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
        <span class="btn-label">Copy, Edit on your own &amp; Review ⭐️</span>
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

  // Update Firestore timestamp (once per session) & keep promise for redirect guard
  let updatePromise = Promise.resolve();
  if (markReviewUsed(docId)) {
    updatePromise = updateTimestamp(docId);
  }

  // Redirect after short delay so user sees feedback and write finishes
  redirectToGoogleReview(REDIRECT_DELAY_SECONDS, updatePromise);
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

function redirectToGoogleReview(delaySeconds = REDIRECT_DELAY_SECONDS, pendingWrite = Promise.resolve()) {
  if (redirectTimer) clearTimeout(redirectTimer);
  redirectTimer = setTimeout(async () => {
    await Promise.race([
      pendingWrite,
      new Promise((resolve) => setTimeout(resolve, 800)),
    ]);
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
  // Skip update when offline or for fallback reviews (no Firestore document)
  if (!db || !docId || docId.startsWith("fallback_")) return;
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
  const cancelBtn = document.getElementById("cancel-redirect-btn");
  if (cancelBtn) {
    cancelBtn.addEventListener("click", () => {
      if (countdownTimer) clearInterval(countdownTimer);
      if (overlayTimer) clearTimeout(overlayTimer);
      if (redirectTimer) clearTimeout(redirectTimer);
      const overlay = document.getElementById("copy-overlay");
      if (overlay) overlay.classList.add("hidden");
    });
  }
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

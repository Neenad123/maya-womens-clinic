// ---------------------------------------------------------------------------
// Maya Women's Clinic — single source of truth for every page.
// Facts are drawn from the clinic's public Google Business Profile, the
// doctor's LinkedIn profile and public directory listings (see README.md).
// Anything marked "confirm" should be verified with the clinic before launch.
// ---------------------------------------------------------------------------

export const site = {
  name: "Maya Women's Clinic",
  doctor: "Dr. Amit Gurnule",
  doctorAlt: "Dr. Amit Gurunule",
  role: "Obstetrician, Gynaecologist & Gynaec Laparoscopic Surgeon",
  quals: "MBBS, MS (Obstetrics & Gynaecology), FMAS",
  experience: "17+",
  procedures: "1,000+",
  // Published on the clinic's Nagpur Google listing. The Chandrapur listing has
  // no public phone number — CONFIRM this before launch (see README).
  phoneDisplay: "+91 80480 38876",
  phoneTel: "+918048038876",
  whatsapp: "918048038876",
  rating: { value: "5.0", count: 21, source: "Google" },
  nagpurRating: { value: "4.6", count: 9 },
  address: {
    line1: "Khobragade Complex, Sharda Nagar",
    line2: "Near Jayant Talkies, Nirman Nagar",
    city: "Chandrapur, Maharashtra",
    pin: "442402",
    full: "Khobragade Complex, Sharda Nagar, near Jayant Talkies, Nirman Nagar, Bazar Ward, Chandrapur, Maharashtra 442402",
  },
  nagpur: {
    name: "Maya Women's Clinic — Nagpur",
    address: "Mangalam Snehdeep Apartment, West High Court Road, Surendra Nagar, Pratap Nagar, Nagpur, Maharashtra 440015",
    hours: "Mon–Sat · 11:00 AM – 10:00 PM · Sunday closed",
  },
  mapEmbed:
    "https://www.google.com/maps?q=Dr.+Amit+Gurunule+-+Maya+Women%27s+Clinic,+Khobragade+Complex,+near+Jayant+Talkies,+Bazar+Ward,+Chandrapur,+Maharashtra+442402&z=16&output=embed",
  mapLink:
    "https://www.google.com/maps/place?q=place_id:ChIJccCbGfvV0jsRFwimj26_pGg",
  directions:
    "https://www.google.com/maps/dir/?api=1&destination=Dr.+Amit+Gurunule+-+Maya+Women%27s+Clinic,+Khobragade+Complex,+near+Jayant+Talkies,+Chandrapur+442402",
  reviewLink:
    "https://search.google.com/local/writereview?placeid=ChIJccCbGfvV0jsRFwimj26_pGg",
  // Mon–Sat 10:30 AM – 9:00 PM, Sunday closed (Google Business Profile).
  hours: [
    { day: "Monday", open: "10:30 AM", close: "9:00 PM" },
    { day: "Tuesday", open: "10:30 AM", close: "9:00 PM" },
    { day: "Wednesday", open: "10:30 AM", close: "9:00 PM" },
    { day: "Thursday", open: "10:30 AM", close: "9:00 PM" },
    { day: "Friday", open: "10:30 AM", close: "9:00 PM" },
    { day: "Saturday", open: "10:30 AM", close: "9:00 PM" },
    { day: "Sunday", open: "Closed", close: "" },
  ],
  hoursShort: "Mon–Sat · 10:30 AM – 9:00 PM",
  hoursJson: [
    "Mo 10:30-21:00",
    "Tu 10:30-21:00",
    "We 10:30-21:00",
    "Th 10:30-21:00",
    "Fr 10:30-21:00",
    "Sa 10:30-21:00",
  ],
  // Slots offered by the booking wizard (the clinic confirms the exact time).
  slots: {
    morning: ["10:30 AM", "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM"],
    evening: ["5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM"],
  },
  disclaimer:
    "Information on this website is for patient education and does not replace a personal consultation. In an emergency, go to the nearest hospital.",
  demoNote: "",
};

export const credentials = [
  {
    year: "MBBS",
    title: "Indira Gandhi Government Medical College (IGGMC), Nagpur",
    text: "Bachelor of Medicine, Bachelor of Surgery — the foundation of his clinical training in one of Maharashtra's busiest government teaching hospitals.",
  },
  {
    year: "MS",
    title: "Seth G. S. Medical College & KEM Hospital, Mumbai",
    text: "Master of Surgery in Obstetrics & Gynaecology — advanced training in high-volume obstetrics, gynaecological surgery and high-risk pregnancy.",
  },
  {
    year: "Fellowship",
    title: "Advanced Gynaecological Laparoscopic Surgery",
    text: "Focused training in minimally invasive gynaec procedures — smaller cuts, less pain and faster return to daily life.",
  },
  {
    year: "Fellowship",
    title: "Ultrasonography & Colposcopy",
    text: "Hands-on training in obstetric and gynaecologic ultrasound, plus colposcopy for cervical screening abnormalities.",
  },
  {
    year: "FMAS",
    title: "Fellowship of Minimal Access Surgeons",
    text: "Recognised credential in laparoscopic and hysteroscopic surgery.",
  },
];

export const stats = [
  { value: "17+", label: "Years of clinical experience" },
  { value: "1,000+", label: "Laparoscopic & hysteroscopic procedures" },
  { value: "5.0★", label: "Google rating · 21 reviews" },
  { value: "2", label: "Clinic locations · Chandrapur & Nagpur" },
];

export const categories = {
  pregnancy: { label: "Pregnancy & Birth", tint: "rose" },
  gynae: { label: "Gynaecology", tint: "sage" },
  fertility: { label: "Fertility & Hormones", tint: "gold" },
  surgery: { label: "Surgery & Diagnostics", tint: "coral" },
};

export const services = [
  {
    id: "antenatal-care",
    cat: "pregnancy",
    icon: "heart",
    title: "Antenatal (Pregnancy) Care",
    short: "Trimester-by-trimester check-ups, scans and advice for a healthy pregnancy.",
    summary:
      "Structured pregnancy care from the first positive test to the weeks before birth. Every visit covers blood pressure, weight, sugar screening, fetal heartbeat and the scans you are due for — with time to ask the questions that matter to you.",
    includes: [
      "Confirming pregnancy & dating scan guidance",
      "Routine BP, weight, haemoglobin & diabetes screening",
      "NT, anomaly and growth-scan coordination",
      "Nutrition, iron, calcium & folic acid planning",
      "Warning-sign checklist for every trimester",
    ],
    when: "As soon as a home test is positive — early care gives the best start.",
    featured: true,
  },
  {
    id: "labour-delivery",
    cat: "pregnancy",
    icon: "baby",
    title: "Labour & Delivery",
    short: "Normal or assisted delivery, planned or emergency C-section — with a plan you understand.",
    summary:
      "Your birth plan is discussed and documented before labour. Dr. Gurnule supports normal vaginal birth wherever it is safe, talks you through pain-relief options, and is available for planned and emergency caesarean sections when needed.",
    includes: [
      "Birth-plan discussion in the third trimester",
      "Normal, vaginal and assisted (vacuum/forceps) delivery support",
      "Pain-relief options discussed with you",
      "Planned & emergency C-section",
      "Skin-to-skin and early breastfeeding support",
    ],
    when: "Book by 32–34 weeks so your delivery plan is ready in advance.",
    featured: true,
  },
  {
    id: "high-risk-pregnancy",
    cat: "pregnancy",
    icon: "shield",
    title: "High-Risk Pregnancy Care",
    short: "Extra monitoring for twins, gestational diabetes, high BP, previous C-section or recurrent loss.",
    summary:
      "Some pregnancies need closer eyes. If you have twins, diabetes, hypertension, thyroid disease, a previous C-section or a history of pregnancy loss, you get a more frequent visit schedule and a clear monitoring plan, with hospital referral if needed.",
    includes: [
      "More frequent visits & growth scans",
      "Gestational diabetes & blood pressure management",
      "Twin pregnancy monitoring",
      "Previous C-section / placenta position review",
      "Coordinated hospital care when required",
    ],
    when: "At your first visit, so we can plan the right visit frequency from the start.",
    featured: false,
  },
  {
    id: "postnatal-care",
    cat: "pregnancy",
    icon: "sparkle",
    title: "Postnatal (After-Delivery) Care",
    short: "Recovery, breastfeeding support, contraception counselling and emotional well-being.",
    summary:
      "The weeks after birth matter as much as the nine months before. We check your healing, blood pressure, haemoglobin and mood; help with breastfeeding and newborn concerns; and plan contraception for the spacing you want.",
    includes: [
      "Post-delivery check-up & stitch/wound review",
      "Breastfeeding & lactation support",
      "Postpartum blues / depression screening",
      "Contraception & spacing counselling",
      "Newborn check-up coordination",
    ],
    when: "Around 5–7 days after delivery, and again at 6 weeks.",
    featured: false,
  },
  {
    id: "pcos-hormonal",
    cat: "gynae",
    icon: "cycle",
    title: "PCOS & Hormonal Disorders",
    short: "Irregular periods, acne, unwanted hair and weight concerns — assessed and treated properly.",
    summary:
      "PCOS is common and very manageable once it is properly assessed. We take a focused history, examine, and use ultrasound and blood tests to make a clear diagnosis — then build a plan that fits your cycle, skin, fertility goals and lifestyle.",
    includes: [
      "Diagnosis using Rotterdam-consistent assessment",
      "Ultrasound & hormone blood tests",
      "Cycle regulation & skin/hair management",
      "Weight, diet and activity plan that is realistic",
      "Ovulation support when you want to conceive",
    ],
    when: "If your cycles are more than 35 days apart, skipped for months, or very heavy.",
    featured: true,
  },
  {
    id: "menstrual-disorders",
    cat: "gynae",
    icon: "drop",
    title: "Menstrual Disorders",
    short: "Heavy, irregular, painful or prolonged periods — find the cause, not just a temporary fix.",
    summary:
      "Heavy or painful periods are common, but they are not something you have to live with. We look for the reason — fibroids, hormonal imbalance, thyroid, anaemia or infection — and treat it, with a clear explanation of the options.",
    includes: [
      "Heavy, irregular or prolonged bleeding",
      "Painful periods (dysmenorrhoea)",
      "Bleeding between periods",
      "Anaemia & thyroid assessment",
      "Medical and surgical options explained",
    ],
    when: "If bleeding soaks a pad every 1–2 hours, lasts over 7 days, or disrupts your life.",
    featured: true,
  },
  {
    id: "infections",
    cat: "gynae",
    icon: "leaf",
    title: "Infections & Vaginal Discharge",
    short: "Discharge, itching, burning or recurring UTI — diagnosed with tests and treated completely.",
    summary:
      "Vaginal discharge, itching, burning urination or pelvic pain are among the most common reasons women hesitate to visit. They are also among the most treatable. We test before treating, treat both partners where needed, and check that the infection is truly gone.",
    includes: [
      "Vaginal discharge, itching & odour",
      "Recurrent urinary tract infections (UTI)",
      "Pelvic inflammatory disease (PID)",
      "Sexually transmitted infection screening",
      "Partner counselling & follow-up testing",
    ],
    when: "Book the week symptoms appear — avoid self-medicating before a test.",
    featured: false,
  },
  {
    id: "fibroids-cysts",
    cat: "gynae",
    icon: "circle",
    title: "Fibroids & Ovarian Cysts",
    short: "Monitoring or removal, based on your symptoms, age and plans — not just the scan report.",
    summary:
      "A scan finding is not automatically a surgery. Many fibroids and simple cysts can be watched safely. When treatment is needed, we discuss medicines, laparoscopic removal and other options, and choose based on your symptoms, size, location and whether you plan a pregnancy.",
    includes: [
      "Ultrasound review & follow-up plan",
      "Fibroid monitoring and treatment options",
      "Ovarian cyst assessment",
      "Laparoscopic myomectomy / cystectomy",
      "Fertility-preserving decisions",
    ],
    when: "If you have a known fibroid/cyst, or heavy bleeding with a bulky uterus on scan.",
    featured: false,
  },
  {
    id: "menopause",
    cat: "gynae",
    icon: "leaf",
    title: "Menopause & Midlife Health",
    short: "Hot flushes, sleep, mood, bone and heart health — practical support through the change.",
    summary:
      "Menopause is a transition, not a disease. When symptoms affect sleep, work or relationships, there are safe options — from lifestyle and non-hormonal treatment to hormone therapy for suitable women — plus screening for bone health, thyroid and heart risk.",
    includes: [
      "Perimenopausal irregular periods",
      "Hot flushes, night sweats & sleep",
      "Mood & memory concerns",
      "Bone & heart health screening",
      "Hormone therapy suitability review",
    ],
    when: "If periods are changing and symptoms are affecting your daily life.",
    featured: false,
  },
  {
    id: "adolescent-gynae",
    cat: "gynae",
    icon: "sparkle",
    title: "Adolescent Gynaecology",
    short: "First periods, very painful cycles and teen health — explained gently and privately.",
    summary:
      "Teenage girls sometimes need a gynaecologist before anyone expects it. We handle first-visit anxiety with a calm, private conversation; assess heavy or painful periods, irregular cycles and anaemia; and explain what is normal in plain language.",
    includes: [
      "First-period and cycle counselling",
      "Painful or irregular periods in teens",
      "Anaemia & nutrition assessment",
      "PCOS screening in adolescents",
      "Private, unhurried consultation",
    ],
    when: "If cycles are very painful, heavy, absent by age 15, or lasting more than 7 days.",
    featured: false,
  },
  {
    id: "infertility",
    cat: "fertility",
    icon: "sprout",
    title: "Infertility Evaluation & Treatment",
    short: "Structured fertility work-up for couples, with ovulation support and clear next steps.",
    summary:
      "Not conceiving after 12 months of trying (or 6 months if you are over 35) deserves a proper look — for both partners. We investigate step by step, treat what we find, support ovulation when needed, and refer for IVF or other advanced fertility treatment when that is the right next step.",
    includes: [
      "Couple-based fertility assessment",
      "Ovulation tracking & hormone tests",
      "Tubal patency (HSG) & semen analysis review",
      "Ovulation induction / timed intercourse",
      "Referral for IUI / IVF where indicated",
    ],
    when: "After 12 months of trying (6 months if over 35), or sooner if cycles are irregular.",
    featured: true,
  },
  {
    id: "laparoscopic-surgery",
    cat: "surgery",
    icon: "scalpel",
    title: "Gynaec Laparoscopic Surgery",
    short: "Keyhole surgery for fibroids, cysts, ectopic pregnancy and hysterectomy cases.",
    summary:
      "Laparoscopy uses a few tiny incisions and a camera, instead of one large cut. Dr. Gurnule has performed 1,000+ laparoscopic and hysteroscopic procedures and performs laparoscopic hysterectomy, myomectomy, ovarian cystectomy, ectopic pregnancy surgery and tubal surgery.",
    includes: [
      "Laparoscopic hysterectomy",
      "Laparoscopic myomectomy (fibroid removal)",
      "Ovarian cystectomy",
      "Ectopic pregnancy surgery",
      "Tubal surgery & adhesiolysis",
    ],
    when: "When surgery is needed and your case is suitable for a minimally invasive approach.",
    featured: true,
  },
  {
    id: "hysteroscopy",
    cat: "surgery",
    icon: "scope",
    title: "Hysteroscopy",
    short: "Camera examination inside the uterus for bleeding, polyps, adhesions and lost pregnancies.",
    summary:
      "Hysteroscopy lets us look directly inside the uterine cavity and treat many problems in the same sitting — polyps, adhesions, a septum or retained tissue — with no external cuts and a quick return home.",
    includes: [
      "Abnormal uterine bleeding assessment",
      "Polyps & fibroid (submucous) removal",
      "Uterine septum & adhesions",
      "Recurrent pregnancy-loss evaluation",
      "Occasionally done under local anaesthesia",
    ],
    when: "For abnormal bleeding, recurrent miscarriage, or before some fertility treatments.",
    featured: false,
  },
  {
    id: "ultrasonography",
    cat: "surgery",
    icon: "scan",
    title: "Ultrasonography & Colposcopy",
    short: "In-clinic obstetric/gynaec ultrasound, follicle tracking, Pap smear and colposcopy.",
    summary:
      "Scans and screening in the same visit, so decisions are not delayed by another appointment. We offer obstetric and gynaecological ultrasound, follicle tracking for fertility, Pap smears, HPV testing and colposcopy when a screening result is abnormal.",
    includes: [
      "Obstetric & pelvic ultrasound",
      "Follicle tracking",
      "Pap smear & HPV testing",
      "Colposcopy & cervical biopsy",
      "HPV vaccination advice",
    ],
    when: "As part of a check-up, during fertility treatment, or after an abnormal Pap result.",
    featured: false,
  },
];

export const featuredServices = services.filter((s) => s.featured);

// "What brings you in?" — interactive concern finder on the home page.
export const concerns = [
  {
    id: "periods",
    label: "Irregular or missed periods",
    service: "pcos-hormonal",
    note: "Cycles longer than 35 days, skipped months, or new acne and unwanted hair are classic PCOS signals. A simple scan and hormone tests give clear answers — no guesswork.",
    tag: "Usually routine · see within 2–4 weeks",
  },
  {
    id: "heavy",
    label: "Heavy or very painful periods",
    service: "menstrual-disorders",
    note: "Heavy or painful periods deserve a cause. Fibroids, hormonal imbalance, thyroid issues or anaemia are common — and all treatable once identified.",
    tag: "Book soon, especially if you feel tired or breathless",
  },
  {
    id: "pregnant",
    label: "I'm pregnant / test is positive",
    service: "antenatal-care",
    note: "Start antenatal care early. Your first visit confirms dating, checks your blood pressure and haemoglobin, and sets up the scan schedule for the coming months.",
    tag: "Start now · first visit ideally before 10 weeks",
  },
  {
    id: "trying",
    label: "Trying to conceive",
    service: "infertility",
    note: "Fertility is a team assessment. We look at ovulation, tubes and semen analysis first, then treat what we find — many couples need only simple, low-cost support.",
    tag: "Evaluate after 12 months of trying (6 if 35+)",
  },
  {
    id: "discharge",
    label: "Discharge, itching or burning urine",
    service: "infections",
    note: "Very common, very treatable. Testing before treatment matters — self-medicating often masks the real infection and leads to repeat episodes.",
    tag: "Book this week · avoid self-medication",
  },
  {
    id: "lump",
    label: "Fibroid or cyst on a scan",
    service: "fibroids-cysts",
    note: "A finding on a scan is not a sentence for surgery. Many fibroids and simple cysts are safely watched; treatment depends on symptoms, size and your plans.",
    tag: "Bring your old scan and reports",
  },
  {
    id: "surgery",
    label: "I've been told I need surgery",
    service: "laparoscopic-surgery",
    note: "Get a second opinion and understand your options. Most gynaec surgeries today can be done through a few keyhole incisions, with less pain and faster recovery.",
    tag: "Second opinion welcome",
  },
  {
    id: "after",
    label: "After delivery / breastfeeding",
    service: "postnatal-care",
    note: "Recovery, stitches, feeding and mood all need attention after birth. A postnatal check around day 5–7 and at 6 weeks catches problems early.",
    tag: "Book a postnatal check",
  },
];

export const pillarItems = [
  {
    title: "Time to be heard",
    text: "Unhurried consultations with space for every question — from a teenager's first period to menopause. Nothing is too small or embarrassing to ask.",
    icon: "ear",
  },
  {
    title: "Treatment without over-treating",
    text: "Many women come to us after being told they need surgery. Where medicines or monitoring will do, we say so — surgery is offered when it is genuinely the right step.",
    icon: "shield",
  },
  {
    title: "Keyhole surgery expertise",
    text: "1,000+ laparoscopic and hysteroscopic procedures. Smaller cuts, less pain, shorter hospital stays and faster return to work and family.",
    icon: "scalpel",
  },
  {
    title: "Both clinics, one standard",
    text: "Chandrapur and Nagpur run on the same protocols — the same scans, the same follow-up discipline and the same honest advice.",
    icon: "pin",
  },
];

export const journey = [
  {
    step: "01",
    title: "Tell us what is happening",
    text: "Call, WhatsApp or book online. Share your reports if you have them — we will tell you whether you need an urgent visit or a routine one.",
  },
  {
    step: "02",
    title: "A proper consultation",
    text: "History, examination and — only where needed — ultrasound or blood tests. You leave knowing what is being checked and why.",
  },
  {
    step: "03",
    title: "A plan you understand",
    text: "Options are explained in plain language, with costs and recovery time where relevant. You choose with the doctor, not under pressure.",
  },
  {
    step: "04",
    title: "Follow-up that closes the loop",
    text: "We follow up on results, review recovery and tell you when you no longer need us. Care ends when it should.",
  },
];

export const reviews = [
  {
    name: "Koyal Ramteke",
    meta: "Google review · Chandrapur",
    text: "I am thankful to Dr Amit Gurnule Sir — most helping and caring. Treatment is also very wonderful. Best surgeon.",
  },
  {
    name: "Alfiya Sheikh",
    meta: "Google review · Chandrapur",
    text: "After my miscarriage my bleeding was not stopping and I was advised surgery, but Dr. Gurnule Sir cured my bleeding without surgery with proper medicines. He is the best gynecologist in Chandrapur. He gives enough time to every patient.",
  },
  {
    name: "Ashish Lonare",
    meta: "Google review · Chandrapur",
    text: "Good experience with the doctor. The consultation was detailed, and all questions were answered patiently.",
  },
  {
    name: "Verified patient",
    meta: "Google review · Chandrapur",
    text: "What sets Dr. Amit Sir apart is his exceptional ability to explain every issue with such clarity and patience that we feel completely reassured and well-informed. His compassionate approach and dedication make him an outstanding doctor.",
  },
  {
    name: "Verified patient",
    meta: "Google review · Chandrapur",
    text: "Other doctors suggested me for a quick surgery, but it was only by the proper medical management of Sir that I am recovering without surgery. He is the best gynaecologist in Chandrapur.",
  },
  {
    name: "Verified patient",
    meta: "Google review · Nagpur",
    text: "He is highly qualified, well experienced, and the behaviour of the staff is very nice. I personally like the doctor and felt satisfied.",
  },
];

export const myths = [
  {
    q: "PCOS means I can't get pregnant.",
    a: "False. PCOS can make ovulation less regular, but many women with PCOS conceive — often with simple ovulation support, weight and lifestyle management. Some need fertility treatment, and that is a plan we discuss step by step.",
  },
  {
    q: "A fibroid means surgery is unavoidable.",
    a: "Not true. Many fibroids are safely observed without any treatment. Surgery is considered when symptoms bother you (heavy bleeding, pain, pressure), when the fibroid is large or growing fast, or when it affects your plans for pregnancy.",
  },
  {
    q: "Laparoscopic surgery is riskier than open surgery.",
    a: "Laparoscopy is a well-established technique and not suitable for every case — but where it is suitable, it typically means smaller incisions, less pain, less blood loss, a shorter hospital stay and faster recovery than open surgery.",
  },
  {
    q: "Irregular periods are normal until you marry.",
    a: "No. There is no reason to postpone care. Irregular or missed cycles at any age — teenage or adult — deserve evaluation for thyroid problems, PCOS, anaemia or other causes.",
  },
  {
    q: "A C-section is the easier, safer choice.",
    a: "For most low-risk pregnancies, a normal vaginal delivery is the safer option for mother and baby. A C-section is a major surgery and is recommended when there is a medical reason — you will never be pushed into one without a clear explanation.",
  },
  {
    q: "Pap smears are only for older or married women.",
    a: "Cervical screening is recommended for women from around age 25–30 (depending on local guidance), and any woman who is sexually active should discuss it. A Pap test is quick, done in the clinic, and can be a lifesaver.",
  },
];

export const faqs = [
  {
    q: "How do I book an appointment at Maya Women's Clinic?",
    a: "Use the Book an appointment button on this website, send us a WhatsApp message, or call the clinic. You will get a preferred date and time; the clinic confirms the exact slot. Walk-ins are accommodated where possible, but a booked slot means far less waiting.",
  },
  {
    q: "What are the clinic timings in Chandrapur?",
    a: "Monday to Saturday, 10:30 AM to 9:00 PM. Sunday is closed. Timings can change on festival days or when the doctor is away — please call ahead, especially for evening visits.",
  },
  {
    q: "Where exactly is the clinic?",
    a: "Khobragade Complex, Sharda Nagar, near Jayant Talkies, Nirman Nagar (Bazar Ward), Chandrapur, Maharashtra 442402. It is easy to reach from MG Road and Bimba Gate, with parking nearby.",
  },
  {
    q: "Is Dr. Gurnule available in Nagpur too?",
    a: "Yes. Maya Women's Clinic runs at Mangalam Snehdeep Apartment, West High Court Road, Surendra Nagar, Pratap Nagar, Nagpur, Monday to Saturday from 11:00 AM to 10:00 PM (Sunday closed).",
  },
  {
    q: "Do I need to bring my previous reports?",
    a: "Yes, please bring any earlier scans, blood reports, prescriptions and hospital discharge papers. They often save you repeat tests and give a much clearer picture from the first visit.",
  },
  {
    q: "Will I get a female attendant or privacy during the examination?",
    a: "Yes. A female attendant stays in the room during any sensitive examination, and curtains and private space are used. If you prefer to discuss something alone or with a family member present, you only have to say so.",
  },
  {
    q: "How long does a consultation last?",
    a: "A first consultation usually takes 15–25 minutes, longer if there are reports to review or scans to do. We do not rush through your concerns — please keep your questions written down and bring them along.",
  },
  {
    q: "What should I do in an emergency?",
    a: "For heavy bleeding, severe pain, a fall in pregnancy, reduced baby movements or water leaking, go to the nearest hospital immediately — do not wait for clinic hours. Call us if you can and we will guide you while you travel.",
  },
];

// Health library — full articles rendered on /health/<slug>.html
export const articles = [
  {
    slug: "pcos-in-your-20s",
    title: "PCOS in your 20s: signs, tests and what actually helps",
    category: "PCOS & Hormones",
    date: "Reviewed December 2026",
    read: "6 min read",
    img: "woman",
    excerpt:
      "Irregular periods, acne that won't settle, hair where you don't want it — PCOS can look different in every woman. Here is how it is actually diagnosed, and what the evidence says helps.",
    takeaways: [
      "PCOS is diagnosed on a combination of two of three criteria — irregular ovulation, elevated androgens, or polycystic ovaries on ultrasound — not on ultrasound alone.",
      "No single test rules PCOS in or out; thyroid disease, prolactin and other causes are checked first.",
      "For most women, the biggest gains come from small, sustained changes in activity, sleep and diet — plus targeted medication where needed.",
    ],
    sections: [
      {
        id: "what-it-is",
        h: "What PCOS really is",
        p: [
          "Polycystic ovary syndrome is a hormonal condition, not a disease of the ovaries alone. The ovaries do not regularly release an egg (ovulation), androgen levels are often higher than usual, and the ovaries may look polycystic on a scan. That combination can affect cycles, skin, weight, mood and fertility — in different ways in different women.",
          "The name is misleading. Many women with PCOS do not have cysts; the word describes the many small follicles visible on ultrasound. And many women with a 'polycystic-looking' scan do not have the syndrome at all.",
        ],
      },
      {
        id: "signs",
        h: "Signs worth taking to a doctor",
        p: [
          "Cycles longer than 35 days, or fewer than eight periods a year. Sometimes periods go missing for months. Others have heavy bleeding after a long gap.",
        ],
        list: [
          "Acne that continues into adulthood or resists skincare",
          "Excess hair on the face, chest, back or inner thighs",
          "Thinning hair on the scalp",
          "Weight gain that is difficult to lose, especially around the tummy",
          "Dark, velvety skin patches in the neck or underarms",
          "Trouble conceiving",
        ],
        pAfter: [
          "If you recognise several of these, one consultation with an ultrasound and basic blood tests is enough to get clarity.",
        ],
      },
      {
        id: "tests",
        h: "How PCOS is diagnosed",
        p: [
          "There is no single test. Clinicians use the Rotterdam criteria: two of the following three are enough — (1) irregular ovulation or missed periods, (2) clinical or blood evidence of high androgens, (3) polycystic ovaries on ultrasound. Two out of three, after other causes are excluded.",
          "Expect blood tests for thyroid function, prolactin and sometimes 17-OH progesterone, along with fasting sugar or HbA1c, cholesterol and — depending on your goals — a pelvic ultrasound. Which tests you need depends on your symptoms, and is decided after examining you.",
        ],
      },
      {
        id: "helps",
        h: "What actually helps",
        p: [
          "PCOS management is not one-size-fits-all; it depends on whether your main concern is cycles, skin and hair, weight, fertility or mood.",
        ],
        list: [
          "Movement: 150 minutes of moderate activity a week — brisk walking, cycling, dancing, strength training — improves insulin sensitivity even without big weight loss.",
          "Food: a diet centred on vegetables, pulses, whole grains and adequate protein, with fewer sugary drinks and refined snacks. There is no single 'PCOS diet' that beats a sensible one followed consistently.",
          "Sleep and stress: both affect insulin and hormones. Protecting 7–8 hours of sleep is part of treatment, not a luxury.",
          "Medication: combined hormonal pills are commonly used to regulate cycles and improve acne or unwanted hair. Metformin or inositol may be suggested for some women. Ovulation support (such as letrozole) is used when you want to conceive.",
          "Hair and skin treatments take time — plan for 6–9 months, and discuss options specific to your goals.",
        ],
      },
      {
        id: "next",
        h: "What to do next",
        p: [
          "If your cycles are irregular, or you have several of the signs above, book a consultation and bring any old reports. You do not need to have every symptom, and you do not need to wait until you want to get pregnant to be treated. Getting a clear diagnosis early makes the next years much easier.",
        ],
      },
    ],
  },
  {
    slug: "heavy-periods-when-to-worry",
    title: "Heavy periods: when is it 'just periods' and when should you see a doctor?",
    category: "Menstrual Health",
    date: "Reviewed December 2026",
    read: "5 min read",
    img: "woman-red",
    excerpt:
      "Bleeding that soaks a pad every hour, lasts more than seven days or leaves you tired is not something to put up with. Here are the red flags, the likely causes and how it is investigated.",
    takeaways: [
      "Soaking one pad every 1–2 hours, bleeding over 7 days, or passing clots bigger than a coin deserve a visit.",
      "Common causes include fibroids, hormonal imbalance, thyroid problems and anaemia — all treatable.",
      "You do not need to 'wait it out'. A scan and a few blood tests usually give the answer.",
    ],
    sections: [
      {
        id: "normal",
        h: "What counts as heavy?",
        p: [
          "Periods vary widely. A typical cycle is 21–35 days, bleeding lasts 2–7 days, and total blood loss is around 30–40 ml — but judging millilitres is impossible at home. What matters is what your period does to your life.",
        ],
        list: [
          "You change a pad or tampon every 1–2 hours",
          "Bleeding continues beyond 7 days",
          "You pass clots larger than a 2-rupee coin",
          "You feel dizzy, breathless or unusually tired",
          "You bleed between periods or after sex",
          "Your period stops you working, studying or sleeping",
        ],
        pAfter: [
          "Any of these is reason enough to see a gynaecologist — you do not need to tick three of them.",
        ],
      },
      {
        id: "causes",
        h: "What could be behind it",
        p: [
          "Heavy bleeding is a symptom, not a diagnosis. The usual suspects are:",
        ],
        list: [
          "Fibroids — non-cancerous growths in the uterus, very common in the 30s and 40s",
          "Hormonal imbalance — irregular ovulation, PCOS, perimenopause",
          "Thyroid disease — both underactive and overactive thyroid can disturb periods",
          "Anaemia — often a consequence of heavy bleeding, but it also makes you feel worse",
          "Endometriosis and adenomyosis — often also cause painful periods",
          "Bleeding disorders — less common, but relevant if you bleed heavily after small cuts or dental work",
          "Medication such as blood thinners",
        ],
      },
      {
        id: "work-up",
        h: "What will happen at the visit",
        p: [
          "We take a history, examine, and usually do three things: a pelvic ultrasound (to look at the uterus, lining and ovaries), a blood count (to check for anaemia) and thyroid hormone tests. Depending on your age and symptoms, a specially indicated test may be added. Most women get an answer at the first or second visit.",
        ],
      },
      {
        id: "treatment",
        h: "Treatment is tailored, not one-size-fits-all",
        p: [
          "If the cause is a fibroid, we discuss whether it can be monitored, treated with medication, or removed laparoscopically — depending on its size, position and your plans for pregnancy. If it is hormonal, cycle-regulating treatment or a hormone-releasing intrauterine device may be options. Anaemia is corrected with iron and follow-up. The point is simple: find the cause, treat the cause, and check that the bleeding actually settles.",
        ],
      },
    ],
  },
  {
    slug: "laparoscopic-gynae-surgery",
    title: "Laparoscopic gynaec surgery: what to expect before, during and after",
    category: "Surgery",
    date: "Reviewed December 2026",
    read: "6 min read",
    img: "doctor-consult",
    excerpt:
      "Keyhole surgery has changed gynaec care — smaller cuts, less pain, quicker recovery. Here is a clear walkthrough of how it works, who it suits and what recovery really looks like.",
    takeaways: [
      "Laparoscopy uses 3–4 tiny incisions and a camera instead of one large cut.",
      "Common procedures: fibroid removal, ovarian cyst removal, hysterectomy, ectopic pregnancy and tubal surgery.",
      "Most women go home within 1–2 days and are back to desk work in about 1–2 weeks.",
    ],
    sections: [
      {
        id: "what",
        h: "What laparoscopic surgery is",
        p: [
          "Laparoscopy is surgery through a few small cuts — typically 0.5 to 1 cm — through which a thin telescope with a camera and fine instruments are passed. The abdomen is gently filled with carbon dioxide gas to create space, so the surgeon can see the organs magnified on a screen and operate with precision. Hysteroscopy is the same idea for the inside of the uterus, using a camera passed through the natural opening — no cuts at all.",
        ],
      },
      {
        id: "procedures",
        h: "Common procedures done laparoscopically",
        list: [
          "Laparoscopic myomectomy — removing fibroids while preserving the uterus",
          "Laparoscopic ovarian cystectomy — removing cysts and preserving ovarian tissue",
          "Laparoscopic hysterectomy — removing the uterus through keyhole surgery",
          "Surgery for ectopic pregnancy",
          "Tubal surgery and treatment of endometriosis or adhesions",
          "Hysteroscopic removal of polyps, fibroids inside the cavity, a septum or adhesions",
        ],
      },
      {
        id: "better",
        h: "Laparoscopy vs open surgery",
        p: [
          "Compared with a large abdominal incision, laparoscopy usually means less pain after surgery, less blood loss, a shorter hospital stay, a smaller scar and a faster return to normal activity. It is not right for every situation — very large fibroids, previous multiple surgeries or certain emergencies may require open or vaginal approaches. Dr. Gurnule has performed 1,000+ laparoscopic and hysteroscopic procedures and will tell you honestly if your case is suitable.",
        ],
      },
      {
        id: "prep",
        h: "Before surgery",
        list: [
          "Pre-operative checks: blood tests, ECG and any required medical clearances",
          "Medicines: tell us about blood thinners, diabetes or thyroid medicines — some need adjusting",
          "Fasting: usually nothing to eat for 6–8 hours before surgery; clear fluids may be allowed earlier",
          "Arrange someone to accompany you home and help for the first 24–48 hours",
        ],
      },
      {
        id: "recovery",
        h: "Recovery, realistically",
        p: [
          "You will be up and walking within a few hours. Mild shoulder or back ache from the gas is common for a day or two. Most women go home the same day or the next day, take simple painkillers for 2–4 days, and return to desk work in about 1–2 weeks. Heavy lifting and intercourse are usually avoided for 4–6 weeks. You will be given clear wound-care instructions and a follow-up date before discharge — and a number to call if anything worries you.",
        ],
      },
    ],
  },
  {
    slug: "first-trimester-checklist",
    title: "Your first-trimester checklist: scans, tests and warning signs not to ignore",
    category: "Pregnancy",
    date: "Reviewed December 2026",
    read: "6 min read",
    img: "pregnancy",
    excerpt:
      "A positive home test is the start of a series of small, important steps. Here is a calm, practical guide to what happens in the first 12 weeks — and the symptoms that mean 'come in now'.",
    takeaways: [
      "Book your first antenatal visit as soon as the test is positive — ideally before 10 weeks.",
      "Folic acid, a dating scan, blood group, haemoglobin, sugar and infection screening form the core of early care.",
      "Severe pain, heavy bleeding or fainting in early pregnancy needs same-day medical attention.",
    ],
    sections: [
      {
        id: "first-visit",
        h: "Your first visit (before 10 weeks)",
        p: [
          "The first visit confirms the pregnancy, estimates your due date and sets a baseline. Expect a detailed history — past pregnancies, medicines, chronic conditions, family history — a blood pressure and weight check, and a dating scan if you are at least 6–7 weeks along. Bring any previous reports and a list of all medicines you take.",
        ],
      },
      {
        id: "tests",
        h: "Tests usually offered in early pregnancy",
        list: [
          "Blood group and Rh typing",
          "Complete blood count (haemoglobin, platelets)",
          "Blood sugar — fasting and/or HbA1c, or a glucose challenge later",
          "Thyroid function (TSH)",
          "HIV, hepatitis B and syphilis screening",
          "Urine routine examination",
          "Dating ultrasound (and a subsequent 11–13 week NT scan)",
        ],
      },
      {
        id: "do",
        h: "Everyday do's",
        list: [
          "Folic acid 400–500 mcg daily until at least 12 weeks — start as soon as you know",
          "Eat normally and often; small frequent meals help with nausea",
          "Stay hydrated and rest when your body asks",
          "Light activity such as walking is healthy; avoid contact sports and high-risk activities",
          "Ask before taking any medicine, including herbal or ayurvedic products",
          "Avoid alcohol and smoking completely",
        ],
      },
      {
        id: "warning",
        h: "Warning signs — come in the same day",
        list: [
          "Bleeding heavier than light spotting, or passing clots",
          "Severe one-sided lower abdominal pain",
          "Fainting, dizziness or shoulder-tip pain",
          "Fever above 38°C",
          "Persistent vomiting with inability to keep fluids down",
          "Painful or burning urination",
        ],
        pAfter: [
          "Do not wait for a scheduled appointment with any of these. Go to the nearest hospital if the clinic is closed.",
        ],
      },
    ],
  },
  {
    slug: "fibroids-surgery-or-watch",
    title: "Fibroids: do they always need surgery? A clear guide to your options",
    category: "Gynaecology",
    date: "Reviewed December 2026",
    read: "5 min read",
    img: "mother-baby",
    excerpt:
      "Up to one in three women has a fibroid, and most never need an operation. Here is how decisions are actually made — based on symptoms, size, location and your plans for pregnancy.",
    takeaways: [
      "Most fibroids are harmless and can be monitored safely without treatment.",
      "Treatment depends on symptoms, growth, location and whether you want to conceive.",
      "When surgery is needed, laparoscopic myomectomy can remove fibroids while keeping the uterus.",
    ],
    sections: [
      {
        id: "what",
        h: "What fibroids are",
        p: [
          "Fibroids (leiomyomas) are non-cancerous growths of the uterine muscle. They are extremely common — roughly one in three women will have one at some point — and they usually shrink after menopause. They are not cancer, and they very rarely turn cancerous.",
        ],
      },
      {
        id: "symptoms",
        h: "When a fibroid actually matters",
        p: [
          "Most fibroids cause no symptoms and are found incidentally on a scan. Symptoms depend more on where the fibroid sits than on its size:",
        ],
        list: [
          "Heavy or prolonged periods, sometimes with clots and anaemia",
          "Pelvic pressure, a feeling of fullness or frequent urination",
          "Pain during periods or sex",
          "A visibly enlarged lower abdomen",
          "Difficulty conceiving or repeated miscarriage (less common, but possible)",
        ],
      },
      {
        id: "options",
        h: "Three honest options",
        list: [
          "Watch and wait — for fibroids without symptoms, a scan every 6–12 months is often all that is needed.",
          "Medication — to reduce bleeding and pain, or to shrink fibroids for a period before surgery. This does not remove the fibroid permanently.",
          "Surgery — myomectomy (removing only the fibroids, keeping the uterus) for heavy symptoms or fertility; hysterectomy (removing the uterus) for very large fibroids or when family is complete. Laparoscopic myomectomy is often possible for suitable fibroids, with smaller scars and faster recovery.",
        ],
      },
      {
        id: "decision",
        h: "How the decision is made",
        p: [
          "Bring your scan report. We review the number, size and location of fibroids, your symptoms, your haemoglobin, and — most importantly — whether you want to become pregnant. A fibroid that causes no trouble does not need to be chased; one that is causing heavy bleeding and anaemia does. You will get a recommendation with reasons, and time to think it over.",
        ],
      },
    ],
  },
];

export const navLinks = [
  { href: "/index.html", label: "Home", key: "home" },
  { href: "/about.html", label: "About", key: "about" },
  { href: "/services.html", label: "Services", key: "services" },
  { href: "/pregnancy-care.html", label: "Pregnancy", key: "pregnancy" },
  { href: "/laparoscopic-surgery.html", label: "Surgery", key: "surgery" },
  { href: "/fertility-pcos.html", label: "Fertility & PCOS", key: "fertility" },
  { href: "/health.html", label: "Health", key: "health" },
  { href: "/contact.html", label: "Contact", key: "contact" },
];

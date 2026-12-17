import { site } from "../data.mjs";
import { icon, esc } from "../layout.mjs";
import { phero, ctaBand, dueCalc, img, faqBlock } from "../components.mjs";

const visitSchedule = [
  ["Before 10 wks", "First antenatal visit", "Confirm the pregnancy, estimate the due date, check blood pressure, weight and haemoglobin, and order your baseline blood tests and urine test. Bring every medicine you take."],
  ["11–13 wks", "NT scan & first-trimester screening", "A detailed scan to date the pregnancy and assess early anatomy, with a blood test for chromosomal risk if you choose it."],
  ["18–20 wks", "Anomaly scan", "A detailed head-to-toe scan of the baby's development. Also when many families choose to find out the baby's sex — remember sex determination is not permitted in India, so the sonographer will not disclose it."],
  ["24–28 wks", "Diabetes screening & growth check", "A glucose test for gestational diabetes, a haemoglobin check, and a growth scan. This is also the time to discuss your birth preferences."],
  ["28–36 wks", "Two-weekly visits & birth planning", "Blood pressure, weight, baby's growth and position, movement counting, and a written delivery plan — including where you will deliver and your pain-relief options."],
  ["36–40 wks", "Weekly visits", "Weekly checks until delivery. Watch for the signs of labour — and know exactly when to come in."],
  ["After birth", "Postnatal checks", "A check around day 5–7 for healing, feeding and mood, and a full review at 6 weeks — with contraception and spacing advice."],
  ["Anytime", "Same-day help for warning signs", "Heavy bleeding, severe pain, fever, water leaking or reduced baby movements — come in or go to the nearest hospital immediately; do not wait for your next visit."],
];

const redFlags = [
  "Bleeding from the vagina (any amount after 20 weeks)",
  "Severe or continuous abdominal pain",
  "Severe headache, blurred vision or swelling of face and hands",
  "Sudden gush or trickle of fluid — water breaking",
  "Baby's movements reduced or noticeably different",
  "Fever above 38°C, burning urination or painful cramps",
  "Persistent vomiting and inability to keep fluids down",
  "Fainting, breathlessness or chest pain",
];

const pregFaqs = [
  { q: "When should I book my first pregnancy appointment?", a: "As soon as a home test is positive — ideally before 10 weeks. Early care sets up your dating scan, confirms your blood group and haemoglobin, starts folic acid and screens for conditions that are easier to manage early." },
  { q: "Can I have a normal delivery after a previous C-section?", a: "In selected cases, yes — called a VBAC (vaginal birth after caesarean). It depends on why the previous C-section was done, the scar, the baby's size and position, and the facility available. It is a conversation to have by 36 weeks so a safe plan is in place." },
  { q: "What pain-relief options are available during labour?", a: "Options range from breathing and support techniques to epidural analgesia (painless delivery), depending on your preference, the hospital and availability at the time. We discuss all of it in your third-trimester visit so there are no surprises." },
  { q: "How long will I stay in hospital after delivery?", a: "A normal delivery is usually 1–2 days and a C-section 3–4 days, unless there is a reason for closer monitoring. Discharge plans, wound care and follow-up are explained before you go home." },
  { q: "Do you support breastfeeding after delivery?", a: "Yes — early skin-to-skin contact, help with latch and positioning, and follow-up on supply and feeding problems. Postnatal visits are as much about the mother's recovery as the baby's health." },
];

export function pregnancyPage() {
  return `
${phero({
  crumbs: [["Home", "/index.html"], ["Pregnancy Care"]],
  title: "Pregnancy care that keeps you <em>informed</em> at every step",
  lead: "Antenatal check-ups, scan coordination, a written delivery plan and postnatal support — from your first positive test to the weeks after birth, at Maya Women's Clinic, Chandrapur.",
  chips: ["First visit before 10 weeks", "Normal & C-section delivery", "High-risk pregnancy monitoring", "Postnatal care"],
  imgName: "pregnancy",
  imgAlt: "A woman's hands resting on her pregnant belly",
})}

<section class="sec">
  <div class="wrap">
    <div class="sec__head reveal">
      <span class="eyebrow">What's included</span>
      <h2>One team for the whole journey</h2>
      <p class="lead">Pregnancy care is more than checking the baby's heartbeat. It is blood pressure, sugar, haemoglobin, scans, a birth plan and the confidence to know when something is not right.</p>
    </div>
    <div class="svc-grid svc-grid--2">
      <article class="svc svc--pregnancy reveal">
        <div class="svc__top"><span class="svc__ico">${icon("heart")}</span><span class="svc__tag">Every visit</span></div>
        <h3>Antenatal care</h3>
        <p>Trimester-by-trimester check-ups: BP, weight, sugar screening, haemoglobin, fetal heartbeat, urine tests and scan coordination — plus honest answers to your questions.</p>
        <div class="svc__links"><button type="button" class="svc__more" data-service="antenatal-care">Learn more ${icon("arrow")}</button><a class="svc__book" href="#" data-book data-reason="Pregnancy care" data-notes="Interested in: Antenatal care" data-source="pregnancy-card">Book</a></div>
      </article>
      <article class="svc svc--pregnancy reveal" style="--d:80ms">
        <div class="svc__top"><span class="svc__ico">${icon("baby")}</span><span class="svc__tag">Birth</span></div>
        <h3>Labour &amp; delivery</h3>
        <p>Support for normal vaginal birth where it is safe, a documented birth plan, pain-relief options discussed in advance, and planned or emergency C-section when needed.</p>
        <div class="svc__links"><button type="button" class="svc__more" data-service="labour-delivery">Learn more ${icon("arrow")}</button><a class="svc__book" href="#" data-book data-reason="Pregnancy care" data-notes="Interested in: Labour & delivery" data-source="pregnancy-card">Book</a></div>
      </article>
      <article class="svc svc--pregnancy reveal">
        <div class="svc__top"><span class="svc__ico">${icon("shield")}</span><span class="svc__tag">Closer monitoring</span></div>
        <h3>High-risk pregnancy</h3>
        <p>More frequent visits and growth scans for twins, gestational diabetes, high blood pressure, thyroid disease, previous C-section or a history of pregnancy loss — with hospital referral if needed.</p>
        <div class="svc__links"><button type="button" class="svc__more" data-service="high-risk-pregnancy">Learn more ${icon("arrow")}</button><a class="svc__book" href="#" data-book data-reason="Pregnancy care" data-notes="Interested in: High-risk pregnancy care" data-source="pregnancy-card">Book</a></div>
      </article>
      <article class="svc svc--pregnancy reveal" style="--d:80ms">
        <div class="svc__top"><span class="svc__ico">${icon("sparkle")}</span><span class="svc__tag">After birth</span></div>
        <h3>Postnatal care</h3>
        <p>Wound and stitch checks, breastfeeding support, blood pressure and haemoglobin review, mood screening and contraception planning — for the mother, not just the baby.</p>
        <div class="svc__links"><button type="button" class="svc__more" data-service="postnatal-care">Learn more ${icon("arrow")}</button><a class="svc__book" href="#" data-book data-reason="Postnatal check" data-notes="Interested in: Postnatal care" data-source="pregnancy-card">Book</a></div>
      </article>
    </div>
  </div>
</section>

<section class="sec sec--tint" id="due-date">
  <div class="wrap">
    <div class="sec__head sec__head--center reveal">
      <span class="eyebrow eyebrow--plain">Free tool</span>
      <h2>Calculate your due date</h2>
      <p class="lead">Enter the first day of your last period. You will also see how many weeks along you are and the scan milestones ahead.</p>
    </div>
    <div class="reveal">${dueCalc()}</div>
  </div>
</section>

<section class="sec">
  <div class="wrap split">
    <div class="split__body reveal">
      <span class="eyebrow">The road ahead</span>
      <h2>A typical pregnancy visit schedule</h2>
      <p>Every pregnancy is different, and your schedule is adjusted for your health, the baby's growth and any complications. This is what most low-risk pregnancies look like at our clinic.</p>
      <p style="font-size:.84rem;color:var(--muted)">Schedules are indicative. High-risk pregnancies are seen more often; your actual plan is recorded in your antenatal card.</p>
      <button type="button" class="btn btn--primary" data-book data-source="pregnancy-schedule" data-reason="Pregnancy care">${icon("calendar")} Book your first visit</button>
    </div>
    <div class="tl reveal" style="--d:100ms;max-width:620px">
      ${visitSchedule.map((v) => `<div class="tl__item"><span class="tl__when">${esc(v[0])}</span><div class="tl__body"><h3>${esc(v[1])}</h3><p>${esc(v[2])}</p></div></div>`).join("\n      ")}
    </div>
  </div>
</section>

<section class="sec sec--tight">
  <div class="wrap">
    <div class="flags reveal">
      <h3>${icon("plus")} Warning signs — do not wait for your next visit</h3>
      <p>Go to the nearest hospital immediately if you notice any of the following. Call the clinic if you can and we will guide you while you travel.</p>
      <ul>
        ${redFlags.map((f) => `<li>${esc(f)}</li>`).join("\n        ")}
      </ul>
    </div>
  </div>
</section>

<section class="sec sec--blush">
  <div class="wrap split split--rev">
    <div class="split__media reveal">
      ${img("newborn", "A sleeping newborn baby")}
      <div class="split__badge"><b>C-section</b><span>planned or emergency — with a clear reason explained</span></div>
    </div>
    <div class="split__body reveal" style="--d:100ms">
      <span class="eyebrow">If surgery is needed</span>
      <h2>A C-section is a decision, not a default</h2>
      <p>For most low-risk pregnancies, a normal vaginal delivery is the safest option for mother and baby — and that is what we aim for. A caesarean is recommended only when there is a clear medical reason: the baby's position, placenta position, labour not progressing, fetal distress, twins, or certain health conditions.</p>
      <ul class="ticks">
        <li>${icon("check")} <span><strong>Planned C-section</strong> — scheduled in advance for a known reason, with time to prepare</span></li>
        <li>${icon("check")} <span><strong>Emergency C-section</strong> — when the baby or mother needs delivery quickly and safely</span></li>
        <li>${icon("check")} <span><strong>Recovery plan</strong> — pain control, wound care, movement, feeding support and a follow-up date before discharge</span></li>
        <li>${icon("check")} <span><strong>VBAC assessed</strong> — a trial of normal delivery after a previous C-section, where it is safe</span></li>
      </ul>
      <button type="button" class="btn btn--primary" data-book data-source="c-section-section" data-reason="Pregnancy care" data-notes="Question about delivery / C-section">Discuss my delivery options</button>
    </div>
  </div>
</section>

<section class="sec">
  <div class="wrap" style="max-width:900px">
    <div class="sec__head sec__head--center reveal">
      <span class="eyebrow eyebrow--plain">Pregnancy questions</span>
      <h2>What expectant mothers ask us most</h2>
    </div>
    <div class="reveal">
      ${pregFaqs.map((f) => `<details class="acc"><summary>${esc(f.q)} ${icon("chevron")}</summary><div class="acc__body"><p>${esc(f.a)}</p></div></details>`).join("\n      ")}
    </div>
  </div>
</section>

${ctaBand({ eyebrow: "Expecting?", title: "Start your antenatal care early — ideally before 10 weeks", text: "Book a first visit with Dr. Amit Gurnule. Bring your home test, any previous scans and a list of your medicines. We will confirm the dates, order the right baseline tests and set up your scan schedule.", primary: "Book antenatal care" })}
`;
}

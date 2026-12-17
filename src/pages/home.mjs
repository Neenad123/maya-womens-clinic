import { site, services, featuredServices, concerns, stats, pillarItems, journey, articles } from "../data.mjs";
import { asset, icon, esc, waLink, WA_DEFAULT } from "../layout.mjs";
import { serviceCard, postCard, reviewsBlock, mythsBlock, faqBlock, ctaBand, dueCalc, stars, img } from "../components.mjs";

const dotGrid = Array.from({ length: 20 }, (_, i) => `<circle cx="${(i % 5) * 16 + 6}" cy="${Math.floor(i / 5) * 16 + 6}" r="2.6"/>`).join("");
const marqueeItems = [
  "PCOS & hormonal health",
  "High-risk pregnancy",
  "Laparoscopic & hysteroscopic surgery",
  "Infertility evaluation",
  "Fibroids & ovarian cysts",
  "Labour & delivery",
  "Ultrasound & colposcopy",
  "Adolescent gynaecology",
];
const marqueeGroup = marqueeItems.map((m) => `<span class="marquee__item">${esc(m)} <i></i></span>`).join("");

export function homePage() {
  return `
<section class="hero">
  <div class="wrap hero__in">
    <div class="hero__copy">
      <span class="hero__eyebrow"><b>${icon("heart")}</b> Maya Women's Clinic · Chandrapur</span>
      <h1>Expert women's health care, <em>with time for every question.</em></h1>
      <p class="hero__sub"><strong>Dr. Amit Gurnule</strong> — MBBS, MS (Obstetrics &amp; Gynaecology), FMAS — brings 17+ years of experience in pregnancy care, gynaecological surgery and fertility to Chandrapur, with a second clinic in Nagpur.</p>
      <div class="hero__cta">
        <button type="button" class="btn btn--primary btn--lg" data-book data-source="hero">${icon("calendar")} Book an appointment</button>
        <a class="btn btn--outline btn--lg" href="tel:${site.phoneTel}">${icon("phone")} ${esc(site.phoneDisplay)}</a>
      </div>
      <div class="hero__trust">
        <div class="trust-rate">
          <span class="trust-rate__stars">${stars()}</span>
          <span class="trust-rate__txt"><strong>${site.rating.value} on Google</strong>${site.rating.count} patient reviews</span>
        </div>
        <span class="trust-sep" aria-hidden="true"></span>
        <div class="trust-item"><strong>${site.experience} years</strong>in obstetrics &amp; gynaecology</div>
      </div>
    </div>
    <div class="hero__media">
      <div class="hero__blob" aria-hidden="true"></div>
      <svg class="hero__ring" viewBox="0 0 120 120" fill="none" stroke="currentColor" aria-hidden="true"><circle cx="60" cy="60" r="52" stroke-width="1.5" stroke-dasharray="3 7"/><circle cx="60" cy="60" r="36" stroke-width="1.2"/><circle cx="60" cy="60" r="20" stroke-width="1" stroke-dasharray="2 5"/></svg>
      <svg class="hero__dot" viewBox="0 0 80 80" fill="currentColor" aria-hidden="true">${dotGrid}</svg>
      <div class="hero__frame hero__frame--doc">${img("doctor.png", "Dr. Amit Gurnule, obstetrician and gynaecologist at Maya Women's Clinic, Chandrapur", "", true)}</div>
      <div class="hero__card hero__card--rating">
        <div><span class="stars">${stars()}</span><b>5.0 on Google</b><small>${site.rating.count} patient reviews</small></div>
      </div>
      <div class="hero__card hero__card--open">
        <span class="pulse-dot" aria-hidden="true"></span>
        <div><small>Clinic hours</small><b>Mon–Sat · 10:30 AM – 9 PM</b></div>
      </div>
      <div class="hero__card hero__card--doc">
        <span class="hero__avatar"><img src="${asset("/assets/img/doctor-avatar.jpg")}" alt="" width="42" height="42"></span>
        <div><b>Dr. Amit Gurnule</b><small>MBBS · MS (OBG) · FMAS</small></div>
      </div>
    </div>
  </div>
</section>

<div class="marquee" aria-hidden="true"><div class="marquee__track">${marqueeGroup}${marqueeGroup}</div></div>

<section class="sec sec--tight sec--dark" aria-label="Clinic at a glance">
  <div class="wrap">
    <div class="stats">
      ${stats.map((s, i) => `<div class="stats__item reveal" style="--d:${i * 70}ms"><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join("\n      ")}
    </div>
  </div>
</section>

<section class="sec" id="start">
  <div class="wrap">
    <div class="sec__head reveal">
      <span class="eyebrow">Start here</span>
      <h2>What brings you in today?</h2>
      <p class="lead">Pick the concern that is closest to yours. We will tell you what it usually means, how soon to come in, and which service fits — no forms, no sign-up.</p>
    </div>
    <div class="finder reveal" data-finder>
      <div>
        <p class="finder__q">Choose a concern</p>
        <div class="finder__chips">
          ${concerns.map((c, i) => `<button type="button" class="fchip" data-concern="${c.id}" aria-pressed="false">${icon("plus")} ${esc(c.label)}</button>`).join("\n          ")}
        </div>
        <p class="finder__note">${icon("shield")} <span>These are general guides, not a diagnosis. If you are unsure, book a consultation and we will work it out together.</span></p>
      </div>
      <div class="finder__out" aria-live="polite">
        <p class="finder__placeholder">${icon("heart")}Choose what is bothering you and a short, clear guide will appear here — including when to see a doctor and how to book.</p>
      </div>
    </div>
  </div>
</section>

<section class="sec sec--tint" id="services-preview">
  <div class="wrap">
    <div class="sec__head sec__head--row reveal">
      <div>
        <span class="eyebrow">What we treat</span>
        <h2>Complete care for every stage of a woman's life</h2>
        <p class="lead">From the first antenatal visit to menopause and minimally invasive surgery — assessed carefully, explained clearly, treated only as needed.</p>
      </div>
      <a class="btn btn--outline" href="/services.html">All ${services.length} services ${icon("arrow")}</a>
    </div>
    <div class="svc-grid">
      ${featuredServices.map((s, i) => serviceCard(s, i)).join("\n      ")}
    </div>
  </div>
</section>

<section class="sec">
  <div class="wrap split">
    <div class="split__media reveal">
      <div class="doc-panel">${img("doctor.png", "Dr. Amit Gurnule, MBBS, MS (Obstetrics & Gynaecology), FMAS")}</div>
      <div class="split__badge"><b>${site.experience}</b><span>years of experience in obstetrics &amp; gynaecology</span></div>
    </div>
    <div class="split__body reveal" style="--d:120ms">
      <span class="eyebrow">Meet your doctor</span>
      <h2>Dr. Amit Gurnule</h2>
      <p style="font-weight:700;color:var(--rose-d);font-size:.9rem;letter-spacing:.04em;text-transform:uppercase;margin-bottom:12px">${esc(site.role)}</p>
      <p>Dr. Gurnule completed his <strong>MBBS from IGGMC Nagpur</strong> and his <strong>MS in Obstetrics &amp; Gynaecology from Seth G. S. Medical College &amp; KEM Hospital, Mumbai</strong> — one of India's most demanding OBGY training programmes. He followed that with fellowships in <strong>advanced gynaecological laparoscopic surgery, ultrasonography and colposcopy</strong>, and holds the <strong>FMAS</strong> credential in minimal access surgery.</p>
      <p>Today he divides his time between Maya Women's Clinic in Chandrapur and Nagpur, sees everything from routine antenatal checks to complex laparoscopic cases, and is known for something simpler: explaining things properly and not rushing a consultation.</p>
      <ul class="ticks">
        <li>${icon("check")} MBBS — Indira Gandhi Government Medical College, Nagpur</li>
        <li>${icon("check")} MS (OBGY) — Seth G. S. Medical College &amp; KEM Hospital, Mumbai</li>
        <li>${icon("check")} Fellow, Advanced Gynaec Laparoscopic Surgery · Ultrasonography &amp; Colposcopy</li>
      </ul>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <a class="btn btn--outline" href="/about.html">More about Dr. Gurnule ${icon("arrow")}</a>
        <button type="button" class="btn btn--primary" data-book data-source="about-preview">Book a consultation</button>
      </div>
    </div>
  </div>
</section>

<section class="sec sec--blush">
  <div class="wrap">
    <div class="sec__head sec__head--center reveal">
      <span class="eyebrow eyebrow--plain">Why women choose Maya</span>
      <h2>Care that is thorough, honest and unhurried</h2>
    </div>
    <div class="pillars">
      ${pillarItems.map((p, i) => `<article class="pillar reveal" style="--d:${i * 70}ms">
        <div class="pillar__n"><span>0${i + 1}</span>${icon(p.icon)}</div>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.text)}</p>
      </article>`).join("\n      ")}
    </div>
  </div>
</section>

<section class="sec sec--dark" id="journey">
  <div class="wrap">
    <div class="sec__head sec__head--center reveal">
      <span class="eyebrow eyebrow--light">How your visit works</span>
      <h2>From first message to follow-up</h2>
      <p class="lead">A clear, four-step pathway — so you always know what happens next.</p>
    </div>
    <div class="journey">
      ${journey.map((j, i) => `<article class="jstep reveal" style="--d:${i * 80}ms">
        <span class="jstep__n">${esc(j.step)}</span>
        <h3>${esc(j.title)}</h3>
        <p>${esc(j.text)}</p>
      </article>`).join("\n      ")}
    </div>
  </div>
</section>

<section class="sec" id="due-date">
  <div class="wrap">
    <div class="sec__head sec__head--center reveal">
      <span class="eyebrow eyebrow--plain">Free tool</span>
      <h2>Pregnant? See your due date and what comes next</h2>
      <p class="lead">A moment of clarity in the first trimester — your estimated due date, current week, and the scan and visit milestones ahead.</p>
    </div>
    <div class="reveal">
      ${dueCalc()}
    </div>
    <p style="text-align:center;font-size:.86rem;color:var(--muted);margin-top:20px">Expecting? <button type="button" class="linkbtn" data-book data-source="due-calc" data-reason="Pregnancy care">Book your first antenatal visit</button> — ideally before 10 weeks.</p>
  </div>
</section>

${reviewsBlock()}

${mythsBlock()}

<section class="sec">
  <div class="wrap">
    <div class="sec__head sec__head--row reveal">
      <div>
        <span class="eyebrow">Health library</span>
        <h2>Clear answers to the questions women actually search</h2>
        <p class="lead">Written and reviewed for patients — no jargon, no scare tactics.</p>
      </div>
      <a class="btn btn--outline" href="/health.html">All guides ${icon("arrow")}</a>
    </div>
    <div class="posts">
      ${articles.slice(0, 3).map((a, i) => postCard(a, i)).join("\n      ")}
    </div>
  </div>
</section>

${faqBlock()}

${ctaBand()}
`;
}

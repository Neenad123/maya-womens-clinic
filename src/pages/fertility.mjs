import { site } from "../data.mjs";
import { icon, esc } from "../layout.mjs";
import { phero, ctaBand, ovulationCalc, img } from "../components.mjs";

const quizQs = [
  "Are your periods often more than 35 days apart, or do you skip months?",
  "Do you have acne that has continued or worsened after your teens?",
  "Do you have excess hair growth on the face, chest, back or inner thighs?",
  "Are you noticing thinning hair on the scalp?",
  "Do you have dark, velvety skin patches on the neck, underarms or groin?",
  "Do you gain weight easily — especially around the tummy — and find it hard to lose?",
  "Have you been trying to conceive for 12 months or more without success?",
  "Has an ultrasound ever mentioned “polycystic ovaries”?",
];

const workup = [
  ["01", "History & cycle mapping", "When your periods started, how regular they are, medicines, weight history, family history of PCOS or early menopause, and for couples — how long you have been trying."],
  ["02", "Ovulation & hormone tests", "Blood tests for thyroid, prolactin, FSH/LH, AMH where relevant, and progesterone to confirm ovulation. Fasting sugar or HbA1c and cholesterol are checked too."],
  ["03", "Tubal patency (HSG)", "A simple X-ray test that checks whether the fallopian tubes are open — often the missing piece when ovulation seems fine but conception does not happen."],
  ["04", "Semen analysis", "Fertility is a couple's assessment. A semen analysis is quick, painless and done first — not last — because male factors contribute in roughly half of couples."],
  ["05", "A plan, step by step", "Many couples need only timed intercourse with ovulation tracking. Others need ovulation induction. If needed, we refer for IUI or IVF with a clear summary of what has been tried."],
];

export function fertilityPage() {
  return `
${phero({
  crumbs: [["Home", "/index.html"], ["Fertility & PCOS"]],
  title: "Trying to conceive? Start with <em>answers,</em> not guesswork",
  lead: "Irregular periods, PCOS and difficulty conceiving are common — and very often treatable. At Maya Women's Clinic we investigate step by step, for both partners, and build a plan around your age, your cycles and your goals.",
  chips: ["Couple-based fertility work-up", "PCOS diagnosis & treatment", "Ovulation tracking", "HSG & semen analysis", "IUI / IVF referral when needed"],
  imgName: "family",
  imgAlt: "Parents holding their baby",
})}

<section class="sec">
  <div class="wrap">
    <div class="sec__head reveal">
      <span class="eyebrow">When to see a doctor</span>
      <h2>How long should we keep trying before getting checked?</h2>
      <p class="lead">Timing depends on age and your cycles. Earlier assessment is always reasonable if something does not feel right.</p>
    </div>
    <div class="info-grid">
      <article class="info reveal">
        <span class="svc__ico" style="background:var(--gold-l);color:#9a6a17">${icon("clock")}</span>
        <h3>Under 35 · after 12 months</h3>
        <p>If you have not conceived after a year of regular, unprotected sex, a basic fertility assessment for both partners is recommended.</p>
      </article>
      <article class="info reveal" style="--d:80ms">
        <span class="svc__ico" style="background:var(--gold-l);color:#9a6a17">${icon("sparkle")}</span>
        <h3>35 or older · after 6 months</h3>
        <p>Egg quantity and quality decline with age, so we do not wait a full year. Earlier evaluation leaves more options open.</p>
      </article>
      <article class="info reveal" style="--d:160ms">
        <span class="svc__ico" style="background:var(--gold-l);color:#9a6a17">${icon("cycle")}</span>
        <h3>Sooner, if cycles are irregular</h3>
        <p>Periods more than 35 days apart, absent periods, very painful periods, known PCOS, previous pelvic surgery or a previous ectopic pregnancy — come early.</p>
      </article>
    </div>
  </div>
</section>

<section class="sec sec--tint">
  <div class="wrap split split--rev">
    <div class="split__media reveal">
      ${img("mother-baby", "A mother holding her baby")}
      <div class="split__badge"><b>Both</b><span>partners are assessed — male factors matter in about half of couples</span></div>
    </div>
    <div class="split__body reveal" style="--d:100ms">
      <span class="eyebrow">Fertility work-up</span>
      <h2>Five steps, in the right order</h2>
      <p>Fertility testing can become expensive and confusing if it is done in the wrong order. We start with the simplest, highest-yield questions and only move to advanced tests or treatment when the earlier steps point that way.</p>
      <ul class="ticks">
        <li>${icon("check")} No unnecessary tests — each one answers a specific question</li>
        <li>${icon("check")} Results explained together, as a couple, with a written plan</li>
        <li>${icon("check")} Honest advice on when IVF is — and is not — the right next step</li>
      </ul>
      <button type="button" class="btn btn--primary" data-book data-source="fertility-workup" data-reason="Fertility / trying to conceive" data-notes="Interested in fertility evaluation">${icon("calendar")} Book a fertility consultation</button>
    </div>
  </div>
</section>

<section class="sec sec--tight">
  <div class="wrap" style="max-width:900px">
    <div class="tl tl--wide">
      ${workup.map((w, i) => `<div class="tl__item reveal" style="--d:${i * 60}ms"><span class="tl__when">${esc(w[0])}</span><div class="tl__body"><h3>${esc(w[1])}</h3><p>${esc(w[2])}</p></div></div>`).join("\n      ")}
    </div>
  </div>
</section>

<section class="sec sec--blush" id="pcos-check">
  <div class="wrap">
    <div class="sec__head sec__head--center reveal">
      <span class="eyebrow eyebrow--plain">PCOS self-check</span>
      <h2>Could your symptoms point to PCOS?</h2>
      <p class="lead">Eight quick questions, about a minute. This is an awareness tool — not a diagnosis.</p>
    </div>
    <div class="quiz reveal" data-quiz>
      <form class="quiz__form" novalidate>
        <h3>Answer Yes or No</h3>
        <p>Think about the last 12 months. There are no wrong answers.</p>
        ${quizQs.map((q, i) => `<div class="q-row" data-q>
          <span>${i + 1}. ${esc(q)}</span>
          <div class="seg" role="radiogroup" aria-label="Question ${i + 1}">
            <label><input type="radio" name="q${i + 1}" value="yes"><span>Yes</span></label>
            <label><input type="radio" name="q${i + 1}" value="no"><span>No</span></label>
          </div>
        </div>`).join("\n        ")}
        <div class="quiz__foot">
          <small>${icon("lock")} Nothing you select is stored or sent anywhere — the result is calculated on this page.</small>
          <button type="submit" class="btn btn--primary">${icon("sparkle")} See my result</button>
        </div>
      </form>
      <div class="quiz__out" data-out aria-live="polite">
        <p class="quiz__placeholder"><b>Your result appears here</b>Answer all eight questions and press “See my result”. We will explain what your answers suggest and what the right next step is.</p>
      </div>
    </div>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    <div class="sec__head reveal">
      <span class="eyebrow">PCOS care</span>
      <h2>PCOS is manageable — with the right plan</h2>
      <p class="lead">Treatment depends on what bothers you most: cycles, acne and hair, weight, fertility or mood. It is rarely just one pill.</p>
    </div>
    <div class="info-grid">
      <article class="info reveal">
        <span class="svc__ico">${icon("cycle")}</span>
        <h3>Regular cycles</h3>
        <p>Combined hormonal pills or other cycle-regulating treatment to protect the uterine lining and make periods predictable — and to improve acne and unwanted hair over time.</p>
      </article>
      <article class="info reveal" style="--d:70ms">
        <span class="svc__ico" style="background:var(--gold-l);color:#9a6a17">${icon("sprout")}</span>
        <h3>Fertility support</h3>
        <p>When you want to conceive: weight and lifestyle support first where relevant, then ovulation induction (commonly letrozole), with follicle tracking by ultrasound and timed intercourse guidance.</p>
      </article>
      <article class="info reveal" style="--d:140ms">
        <span class="svc__ico" style="background:var(--sage-l);color:#3f7359">${icon("leaf")}</span>
        <h3>Metabolic health</h3>
        <p>Activity, sleep, a sensible diet and — for some women — metformin or inositol. Small, sustained changes improve insulin sensitivity even without large weight loss.</p>
      </article>
    </div>
    <p style="font-size:.83rem;color:var(--muted);margin-top:18px">Read more: <a href="/health/pcos-in-your-20s.html" style="font-weight:700">PCOS in your 20s — signs, tests and what actually helps</a>.</p>
  </div>
</section>

<section class="sec sec--tint" id="ovulation">
  <div class="wrap">
    <div class="sec__head sec__head--center reveal">
      <span class="eyebrow eyebrow--plain">Free tool</span>
      <h2>Know your fertile window</h2>
      <p class="lead">For regular cycles, this shows the six best days to try — and the next three cycles at a glance.</p>
    </div>
    <div class="reveal">${ovulationCalc()}</div>
  </div>
</section>

<section class="sec">
  <div class="wrap" style="max-width:900px">
    <div class="sec__head sec__head--center reveal">
      <span class="eyebrow eyebrow--plain">Small changes that help</span>
      <h2>What you can start before your first visit</h2>
    </div>
    <div class="reveal" style="background:#fff;border:1px solid var(--line);border-radius:26px;padding:clamp(22px,3vw,32px)">
      <ul class="ticks" style="margin:0">
        <li>${icon("check")} <span><strong>Track your cycles</strong> — note the first day of each period for 3 months. It turns a vague story into useful information.</span></li>
        <li>${icon("check")} <span><strong>Move 30 minutes a day</strong> — brisk walks, cycling, strength work. Aim for 150 minutes a week; it improves insulin sensitivity even without weight loss.</span></li>
        <li>${icon("check")} <span><strong>Cut sugary drinks first</strong> — before any drastic diet. Add protein and vegetables to each meal.</span></li>
        <li>${icon("check")} <span><strong>Protect 7–8 hours of sleep</strong> — poor sleep worsens insulin resistance and cravings.</span></li>
        <li>${icon("check")} <span><strong>Bring your partner</strong> — fertility is a shared assessment, and it helps to hear the plan together.</span></li>
      </ul>
    </div>
  </div>
</section>

${ctaBand({ eyebrow: "Fertility & PCOS", title: "One consultation can replace months of uncertainty", text: "Bring your cycle dates, any previous scans or hormone reports, and your partner if possible. You will leave with a clear diagnosis or a clear next step — not a shopping list of tests.", primary: "Book a fertility consultation" })}
`;
}

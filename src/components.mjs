import { site, services, reviews, myths, faqs, articles, categories } from "./data.mjs";
import { asset, icon, esc, waLink, WA_DEFAULT } from "./layout.mjs";

export const img = (name, alt, extra = "", eager = false) => {
  const file = /\.(png|jpe?g|webp)$/i.test(name) ? name : `${name}.jpg`;
  return `<img src="${asset(`/assets/img/${file}`)}" alt="${esc(alt)}" ${eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy" decoding="async"'} ${extra}>`;
};

export const stars = (n = 5) => Array.from({ length: n }, () => icon("star", "ico--solid")).join("");

const REASON_FOR_CARD = {
  "antenatal-care": "Pregnancy care",
  "labour-delivery": "Pregnancy care",
  "high-risk-pregnancy": "Pregnancy care",
  "postnatal-care": "Postnatal check",
  infertility: "Fertility / trying to conceive",
  "laparoscopic-surgery": "Second opinion for surgery",
  hysteroscopy: "Second opinion for surgery",
};

export function serviceCard(s, i = 0) {
  return `<article class="svc svc--${s.cat} reveal" style="--d:${(i % 3) * 70}ms" id="${s.id}" data-cat="${s.cat}" data-id="${s.id}">
  <div class="svc__top"><span class="svc__ico">${icon(s.icon)}</span><span class="svc__tag">${esc(categories[s.cat].label)}</span></div>
  <h3>${esc(s.title)}</h3>
  <p>${esc(s.short)}</p>
  <div class="svc__links">
    <button type="button" class="svc__more" data-service="${s.id}" aria-label="More about ${esc(s.title)}">Learn more ${icon("arrow")}</button>
    <a class="svc__book" href="/contact.html#book" data-book data-source="service-card" data-reason="${REASON_FOR_CARD[s.id] || "New consultation"}" data-notes="Interested in: ${esc(s.title)}">Book</a>
  </div>
</article>`;
}

export function postCard(a, i = 0) {
  return `<article class="post reveal" style="--d:${(i % 3) * 70}ms">
  <a class="post__img" href="/health/${a.slug}.html" aria-label="${esc(a.title)}">${img(a.img, a.title)}</a>
  <div class="post__body">
    <div class="post__meta"><span>${esc(a.category)}</span><i></i><span>${esc(a.read)}</span></div>
    <h3><a href="/health/${a.slug}.html">${esc(a.title)}</a></h3>
    <p>${esc(a.excerpt)}</p>
    <a class="post__more" href="/health/${a.slug}.html">Read the guide ${icon("arrow")}</a>
  </div>
</article>`;
}

export function phero({ crumbs = [], title, lead, chips = [], imgName, imgAlt, center = false, docPhoto = false }) {
  const crumbHtml = `<nav class="crumbs" aria-label="Breadcrumb">${crumbs
    .map((c, i) => (i < crumbs.length - 1 ? `<a href="${c[1]}">${esc(c[0])}</a><span>/</span>` : `<span aria-current="page" style="opacity:1;color:var(--ink-2);font-weight:600">${esc(c[0])}</span>`))
    .join("")}</nav>`;
  const media = docPhoto
    ? `<div class="phero__media phero__media--doc"><div class="doc-panel doc-panel--phero">${img("doctor.png", imgAlt || "Dr. Amit Gurnule", "", true)}</div></div>`
    : imgName
      ? `<div class="phero__media">${img(imgName, imgAlt || "", "", true)}</div>`
      : "";
  return `<section class="phero${center ? " phero--center" : ""}">
  <div class="wrap phero__in">
    <div>
      ${crumbHtml}
      <h1>${title}</h1>
      <p class="lead">${lead}</p>
      <div class="phero__cta">
        <button type="button" class="btn btn--primary btn--lg" data-book data-source="page-hero">${icon("calendar")} Book an appointment</button>
        <a class="btn btn--outline btn--lg" href="tel:${site.phoneTel}">${icon("phone")} ${esc(site.phoneDisplay)}</a>
      </div>
      ${chips.length ? `<div class="phero__chips">${chips.map((c) => `<span>${icon("check")} ${esc(c)}</span>`).join("")}</div>` : ""}
    </div>
    ${media}
  </div>
</section>`;
}

export function ctaBand({
  eyebrow = "Your next step",
  title = "Ready to see a gynaecologist who listens?",
  text = "Book a consultation with Dr. Amit Gurnule at Maya Women's Clinic, Chandrapur. Bring your reports and your questions — we will take it from there.",
  primary = "Book an appointment",
  note = "Mon–Sat · 10:30 AM – 9:00 PM",
} = {}) {
  return `<section class="sec sec--tight">
  <div class="wrap">
    <div class="cta reveal">
      <div>
        <span class="eyebrow eyebrow--light">${esc(eyebrow)}</span>
        <h2>${title}</h2>
        <p>${text}</p>
      </div>
      <div>
        <div class="cta__actions">
          <button type="button" class="btn btn--light btn--lg" data-book data-source="cta-band">${icon("calendar")} ${esc(primary)}</button>
          <a class="btn btn--wa btn--lg" href="${waLink(WA_DEFAULT)}" target="_blank" rel="noopener">${icon("whatsapp", "ico--solid")} WhatsApp</a>
        </div>
        <div class="cta__meta">${icon("clock")} ${esc(note)} · ${icon("pin")} near Jayant Talkies, Chandrapur · <a href="tel:${site.phoneTel}" style="color:#ffc9a8;font-weight:700">${esc(site.phoneDisplay)}</a></div>
      </div>
    </div>
  </div>
</section>`;
}

export function reviewsBlock() {
  return `<section class="sec sec--tint" id="reviews">
  <div class="wrap">
    <div class="sec__head sec__head--row reveal">
      <div>
        <span class="eyebrow">Patient voices</span>
        <h2>Trusted by women across Chandrapur</h2>
        <div class="rating-band">
          <span class="rating-band__score">${site.rating.value}</span>
          <div><span class="rating-band__stars">${stars()}</span><small><strong>${site.rating.count} Google reviews</strong> · Maya Women's Clinic, Chandrapur</small></div>
        </div>
      </div>
      <a class="btn btn--outline" href="${site.reviewLink}" target="_blank" rel="noopener">${icon("star")} Read all reviews on Google</a>
    </div>
    <div class="revs" data-revs>
      <div class="revs__track">
        ${reviews.map((r) => `<figure class="rev">
          <div class="rev__stars">${stars()}</div>
          <blockquote class="rev__text">${esc(r.text)}</blockquote>
          <figcaption class="rev__who"><span class="rev__av" aria-hidden="true">${esc(r.name.slice(0, 1).toUpperCase())}</span><span><b>${esc(r.name)}</b><span>${esc(r.meta)}</span></span></figcaption>
        </figure>`).join("")}
      </div>
      <div class="revs__nav">
        <div class="revs__dots" role="tablist" aria-label="Review pages"></div>
        <div class="revs__arrows">
          <button type="button" data-dir="prev" aria-label="Previous reviews">${icon("arrow")}</button>
          <button type="button" data-dir="next" aria-label="Next reviews">${icon("arrow")}</button>
        </div>
      </div>
    </div>
    <p style="font-size:.8rem;color:var(--muted);margin-top:14px">Reviews are quoted from the clinic's public Google Business Profile. Spelling and wording are as published.</p>
  </div>
</section>`;
}

export function faqBlock(list = faqs, id = "faq") {
  return `<section class="sec" id="${id}">
  <div class="wrap" style="max-width:900px">
    <div class="sec__head sec__head--center reveal">
      <span class="eyebrow eyebrow--plain">Questions, answered</span>
      <h2>Frequently asked questions</h2>
      <p class="lead">Everything patients usually ask before their first visit. Still unsure? Call the clinic — we are happy to help.</p>
    </div>
    <div class="reveal">
      ${list.map((f) => `<details class="acc"><summary>${esc(f.q)} ${icon("chevron")}</summary><div class="acc__body"><p>${esc(f.a)}</p></div></details>`).join("\n      ")}
    </div>
  </div>
</section>`;
}

export function mythsBlock() {
  return `<section class="sec sec--blush" id="myths">
  <div class="wrap">
    <div class="sec__head reveal">
      <span class="eyebrow">Myths vs facts</span>
      <h2>Six things women are told that are simply not true</h2>
      <p class="lead">Good decisions start with correct information. Tap any statement to see the facts.</p>
    </div>
    <div class="myths reveal">
      ${myths.map((m) => `<details class="myth"><summary><span class="tag">Myth</span><span>${esc(m.q)}</span>${icon("chevron")}</summary><div class="myth__a"><span class="tag">Fact</span><p>${esc(m.a)}</p></div></details>`).join("\n      ")}
    </div>
  </div>
</section>`;
}

export function dueCalc() {
  return `<div class="calc" data-calc="due">
  <form class="calc__form" novalidate>
    <span class="eyebrow eyebrow--plain">Due-date calculator</span>
    <h3>When is your baby due?</h3>
    <p>Enter the first day of your last period. We use Naegele's rule, adjusted for your cycle length.</p>
    <label class="field field--calc"><span>First day of last period</span><input type="date" name="lmp" required></label>
    <label class="field field--calc"><span>Average cycle length (days)</span><input type="number" name="cycle" min="21" max="45" value="28" inputmode="numeric"></label>
    <button type="submit" class="btn btn--primary">${icon("calendar")} Calculate my due date</button>
    <p class="calc__hint">${icon("shield")} An estimate for information only. Your dating scan remains the reference — and irregular cycles can shift the date.</p>
  </form>
  <div class="calc__out" data-out aria-live="polite">
    <p class="calc__placeholder"><b>Your due date appears here</b>Fill in the date on the left and we will show your estimated due date, how many weeks along you are today, and the key scan and visit milestones ahead.</p>
  </div>
</div>`;
}

export function ovulationCalc() {
  return `<div class="calc" data-calc="ovulation">
  <form class="calc__form" novalidate>
    <span class="eyebrow eyebrow--plain">Ovulation calculator</span>
    <h3>Find your fertile window</h3>
    <p>For a regular cycle, ovulation usually happens about 14 days before your next period. See your next three fertile windows.</p>
    <label class="field field--calc"><span>First day of last period</span><input type="date" name="lmp" required></label>
    <label class="field field--calc"><span>Average cycle length (days)</span><input type="number" name="cycle" min="21" max="45" value="28" inputmode="numeric"></label>
    <button type="submit" class="btn btn--primary">${icon("cycle")} Show my fertile window</button>
    <p class="calc__hint">${icon("shield")} Works best for regular cycles. If your cycles vary a lot, ovulation tracking with scans is more reliable — and worth discussing.</p>
  </form>
  <div class="calc__out" data-out aria-live="polite">
    <p class="calc__placeholder"><b>Your fertile days appear here</b>Enter your last period date to see the estimated ovulation day, the six-day fertile window, and the next three cycles at a glance.</p>
  </div>
</div>`;
}

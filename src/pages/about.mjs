import { site, credentials, stats, pillarItems, articles } from "../data.mjs";
import { icon, esc, waLink, WA_DEFAULT } from "../layout.mjs";
import { phero, ctaBand, img, faqBlock } from "../components.mjs";

export function aboutPage() {
  return `
${phero({
  crumbs: [["Home", "/index.html"], ["About Dr. Gurnule"]],
  title: "A gynaecologist who explains <em>before</em> he prescribes",
  lead: "MBBS from IGGMC Nagpur. MS in Obstetrics &amp; Gynaecology from KEM Hospital, Mumbai. Fellowships in laparoscopic surgery, ultrasonography and colposcopy. And 17+ years of putting patients at ease.",
  chips: ["MBBS — IGGMC Nagpur", "MS (OBGY) — KEM Mumbai", "FMAS", "17+ years experience"],
  docPhoto: true,
  imgAlt: "Dr. Amit Gurnule, obstetrician, gynaecologist and laparoscopic surgeon, Maya Women's Clinic Chandrapur",
})}

<section class="sec">
  <div class="wrap split split--rev">
    <div class="split__media reveal">
      ${img("hands", "A doctor's hands held comfortingly by a patient")}
      <div class="split__badge"><b>5.0★</b><span>from ${site.rating.count} Google reviews across Chandrapur</span></div>
    </div>
    <div class="split__body reveal" style="--d:100ms">
      <span class="eyebrow">His approach</span>
      <h2>“Let's first understand what is happening — then decide what, if anything, needs to be done.”</h2>
      <p>Women often arrive at Maya Women's Clinic after being told they need surgery, or after months of vague answers. Dr. Gurnule starts with the story: your cycles, your symptoms, your previous reports, what you have already tried. Examination and scans follow only where they will change the decision.</p>
      <p>That approach has a visible result in his reviews — patients repeatedly describe being treated successfully with medicines when surgery had been suggested elsewhere, and of leaving consultations with their questions actually answered.</p>
      <ul class="ticks ticks--light" style="margin-top:22px">
        <li style="color:var(--ink-2)">${icon("check")} Second opinions welcomed — bring your scans and reports</li>
        <li style="color:var(--ink-2)">${icon("check")} Surgery only when it is the right option for you</li>
        <li style="color:var(--ink-2)">${icon("check")} A female attendant present for every sensitive examination</li>
      </ul>
    </div>
  </div>
</section>

<section class="sec sec--tint">
  <div class="wrap">
    <div class="sec__head reveal">
      <span class="eyebrow">Training &amp; credentials</span>
      <h2>Where the experience comes from</h2>
      <p class="lead">Each step of Dr. Gurnule's training adds a specific capability — obstetrics, gynaecological surgery, ultrasound and colposcopy.</p>
    </div>
    <div class="tl tl--wide">
      ${credentials.map((c, i) => `<div class="tl__item reveal" style="--d:${i * 60}ms">
        <span class="tl__when">${esc(c.year)}</span>
        <div class="tl__body"><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></div>
      </div>`).join("\n      ")}
    </div>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    <div class="sec__head sec__head--center reveal">
      <span class="eyebrow eyebrow--plain">What you can expect</span>
      <h2>Four things patients notice first</h2>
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

<section class="sec sec--blush">
  <div class="wrap split">
    <div class="split__body reveal">
      <span class="eyebrow">Beyond the clinic</span>
      <h2>Active in the gynaecology community</h2>
      <p>Dr. Gurnule is a member of the organising committee and a panelist at <strong>AMOGS 2025</strong> — the 38th Annual Conference of the Maharashtra Society of Obstetricians &amp; Gynaecologists, hosted in Chandrapur in February 2025. He has served as a panelist on laparoscopic complications at the conference's scientific programme.</p>
      <ul class="ticks">
        <li>${icon("check")} Organising committee — AMOGS 2025, Chandrapur</li>
        <li>${icon("check")} Panelist — “Complications in Laparoscopy: From Entry to Exit”</li>
        <li>${icon("check")} Fellowship of Minimal Access Surgeons (FMAS) credential</li>
      </ul>
      <p style="font-size:.82rem;color:var(--muted)">Source: AMOGS 2025 scientific programme published by FOGSI.</p>
    </div>
    <div class="split__media reveal" style="--d:100ms">
      ${img("lab", "Digital medical imaging and diagnostics")}
    </div>
  </div>
</section>

<section class="sec" id="clinics">
  <div class="wrap">
    <div class="sec__head reveal">
      <span class="eyebrow">Two clinics, one standard</span>
      <h2>Where to meet Dr. Gurnule</h2>
      <p class="lead">Chandrapur and Nagpur follow the same protocols, the same follow-up discipline and the same unhurried consultations.</p>
    </div>
    <div class="contact-grid">
      <article class="ccard reveal">
        <div class="ccard__ico">${icon("pin")}</div>
        <h3>Maya Women's Clinic — Chandrapur</h3>
        <address>${esc(site.address.line1)}<br>${esc(site.address.line2)}<br>${esc(site.address.city)} ${esc(site.address.pin)}</address>
        <p style="margin-top:12px"><strong>Mon–Sat:</strong> 10:30 AM – 9:00 PM<br><strong>Sunday:</strong> Closed</p>
        <p style="margin-top:12px">${icon("phone")} <a href="tel:${site.phoneTel}" style="font-weight:700;color:var(--ink)">${esc(site.phoneDisplay)}</a></p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px">
          <a class="btn btn--primary btn--sm" href="${site.directions}" target="_blank" rel="noopener">${icon("pin")} Directions</a>
          <button type="button" class="btn btn--outline btn--sm" data-book data-source="about-clinic" data-clinic="Chandrapur">Book at Chandrapur</button>
        </div>
      </article>
      <article class="ccard reveal" style="--d:90ms">
        <div class="ccard__ico" style="background:var(--sage-l);color:#2f6b4d">${icon("pin")}</div>
        <h3>${esc(site.nagpur.name)}</h3>
        <address>${esc(site.nagpur.address)}</address>
        <p style="margin-top:12px"><strong>${esc(site.nagpur.hours)}</strong></p>
        <p style="margin-top:12px;font-size:.86rem">Google rating: ${site.nagpurRating.value}★ from ${site.nagpurRating.count} reviews</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px">
          <a class="btn btn--outline btn--sm" href="https://www.google.com/maps/search/?api=1&query=Maya+Women's+Clinic+Dr+Amit+Gurunule+Surendra+Nagar+Nagpur" target="_blank" rel="noopener">${icon("pin")} Directions</a>
          <button type="button" class="btn btn--outline btn--sm" data-book data-source="about-clinic" data-clinic="Nagpur">Book at Nagpur</button>
        </div>
      </article>
    </div>
  </div>
</section>

${faqBlock(undefined, "faq")}

${ctaBand({ title: "Have a report you would like a second opinion on?", text: "Bring your scan, biopsy or discharge summary. Dr. Gurnule will go through it with you and tell you honestly whether surgery is needed — or whether something simpler will do.", primary: "Book a second opinion" })}
`;
}

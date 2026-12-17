import { site } from "../data.mjs";
import { icon, esc, waLink, WA_DEFAULT } from "../layout.mjs";
import { phero, ctaBand } from "../components.mjs";

const dayIndex = { Sunday: 0, Monday: 1, Tuesday: 2, Wednesday: 3, Thursday: 4, Friday: 5, Saturday: 6 };

export function contactPage() {
  return `
${phero({
  crumbs: [["Home", "/index.html"], ["Contact"]],
  title: "Book, call or walk in — <em>we're easy to find</em>",
  lead: "Maya Women's Clinic is at Khobragade Complex, near Jayant Talkies, Chandrapur. Call, WhatsApp or send the form below and the clinic will confirm your slot.",
  chips: ["Near Jayant Talkies", "Mon–Sat · 10:30 AM – 9:00 PM", "Chandrapur 442402", "Second clinic in Nagpur"],
  center: true,
})}

<section class="sec sec--tight">
  <div class="wrap contact-grid">
    <article class="ccard reveal">
      <div class="ccard__ico">${icon("phone")}</div>
      <h3>Call the clinic</h3>
      <a class="big" href="tel:${site.phoneTel}">${esc(site.phoneDisplay)}</a>
      <p>Fastest way to book or ask a quick question. During clinic hours, a team member answers; outside hours, leave a WhatsApp message.</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px">
        <a class="btn btn--primary btn--sm" href="tel:${site.phoneTel}" data-track="phone_click">${icon("phone")} Call now</a>
        <button type="button" class="btn btn--outline btn--sm" data-book data-source="contact-card">Book appointment</button>
      </div>
    </article>
    <article class="ccard reveal" style="--d:70ms">
      <div class="ccard__ico" style="background:var(--sage-l);color:#1f8a4c">${icon("whatsapp", "ico--solid")}</div>
      <h3>WhatsApp</h3>
      <a class="big" href="${waLink(WA_DEFAULT)}" target="_blank" rel="noopener" data-track="whatsapp_click" style="color:#1f8a4c">Message us</a>
      <p>Share your reports, ask about timings, or send a booking request. We reply during clinic hours — usually within the hour.</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px">
        <a class="btn btn--wa btn--sm" href="${waLink(WA_DEFAULT)}" target="_blank" rel="noopener" data-track="whatsapp_click">${icon("whatsapp", "ico--solid")} Chat on WhatsApp</a>
      </div>
    </article>
    <article class="ccard reveal">
      <div class="ccard__ico" style="background:#fde6df;color:#c14e30">${icon("pin")}</div>
      <h3>Chandrapur clinic</h3>
      <address>${esc(site.address.line1)}<br>${esc(site.address.line2)}<br>${esc(site.address.city)} ${esc(site.address.pin)}</address>
      <ul class="hours-list" style="margin-top:14px">
        ${site.hours.map((h) => `<li data-day="${dayIndex[h.day]}"${h.open === "Closed" ? ' class="closed"' : ""}><span>${esc(h.day)}</span><span>${h.open === "Closed" ? "Closed" : esc(h.open + " – " + h.close)}</span></li>`).join("\n        ")}
      </ul>
    </article>
    <article class="ccard reveal" style="--d:70ms">
      <div class="ccard__ico" style="background:var(--gold-l);color:#9a6a17">${icon("pin")}</div>
      <h3>Nagpur clinic</h3>
      <address>${esc(site.nagpur.address)}</address>
      <p style="margin-top:12px"><strong>${esc(site.nagpur.hours)}</strong></p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px">
        <button type="button" class="btn btn--outline btn--sm" data-book data-source="contact-card" data-clinic="Nagpur">Book at Nagpur</button>
      </div>
    </article>
  </div>
</section>

<section class="sec sec--tint" id="book">
  <div class="wrap">
    <div class="sec__head reveal">
      <span class="eyebrow">Appointment request</span>
      <h2>Send us a booking request</h2>
      <p class="lead">Fill this in and the clinic will confirm your slot. On the next screen you can also send the same details on WhatsApp for an instant response.</p>
    </div>
    <div style="display:grid;grid-template-columns:1.05fr .95fr;gap:22px;align-items:start" class="contact-2col">
      <div data-contact-wrap class="reveal">
        <div class="formcard">
          <h2>Request an appointment</h2>
          <p>All fields marked are needed so we can call you back. Your details go only to the clinic.</p>
          <form data-contact-form novalidate>
            <div class="formgrid">
              <label class="field"><span>Full name</span><input type="text" name="name" autocomplete="name" placeholder="e.g. Priya Deshmukh" required></label>
              <label class="field"><span>Mobile number</span><input type="tel" name="phone" inputmode="numeric" autocomplete="tel" placeholder="10-digit mobile" maxlength="14" required></label>
              <label class="field"><span>Reason for visit</span>
                <select name="reason">
                  <option value="New consultation">New consultation</option>
                  <option value="Pregnancy care">Pregnancy care</option>
                  <option value="PCOS / menstrual concern">PCOS / periods</option>
                  <option value="Fertility / trying to conceive">Trying to conceive</option>
                  <option value="Second opinion for surgery">Second opinion for surgery</option>
                  <option value="Postnatal check">Postnatal check</option>
                  <option value="Follow-up visit">Follow-up</option>
                </select>
              </label>
              <label class="field"><span>Clinic</span>
                <select name="clinic">
                  <option value="Chandrapur">Chandrapur — Khobragade Complex</option>
                  <option value="Nagpur">Nagpur — Surendra Nagar</option>
                </select>
              </label>
              <label class="field"><span>Preferred date</span><input type="date" name="date" required></label>
              <label class="field"><span>Preferred time</span>
                <select name="time">
                  <option value="Any time">Any time</option>
                  <option value="Morning (10:30 AM – 1:00 PM)">Morning · 10:30 AM – 1:00 PM</option>
                  <option value="Evening (5:00 – 8:30 PM)">Evening · 5:00 – 8:30 PM</option>
                </select>
              </label>
              <label class="field full"><span>Anything we should know? <em>(optional)</em></span><textarea name="notes" rows="3" placeholder="Briefly describe your concern, or mention if you are already under treatment elsewhere."></textarea></label>
              <label class="check full"><input type="checkbox" name="consent" required><span>I agree to be contacted by the clinic on this number about my appointment.</span></label>
            </div>
            <div class="formmsg" data-cform-msg role="status"></div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;margin-top:18px">
              <p style="font-size:.8rem;color:var(--muted);display:flex;align-items:center;gap:7px;margin:0">${icon("lock")} Private — never sold or shared</p>
              <button type="submit" class="btn btn--primary btn--lg">${icon("calendar")} Send appointment request</button>
            </div>
          </form>
        </div>
      </div>
      <div class="reveal" style="--d:90ms">
        <div class="map">
          <iframe title="Map — Maya Women's Clinic, Chandrapur" src="${site.mapEmbed}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
          <div class="map__foot">
            <span>${icon("pin")} Khobragade Complex · near Jayant Talkies</span>
            <a class="btn btn--outline btn--sm" href="${site.directions}" target="_blank" rel="noopener">${icon("arrow")} Get directions</a>
          </div>
        </div>
        <div class="flags" style="margin-top:22px;background:#fff">
          <h3 style="font-size:1.12rem">${icon("clock")} In an emergency</h3>
          <p style="margin:0">For heavy bleeding, severe pain, a fall in pregnancy, reduced baby movements or water leaking — go to the nearest hospital immediately. Call us if you can and we will guide you on the way.</p>
        </div>
        <div style="margin-top:22px;background:linear-gradient(160deg,#32122b,#74214a 70%,#b8325c);border-radius:22px;padding:24px;color:#fff">
          <h3 style="color:#fff;font-size:1.25rem;margin-bottom:8px">Already a patient?</h3>
          <p style="font-size:.88rem;color:#e3c8d1;margin-bottom:14px">For follow-ups, bring your previous prescription and reports so the doctor can review progress quickly.</p>
          <button type="button" class="btn btn--light btn--sm" data-book data-source="contact-followup" data-reason="Follow-up visit">Book a follow-up</button>
        </div>
      </div>
    </div>
  </div>
</section>

${ctaBand({ eyebrow: "We're here to help", title: "Not sure if you need an appointment?", text: "Call the clinic and describe what is going on. We will tell you if you should come in, how soon, and what to bring — no obligation.", primary: "Book an appointment" })}
`;
}

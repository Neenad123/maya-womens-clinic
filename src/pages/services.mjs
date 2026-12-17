import { site, services, categories, concerns } from "../data.mjs";
import { icon, esc } from "../layout.mjs";
import { serviceCard, phero, ctaBand, faqBlock } from "../components.mjs";

const order = ["pregnancy", "gynae", "fertility", "surgery"];

export function servicesPage() {
  return `
${phero({
  crumbs: [["Home", "/index.html"], ["Services"]],
  title: "Every service, <em>explained</em> before you book",
  lead: "Fourteen services across pregnancy, gynaecology, fertility and minimally invasive surgery. Tap “Learn more” on any card to see exactly what is included, and when it is worth coming in.",
  chips: ["Antenatal & delivery", "PCOS & periods", "Fertility work-up", "Laparoscopic surgery", "Ultrasound & colposcopy"],
  center: true,
})}

<section class="sec sec--tight" id="all-services">
  <div class="wrap">
    <div class="tabs" role="tablist" aria-label="Filter services by category">
      <button type="button" class="tab is-on" data-filter="all" aria-pressed="true">All ${services.length} services</button>
      ${order.map((c, i) => `<button type="button" class="tab" data-filter="${c}" aria-pressed="false">${esc(categories[c].label)}</button>`).join("\n      ")}
    </div>
    <div class="svc-grid" id="svcGrid">
      ${services.map((s, i) => serviceCard(s, i)).join("\n      ")}
    </div>
    <p style="font-size:.84rem;color:var(--muted);margin-top:22px;text-align:center">Not sure which one you need? Use the <a href="#find" style="font-weight:700">concern finder below</a> or simply book a consultation — assessment comes first.</p>
  </div>
</section>

<section class="sec sec--tint" id="find">
  <div class="wrap">
    <div class="sec__head reveal">
      <span class="eyebrow">Not sure where to start?</span>
      <h2>Tell us the symptom — we will point you to the right service</h2>
      <p class="lead">This is a guide, not a diagnosis. Every service begins with a proper consultation, not an assumption.</p>
    </div>
    <div class="finder reveal" data-finder>
      <div>
        <p class="finder__q">What are you experiencing?</p>
        <div class="finder__chips">
          ${concerns.map((c) => `<button type="button" class="fchip" data-concern="${c.id}" aria-pressed="false">${icon("plus")} ${esc(c.label)}</button>`).join("\n          ")}
        </div>
        <p class="finder__note">${icon("shield")} <span>Severe pain, heavy bleeding or a fall in pregnancy is an emergency — go to the nearest hospital, do not wait for a clinic slot.</span></p>
      </div>
      <div class="finder__out" aria-live="polite">
        <p class="finder__placeholder">${icon("heart")}Choose a concern on the left to see what it usually means and which service fits.</p>
      </div>
    </div>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    <div class="sec__head sec__head--center reveal">
      <span class="eyebrow eyebrow--plain">Our promise</span>
      <h2>Three things are true of every service here</h2>
    </div>
    <div class="info-grid">
      <article class="info reveal">
        <span class="svc__ico">${icon("ear")}</span>
        <h3>Assessment first</h3>
        <p>No treatment is started from a phone description or an old scan alone. History, examination, and only the tests that will change the decision.</p>
      </article>
      <article class="info reveal" style="--d:80ms">
        <span class="svc__ico" style="background:var(--gold-l);color:#9a6a17">${icon("shield")}</span>
        <h3>Least invasive that works</h3>
        <p>Medicines or monitoring when they will do the job. Surgery when it is genuinely needed — and then the least invasive approach that is safe.</p>
      </article>
      <article class="info reveal" style="--d:160ms">
        <span class="svc__ico" style="background:var(--sage-l);color:#3f7359">${icon("heart")}</span>
        <h3>Plain-language plan</h3>
        <p>You leave knowing what is wrong (or being ruled out), what happens next, what it costs, how long recovery takes and when to follow up.</p>
      </article>
    </div>
  </div>
</section>

${faqBlock(undefined, "faq")}

${ctaBand({ eyebrow: "Book with confidence", title: "Appointments are usually available within a day or two", text: "Tell us what you need and when suits you — the clinic confirms your slot by phone or WhatsApp. Walk-ins are accommodated where possible, but a booked slot means far less waiting.", primary: "Book an appointment" })}
`;
}

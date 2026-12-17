import { site } from "../data.mjs";
import { icon, esc } from "../layout.mjs";
import { phero, ctaBand, img, faqBlock } from "../components.mjs";

const procedures = [
  ["Laparoscopic hysterectomy", "Removal of the uterus through keyhole surgery — for fibroids, adenomyosis, abnormal bleeding or prolapse when other treatment has not helped.", "circle"],
  ["Laparoscopic myomectomy", "Removal of fibroids while preserving the uterus — the preferred option when you hope to become pregnant.", "leaf"],
  ["Ovarian cystectomy", "Removal of ovarian cysts while preserving healthy ovarian tissue. Large or persistent cysts, and suspected endometriomas, are common reasons.", "drop"],
  ["Ectopic pregnancy surgery", "Minimally invasive removal of a pregnancy that has implanted outside the uterus — a time-sensitive procedure done as a planned or emergency case.", "shield"],
  ["Tubal surgery & endometriosis", "Treatment of endometriosis, adhesions, and tubal block or ectopic-related tubal disease — often as part of a fertility plan.", "cycle"],
  ["Hysteroscopy", "A camera inside the uterus, with no external cuts: removal of polyps and submucous fibroids, correction of a septum or adhesions, and evaluation of abnormal bleeding or recurrent loss.", "scope"],
];

const prep = [
  ["1–2 weeks before", "Pre-operative checks", "Blood tests, ECG if needed, and medical clearance for diabetes, blood pressure or thyroid problems. Stop blood thinners only as instructed by us — never on your own."],
  ["Night before", "Fasting instructions", "Typically nothing to eat for 6–8 hours before surgery; clear fluids may be allowed until 2 hours before. You will receive exact times based on your surgery."],
  ["Day of surgery", "Admission & procedure", "Admission in the morning, the procedure under general anaesthesia, and usually 2–5 hours in recovery before you are back on the ward and walking with help."],
  ["Same or next day", "Going home", "Most women go home the same day or the next day, with simple painkillers, wound-care advice, a follow-up date and a phone number if anything worries you."],
  ["1–2 weeks", "Back to normal routines", "Desk work and light daily activity are usually comfortable within 1–2 weeks. Mild tiredness and shoulder-tip ache from the gas are normal for a few days."],
  ["4–6 weeks", "Full recovery & review", "Heavy lifting, strenuous exercise and intercourse are avoided until reviewed. A final check confirms healing and, if relevant, discusses fertility plans."],
];

const surgFaqs = [
  { q: "Will I have a scar after laparoscopic surgery?", a: "There are usually 3–4 tiny incisions (0.5–1 cm), each closed with sutures or glue. They fade over weeks to months and are often hidden in the belly button and the bikini line. Hysteroscopy leaves no external scar at all." },
  { q: "How soon can I go back to work?", a: "Most women return to desk work within 1–2 weeks after laparoscopic surgery. If your work involves heavy lifting or long standing hours, plan for 3–4 weeks and discuss it with us before surgery." },
  { q: "Is laparoscopic surgery always possible?", a: "No — and you should be told why if it is not. Very large fibroids, multiple previous abdominal surgeries, certain emergencies or significant medical conditions may make open or vaginal surgery safer. Dr. Gurnule will tell you honestly whether your case is suitable." },
  { q: "Can I get pregnant after fibroid or cyst surgery?", a: "In many cases, yes — laparoscopic myomectomy and cystectomy are designed to preserve the uterus and ovarian tissue. The timing of trying to conceive afterwards depends on the procedure and is discussed at your follow-up." },
  { q: "What are the risks of laparoscopic surgery?", a: "All surgery carries risks — bleeding, infection, injury to nearby structures, and a small chance of converting to open surgery. Laparoscopy is well established and the risks are low in appropriately selected patients. Your specific risks are explained before consent." },
];

const compare = [
  ["Incision", "3–4 keyhole cuts of 0.5–1 cm", "One cut of 10–20 cm"],
  ["Pain after surgery", "Usually less; simple painkillers for a few days", "More; often needs stronger pain control for longer"],
  ["Blood loss", "Usually less", "Usually more"],
  ["Hospital stay", "Same day to 2 days", "3–5 days"],
  ["Return to desk work", "About 1–2 weeks", "About 4–6 weeks"],
  ["Scar", "Tiny, often hidden", "Visible lower-abdomen scar"],
];

export function surgeryPage() {
  return `
${phero({
  crumbs: [["Home", "/index.html"], ["Surgery"]],
  title: "Keyhole surgery. <em>Smaller cuts,</em> faster recovery.",
  lead: "Dr. Amit Gurnule has performed 1,000+ laparoscopic and hysteroscopic procedures. From fibroid removal and ovarian cysts to hysterectomy — assessed honestly, done through the least invasive route that is safe.",
  chips: ["1,000+ procedures", "Laparoscopic hysterectomy", "Myomectomy & cystectomy", "Hysteroscopy", "Second opinions welcome"],
  imgName: "clinic",
  imgAlt: "A clean, modern hospital interior",
})}

<section class="sec">
  <div class="wrap">
    <div class="sec__head reveal">
      <span class="eyebrow">Procedures</span>
      <h2>What can be treated through keyhole surgery</h2>
      <p class="lead">Laparoscopy uses a high-definition camera and fine instruments through a few tiny cuts. Hysteroscopy uses a camera passed through the natural opening — no cuts at all.</p>
    </div>
    <div class="svc-grid">
      ${procedures.map((p, i) => `<article class="svc svc--surgery reveal" style="--d:${(i % 3) * 70}ms">
        <div class="svc__top"><span class="svc__ico">${icon(p[2])}</span><span class="svc__tag">Minimally invasive</span></div>
        <h3>${esc(p[0])}</h3>
        <p>${esc(p[1])}</p>
        <div class="svc__links"><button type="button" class="svc__more" data-book data-source="surgery-card" data-reason="Second opinion for surgery" data-notes="Question about: ${esc(p[0])}">Discuss this ${icon("arrow")}</button></div>
      </article>`).join("\n      ")}
    </div>
  </div>
</section>

<section class="sec sec--tint">
  <div class="wrap">
    <div class="sec__head reveal">
      <span class="eyebrow">Laparoscopy vs open surgery</span>
      <h2>Why the approach matters</h2>
      <p class="lead">Laparoscopy is not right for every case — but where it is suitable, the difference in recovery is real.</p>
    </div>
    <div class="tbl-wrap reveal">
      <table class="tbl">
        <thead><tr><th scope="col">Comparing</th><th scope="col">Laparoscopic (keyhole)</th><th scope="col">Open surgery</th></tr></thead>
        <tbody>
          ${compare.map((r) => `<tr><td>${esc(r[0])}</td><td class="good">${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join("\n          ")}
        </tbody>
      </table>
    </div>
    <p style="font-size:.84rem;color:var(--muted);margin-top:14px">Recovery times are typical ranges; your own course depends on the procedure and your health. Not every case is suitable for laparoscopy.</p>
  </div>
</section>

<section class="sec">
  <div class="wrap split">
    <div class="split__body reveal">
      <span class="eyebrow">Before &amp; after</span>
      <h2>What the surgical journey looks like</h2>
      <p>You will know what is happening at every stage — what tests are needed, when to stop eating, what to expect in recovery, and who to call if something worries you at home.</p>
      <ul class="ticks">
        <li>${icon("check")} Written consent after a full explanation of risks and alternatives</li>
        <li>${icon("check")} A named follow-up date and an emergency contact before discharge</li>
        <li>${icon("check")} Histopathology review of removed tissue, with results explained</li>
      </ul>
      <button type="button" class="btn btn--primary" data-book data-source="surgery-prep" data-reason="Second opinion for surgery" data-notes="Preparing for surgery — questions">${icon("calendar")} Ask about my surgery</button>
    </div>
    <div class="tl reveal" style="--d:100ms">
      ${prep.map((p) => `<div class="tl__item"><span class="tl__when">${esc(p[0])}</span><div class="tl__body"><h3>${esc(p[1])}</h3><p>${esc(p[2])}</p></div></div>`).join("\n      ")}
    </div>
  </div>
</section>

<section class="sec sec--blush">
  <div class="wrap split split--rev">
    <div class="split__media reveal">
      ${img("hands", "A patient's hands held in reassurance")}
      <div class="split__badge"><b>1,000+</b><span>laparoscopic &amp; hysteroscopic procedures performed</span></div>
    </div>
    <div class="split__body reveal" style="--d:100ms">
      <span class="eyebrow">Second opinion</span>
      <h2>Been told you need surgery? Get it checked first.</h2>
      <p>Some of the most grateful reviews we receive are from women who were advised surgery elsewhere, came for a second opinion, and were treated successfully with medicines instead. Others genuinely needed surgery — and got it through keyhole incisions instead of a large cut.</p>
      <p>Either way, the second opinion is worth it. Bring your scan report, biopsy or prescription, and your questions.</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:6px">
        <button type="button" class="btn btn--primary" data-book data-source="surgery-second-opinion" data-reason="Second opinion for surgery" data-notes="Requesting a second opinion before surgery">Book a second opinion</button>
        <a class="btn btn--outline" href="${site.phoneTel ? `tel:${site.phoneTel}` : "#"}">${icon("phone")} ${esc(site.phoneDisplay)}</a>
      </div>
    </div>
  </div>
</section>

<section class="sec">
  <div class="wrap" style="max-width:900px">
    <div class="sec__head sec__head--center reveal">
      <span class="eyebrow eyebrow--plain">Surgery questions</span>
      <h2>What patients ask before surgery</h2>
    </div>
    <div class="reveal">
      ${surgFaqs.map((f) => `<details class="acc"><summary>${esc(f.q)} ${icon("chevron")}</summary><div class="acc__body"><p>${esc(f.a)}</p></div></details>`).join("\n      ")}
    </div>
  </div>
</section>

${ctaBand({ eyebrow: "Surgical care", title: "Let's look at your reports together", text: "Whether you are considering surgery, have been advised one elsewhere, or simply have a scan finding that worries you — a consultation will give you a clear recommendation with reasons.", primary: "Book a surgical consultation" })}
`;
}

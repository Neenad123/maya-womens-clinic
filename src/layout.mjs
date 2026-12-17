import { site, navLinks, services, concerns } from "./data.mjs";

const jsonForHtml = (obj) => JSON.stringify(obj).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026");
function dataScripts() {
  return `<script type="application/json" id="servicesData">${jsonForHtml(services.map((s) => ({ ...s, iconSvg: icon(s.icon) })))}</script>
<script type="application/json" id="concernsData">${jsonForHtml(concerns)}</script>`;
}

let ASSETS = {};
export function setAssets(map) {
  ASSETS = map;
}
export function asset(p) {
  const v = ASSETS[p] || "";
  return v ? `${p}?v=${v}` : p;
}
export function esc(s = "") {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export const ICONS = {
  phone: '<path d="M6.6 3h2.2c.5 0 .9.3 1 .8l.8 3.1c.1.4 0 .8-.4 1L8.7 9.2a12 12 0 0 0 6.1 6.1l1.3-1.5c.2-.3.6-.4 1-.3l3.1.8c.5.1.8.5.8 1v2.2c0 1.1-.9 2-2 2A15.5 15.5 0 0 1 4.6 5c0-1.1.9-2 2-2z"/>',
  whatsapp:
    '<path d="M12 2a9.9 9.9 0 0 0-8.5 15L2 22l5.2-1.4A9.9 9.9 0 1 0 12 2zm0 18.1c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3.1.8.8-3-.2-.3A8.1 8.1 0 1 1 12 20.1zm4.5-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.1-.2 0-.4.1-.5l.6-.7c.1-.2.1-.3 0-.5l-.7-1.7c-.2-.4-.4-.4-.5-.4h-.5c-.2 0-.5.1-.7.3-.3.3-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.8 2.8 4.4 3.9 2.2.9 2.6.7 3.1.7.5 0 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.2-.2-.2-.4-.3z"/>',
  calendar:
    '<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
  pin: '<path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  chevron: '<path d="M6 9l6 6 6-6"/>',
  check: '<path d="M4.5 12.5l5 5 10-11"/>',
  star: '<path d="M12 3l2.7 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17.3 6.5 20.2l1.1-6.2L3 9.6l6.3-.9L12 3z"/>',
  heart:
    '<path d="M12 20.5s-7.5-4.6-7.5-10.1A4.4 4.4 0 0 1 12 7.4a4.4 4.4 0 0 1 7.5 3c0 5.5-7.5 10.1-7.5 10.1z"/>',
  baby: '<circle cx="12" cy="7" r="3.2"/><path d="M5.5 21v-2.2A4.8 4.8 0 0 1 10.3 14h3.4a4.8 4.8 0 0 1 4.8 4.8V21M9 14v-3M15 14v-3"/>',
  shield: '<path d="M12 3l7.5 3v5.4c0 4.6-3.1 8.2-7.5 9.6-4.4-1.4-7.5-5-7.5-9.6V6L12 3z"/><path d="M9 12l2.2 2.2L15.2 10"/>',
  sparkle:
    '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3zM19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z"/>',
  cycle:
    '<path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.5M20 4v4.5h-4.5M20 12a8 8 0 0 1-13.7 5.6L4 15.5M4 20v-4.5h4.5"/>',
  drop: '<path d="M12 3.5s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11z"/>',
  leaf: '<path d="M5 19c0-8 5.5-13 15-13 0 9.5-5 15-13 15H5v-2z"/><path d="M5 19c3-5 6.5-8 11-10"/>',
  circle: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.5"/>',
  sprout:
    '<path d="M12 21v-8M12 13c0-4-2.8-7-8-7 0 4.6 2.8 7 8 7zM12 13c0-4 2.8-7 8-7 0 4.6-2.8 7-8 7zM8 21h8"/>',
  scalpel: '<path d="M4 20l7.5-7.5M11.5 12.5l7-7a2.1 2.1 0 0 1 3 3l-7 7-3-3zM11.5 12.5L9 15l-1.5-1.5L10 11l1.5 1.5z"/>',
  scope: '<circle cx="12" cy="11" r="7.5"/><path d="M12 7v4l2.8 1.8M9 21h6"/>',
  scan: '<path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16M4 12h16"/>',
  ear: '<path d="M7 9a5 5 0 0 1 10 0c0 3-2.5 3.8-3.8 5.3-.9 1-.7 2.7-2.2 2.7A3 3 0 0 1 8 14M10.5 9.5a1.8 1.8 0 0 1 3.4.8c0 1.4-1.6 1.8-1.9 3.2"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  quote: '<path d="M9.5 6C6.5 7.4 5 9.9 5 13.5V18h5.5v-5.5H7.8c.3-1.4 1.2-2.5 2.7-3.3L9.5 6zm9 0c-3 1.4-4.5 3.9-4.5 7.5V18H19.5v-5.5h-2.7c.3-1.4 1.2-2.5 2.7-3.3L18.5 6z"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
  play: '<path d="M8 5.5v13l10.5-6.5L8 5.5z"/>',
};

export function icon(name, cls = "") {
  return `<svg class="ico ${cls}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ""}</svg>`;
}

const brandMark = (size = 44) => `
<svg class="brand__mark" width="${size}" height="${size}" viewBox="0 0 48 48" aria-hidden="true">
  <defs>
    <linearGradient id="bm" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#c93a63"/><stop offset=".55" stop-color="#b8325c"/><stop offset="1" stop-color="#e8684a"/>
    </linearGradient>
  </defs>
  <circle cx="24" cy="24" r="23" fill="url(#bm)"/>
  <g fill="#fff">
    <path d="M24 9.5c4.3 4.5 6.4 9 6.4 13.5 0 4.7-2.5 8.4-6.4 10.8-3.9-2.4-6.4-6.1-6.4-10.8 0-4.5 2.1-9 6.4-13.5z" opacity=".97"/>
    <path d="M10.8 17.8c4.7.7 8.8 2.5 11.7 5.3 1.9 1.9 3 4.2 3.4 6.6-3.5.6-7.1-.3-9.9-2.6-2.8-2.3-4.6-5.4-5.2-9.3z" opacity=".72"/>
    <path d="M37.2 17.8c-4.7.7-8.8 2.5-11.7 5.3-1.9 1.9-3 4.2-3.4 6.6 3.5.6 7.1-.3 9.9-2.6 2.8-2.3 4.6-5.4 5.2-9.3z" opacity=".72"/>
    <path d="M9 29.6c4.4-.2 8.6.8 12 2.9 1.6 1 2.8 2.2 3.7 3.5-2.4 1.6-5.5 1.9-8.4 1C13 35.8 10.4 33.1 9 29.6z" opacity=".46"/>
    <path d="M39 29.6c-4.4-.2-8.6.8-12 2.9-1.6 1-2.8 2.2-3.7 3.5 2.4 1.6 5.5 1.9 8.4 1 3.3-1.2 5.9-3.9 7.3-7.4z" opacity=".46"/>
  </g>
</svg>`;

function navItems(active) {
  return navLinks
    .filter((l) => l.key !== "home")
    .map((l) => `<a href="${l.href}"${l.key === active ? ' class="is-active" aria-current="page"' : ""}>${esc(l.label)}</a>`)
    .join("\n        ");
}

const waLink = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
const WA_DEFAULT = "Hello Maya Women's Clinic, I would like to book an appointment with Dr. Amit Gurnule.";

function header(active) {
  return `
<div class="topbar">
  <div class="wrap topbar__in">
    <span class="topbar__item topbar__addr">${icon("pin")}<span>${esc(site.address.line1)}, ${esc(site.address.line2)}, Chandrapur</span></span>
    <span class="topbar__right">
      <span class="topbar__status" data-open-status><i class="dot"></i><span data-open-text>Mon–Sat · 10:30 AM – 9:00 PM</span></span>
      <a class="topbar__call" href="tel:${site.phoneTel}">${icon("phone")}<span>${esc(site.phoneDisplay)}</span></a>
    </span>
  </div>
</div>
<header class="site-head" id="siteHead">
  <div class="wrap site-head__in">
    <a class="brand" href="/index.html" aria-label="${esc(site.name)} — home">
      ${brandMark(44)}
      <span class="brand__txt">
        <strong>Maya Women's Clinic</strong>
        <em>Dr. Amit Gurnule · MBBS, MS (OBG), FMAS</em>
      </span>
    </a>
    <nav class="nav" id="primaryNav" aria-label="Primary">
        ${navItems(active)}
        <a class="nav__mobile-cta btn btn--primary" href="/contact.html#book" data-book data-source="mobile-nav">Book appointment</a>
        <a class="nav__mobile-call" href="tel:${site.phoneTel}">${icon("phone")} Call ${esc(site.phoneDisplay)}</a>
    </nav>
    <div class="head-cta">
      <a class="btn btn--outline btn--sm head-call" href="tel:${site.phoneTel}">${icon("phone")}<span>Call clinic</span></a>
      <button class="btn btn--primary btn--sm" type="button" data-book data-source="header">${icon("calendar")}<span>Book appointment</span></button>
      <button class="navtoggle" id="navToggle" type="button" aria-expanded="false" aria-controls="primaryNav" aria-label="Open menu"><span></span><span></span><span></span></button>
    </div>
  </div>
</header>`;
}

function footer() {
  const svc = ["antenatal-care", "labour-delivery", "pcos-hormonal", "laparoscopic-surgery", "infertility", "ultrasonography"];
  const svcNames = {
    "antenatal-care": "Antenatal care",
    "labour-delivery": "Labour & delivery",
    "pcos-hormonal": "PCOS & hormonal health",
    "laparoscopic-surgery": "Laparoscopic surgery",
    infertility: "Infertility treatment",
    ultrasonography: "Ultrasound & colposcopy",
  };
  return `
<footer class="foot">
  <div class="wrap foot__grid">
    <div class="foot__brand">
      <a class="brand brand--light" href="/index.html" aria-label="${esc(site.name)} — home">
        ${brandMark(44)}
        <span class="brand__txt"><strong>Maya Women's Clinic</strong><em>Dr. Amit Gurnule · MBBS, MS (OBG), FMAS</em></span>
      </a>
      <p>Compassionate obstetrics, gynaecology and minimally invasive surgery in Chandrapur — with a second clinic in Nagpur.</p>
      <p class="foot__rating">${icon("star", "ico--solid")} <strong>${site.rating.value}</strong> on Google · ${site.rating.count} reviews</p>
    </div>
    <div class="foot__col">
      <h4>Explore</h4>
      <a href="/about.html">About Dr. Gurnule</a>
      <a href="/services.html">All services</a>
      <a href="/pregnancy-care.html">Pregnancy care</a>
      <a href="/laparoscopic-surgery.html">Laparoscopic surgery</a>
      <a href="/fertility-pcos.html">Fertility & PCOS</a>
      <a href="/health.html">Health library</a>
      <a href="/contact.html">Contact & directions</a>
    </div>
    <div class="foot__col">
      <h4>Popular services</h4>
      ${svc.map((s) => `<a href="/services.html#${s}">${svcNames[s]}</a>`).join("\n      ")}
    </div>
    <div class="foot__col foot__visit">
      <h4>Visit us</h4>
      <p>${esc(site.address.line1)}<br>${esc(site.address.line2)}<br>${esc(site.address.city)} ${esc(site.address.pin)}</p>
      <p><strong>Timings</strong><br>${esc(site.hoursShort)}<br>Sunday closed</p>
      <p><a class="foot__tel" href="tel:${site.phoneTel}">${esc(site.phoneDisplay)}</a></p>
      <a class="foot__dir" href="${site.directions}" target="_blank" rel="noopener">${icon("pin")} Get directions</a>
    </div>
  </div>
  <div class="wrap foot__bottom">
    <p>© ${new Date().getFullYear()} Maya Women's Clinic · Dr. Amit Gurnule. All rights reserved.</p>
    <p class="foot__disc">${esc(site.disclaimer)}</p>
  </div>
</footer>`;
}

function floating() {
  return `
<a class="float-wa" href="${waLink(WA_DEFAULT)}" target="_blank" rel="noopener" aria-label="Chat with Maya Women's Clinic on WhatsApp" data-track="whatsapp_click">${icon("whatsapp", "ico--solid")}<span class="float-wa__pulse"></span></a>
<button class="to-top" id="toTop" type="button" aria-label="Back to top">${icon("arrow")}</button>
<div class="mobile-bar" aria-label="Quick contact">
  <a href="tel:${site.phoneTel}" data-track="phone_click">${icon("phone")}<span>Call</span></a>
  <a href="${waLink(WA_DEFAULT)}" target="_blank" rel="noopener" data-track="whatsapp_click">${icon("whatsapp", "ico--solid")}<span>WhatsApp</span></a>
  <button type="button" data-book data-source="mobile-bar" class="mobile-bar__book">${icon("calendar")}<span>Book visit</span></button>
</div>`;
}

// Booking wizard — shared across every page (services injected as JSON by build).
function bookingModal() {
  return `
<div class="modal" id="bookModal" aria-hidden="true">
  <div class="modal__backdrop" data-book-close></div>
  <div class="modal__panel" role="dialog" aria-modal="true" aria-labelledby="bookTitle">
    <button class="modal__x" type="button" data-book-close aria-label="Close booking form">${icon("close")}</button>
    <div class="book__aside">
      <span class="eyebrow eyebrow--light">Maya Women's Clinic</span>
      <h3 id="bookTitle">Book your visit with Dr. Amit Gurnule</h3>
      <div class="book__doc">
        <img src="${asset("/assets/img/doctor-avatar.jpg")}" alt="" width="38" height="38">
        <span><b>Dr. Amit Gurnule</b><small>MBBS, MS (OBG), FMAS · 17+ years</small></span>
      </div>
      <p>Tell us what you need and when suits you. The clinic confirms your exact slot by phone or WhatsApp.</p>
      <ul class="book__points">
        <li>${icon("clock")} Mon–Sat · 10:30 AM – 9:00 PM</li>
        <li>${icon("pin")} Khobragade Complex, near Jayant Talkies, Chandrapur</li>
        <li>${icon("phone")} ${esc(site.phoneDisplay)}</li>
      </ul>
    </div>
    <div class="book__main">
      <div class="book__steps" aria-hidden="true">
        <span class="is-on" data-dot="1"><i>1</i>Reason</span>
        <span data-dot="2"><i>2</i>Date &amp; time</span>
        <span data-dot="3"><i>3</i>Your details</span>
      </div>
      <form id="bookForm" novalidate>
        <div class="bstep is-active" data-step="1">
          <h4>What brings you in?</h4>
          <div class="chips chips--radio" role="radiogroup" aria-label="Reason for visit">
            <label class="chip"><input type="radio" name="reason" value="New consultation" checked><span>New consultation</span></label>
            <label class="chip"><input type="radio" name="reason" value="Pregnancy care"><span>Pregnancy care</span></label>
            <label class="chip"><input type="radio" name="reason" value="PCOS / menstrual concern"><span>PCOS / periods</span></label>
            <label class="chip"><input type="radio" name="reason" value="Fertility / trying to conceive"><span>Trying to conceive</span></label>
            <label class="chip"><input type="radio" name="reason" value="Second opinion for surgery"><span>Second opinion for surgery</span></label>
            <label class="chip"><input type="radio" name="reason" value="Postnatal / after delivery"><span>Postnatal check</span></label>
            <label class="chip"><input type="radio" name="reason" value="Follow-up visit"><span>Follow-up</span></label>
            <label class="chip"><input type="radio" name="reason" value="Something else"><span>Something else</span></label>
          </div>
          <div class="bstep__foot">
            <span class="bstep__hint">You can add your concern in detail on the next step.</span>
            <button type="button" class="btn btn--primary" data-next>Continue ${icon("arrow")}</button>
          </div>
        </div>
        <div class="bstep" data-step="2">
          <h4>When would you like to visit?</h4>
          <div class="book__row">
            <label class="field"><span>Preferred date</span><input type="date" name="date" id="bookDate" required></label>
            <label class="field"><span>Clinic</span>
              <select name="clinic">
                <option value="Chandrapur">Chandrapur — Khobragade Complex</option>
                <option value="Nagpur">Nagpur — Surendra Nagar</option>
              </select>
            </label>
          </div>
          <div class="slotwrap">
            <span class="field__label">Preferred time</span>
            <div class="slots" id="slotList" role="radiogroup" aria-label="Preferred time"><span class="slots__empty">Choose a date to see available times.</span></div>
            <input type="hidden" name="time" id="bookTime">
          </div>
          <div class="bstep__foot">
            <button type="button" class="btn btn--quiet" data-prev>Back</button>
            <span class="bstep__err" data-err="2" role="alert"></span>
            <button type="button" class="btn btn--primary" data-next>Continue ${icon("arrow")}</button>
          </div>
        </div>
        <div class="bstep" data-step="3">
          <h4>Your details</h4>
          <div class="book__row">
            <label class="field"><span>Full name</span><input type="text" name="name" autocomplete="name" placeholder="e.g. Priya Deshmukh" required></label>
            <label class="field"><span>Mobile number</span><input type="tel" name="phone" inputmode="numeric" autocomplete="tel" placeholder="10-digit mobile" maxlength="14" required></label>
          </div>
          <label class="field"><span>Anything we should know? <em>(optional)</em></span><textarea name="notes" rows="3" placeholder="Briefly describe your concern, or mention if you are already under treatment elsewhere."></textarea></label>
          <label class="check"><input type="checkbox" name="consent" required><span>I agree to be contacted by the clinic on this number about my appointment.</span></label>
          <div class="bstep__foot">
            <button type="button" class="btn btn--quiet" data-prev>Back</button>
            <span class="bstep__err" data-err="3" role="alert"></span>
            <button type="submit" class="btn btn--primary" data-submit>Request appointment ${icon("arrow")}</button>
          </div>
          <p class="bstep__privacy">${icon("lock")} Your details are sent only to the clinic — never sold or shared.</p>
        </div>
      </form>
      <div class="book__done" id="bookDone" hidden>
        <span class="book__tick">${icon("check")}</span>
        <h4>Your request is ready</h4>
        <p id="bookDoneMsg">Send it to the clinic on WhatsApp for the fastest confirmation, or call us directly.</p>
        <div class="book__donebtns">
          <a class="btn btn--wa" id="bookWa" href="#" target="_blank" rel="noopener">${icon("whatsapp", "ico--solid")} Send on WhatsApp</a>
          <a class="btn btn--outline" href="tel:${site.phoneTel}">${icon("phone")} Call ${esc(site.phoneDisplay)}</a>
        </div>
        <p class="book__ref">Reference: <strong id="bookRef">—</strong> · Keep this handy when you call.</p>
        <button type="button" class="linkbtn" data-book-close>Close</button>
      </div>
    </div>
  </div>
</div>`;
}

export function layout({ title, description, body, active = "home", scripts = "", jsonLd = "", bodyClass = "" }) {
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name} — Obstetrician & Gynaecologist in Chandrapur | Dr. Amit Gurnule`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#fffaf7">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="website">
<meta property="og:locale" content="en_IN">
<link rel="icon" type="image/svg+xml" href="${asset("/assets/img/favicon.svg")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,500;1,9..144,600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${asset("/assets/css/style.css")}">
<script>document.documentElement.classList.add('js');</script>
${jsonLd ? `<script type="application/ld+json">${jsonLd}</script>` : ""}
</head>
<body class="page-${active}${bodyClass ? " " + bodyClass : ""}" data-page="${active}">
<a class="skip" href="#main">Skip to content</a>
${header(active)}
<main id="main">
${body}
</main>
${footer()}
${floating()}
${bookingModal()}
${dataScripts()}
<script src="${asset("/assets/js/app.js")}" defer></script>
${scripts}
</body>
</html>`;
}

export { waLink, WA_DEFAULT };

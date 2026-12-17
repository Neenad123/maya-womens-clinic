import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { site, services, faqs, articles } from "./src/data.mjs";
import { layout, setAssets } from "./src/layout.mjs";
import { homePage } from "./src/pages/home.mjs";
import { aboutPage } from "./src/pages/about.mjs";
import { servicesPage } from "./src/pages/services.mjs";
import { pregnancyPage } from "./src/pages/pregnancy.mjs";
import { surgeryPage } from "./src/pages/surgery.mjs";
import { fertilityPage } from "./src/pages/fertility.mjs";
import { healthPage, articlePage } from "./src/pages/health.mjs";
import { contactPage } from "./src/pages/contact.mjs";
import { notFoundPage } from "./src/pages/notfound.mjs";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(ROOT, "src");
const p = (...a) => path.join(ROOT, ...a);

function rmrf(target) {
  if (fs.existsSync(target)) fs.rmSync(target, { recursive: true, force: true });
}
function copyDir(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const a = path.join(from, entry.name);
    const b = path.join(to, entry.name);
    if (entry.isDirectory()) copyDir(a, b);
    else fs.copyFileSync(a, b);
  }
}
function walk(dir, base = dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full, base, out);
    else out.push(full);
  }
  return out;
}

// 1. Clean generated output (never touch src, .git, README, build script)
for (const f of fs.readdirSync(ROOT)) {
  if (f.endsWith(".html") || ["assets", "api", "health", "robots.txt", "sitemap.xml", "vercel.json"].includes(f)) {
    rmrf(p(f));
  }
}

// 2. Copy static assets + serverless function
copyDir(path.join(SRC, "assets"), p("assets"));
copyDir(path.join(SRC, "api"), p("api"));

// 3. Hash every asset for cache-busting (?v=xxxxxxxx)
const assetsMap = {};
for (const file of walk(p("assets"))) {
  const rel = "/" + path.relative(ROOT, file).split(path.sep).join("/");
  const hash = crypto.createHash("md5").update(fs.readFileSync(file)).digest("hex").slice(0, 8);
  assetsMap[rel] = hash;
}
setAssets(assetsMap);

// 4. Structured data
const clinicLd = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  name: "Dr. Amit Gurnule - Maya Women's Clinic",
  alternateName: ["Maya Women's Clinic", "Dr. Amit Gurunule - Maya Women's Clinic"],
  description:
    "Obstetrics, gynaecology, laparoscopic surgery and fertility care in Chandrapur, Maharashtra, led by Dr. Amit Gurnule (MBBS, MS Obstetrics & Gynaecology, FMAS).",
  medicalSpecialty: ["Obstetric", "Gynecologic"],
  telephone: site.phoneTel,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Khobragade Complex, Sharda Nagar, near Jayant Talkies, Nirman Nagar, Bazar Ward",
    addressLocality: "Chandrapur",
    addressRegion: "Maharashtra",
    postalCode: "442402",
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: 19.9522431, longitude: 79.295765 },
  hasMap: site.mapLink,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:30",
      closes: "21:00",
    },
  ],
  aggregateRating: { "@type": "AggregateRating", ratingValue: "5.0", reviewCount: "21", bestRating: "5" },
  physician: {
    "@type": "Physician",
    name: "Dr. Amit Gurnule",
    alternateName: "Dr. Amit Gurunule",
    medicalSpecialty: "Gynecologic",
    jobTitle: "Obstetrician, Gynaecologist & Gynaec Laparoscopic Surgeon",
    alumniOf: [
      "Indira Gandhi Government Medical College (IGGMC), Nagpur",
      "Seth G. S. Medical College & KEM Hospital, Mumbai",
    ],
  },
};
const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};
const jsonLd = JSON.stringify({ "@context": "https://schema.org", "@graph": [clinicLd, faqLd] }).replace(/</g, "\\u003c");

// 5. Pages
const pages = [
  {
    file: "index.html",
    active: "home",
    title: null,
    description:
      "Maya Women's Clinic, Chandrapur — Dr. Amit Gurnule (MBBS, MS, FMAS), obstetrician, gynaecologist and laparoscopic surgeon with 17+ years of experience. Book an appointment.",
    body: homePage(),
    jsonLd,
  },
  {
    file: "about.html",
    active: "about",
    title: "About Dr. Amit Gurnule",
    description:
      "Dr. Amit Gurnule — MBBS (IGGMC Nagpur), MS Obstetrics & Gynaecology (KEM Mumbai), FMAS. 17+ years in obstetrics, gynaecological laparoscopic surgery, ultrasonography and colposcopy. Maya Women's Clinic, Chandrapur & Nagpur.",
    body: aboutPage(),
  },
  {
    file: "services.html",
    active: "services",
    title: "Services — Pregnancy, Gynaecology, Fertility & Surgery",
    description:
      "All 14 services at Maya Women's Clinic: antenatal care, labour & delivery, high-risk pregnancy, PCOS, menstrual disorders, fibroids, infertility, laparoscopic & hysteroscopic surgery, ultrasound and colposcopy.",
    body: servicesPage(),
  },
  {
    file: "pregnancy-care.html",
    active: "pregnancy",
    title: "Pregnancy Care & Delivery",
    description:
      "Antenatal care, normal and C-section delivery, high-risk pregnancy monitoring and postnatal care with Dr. Amit Gurnule at Maya Women's Clinic, Chandrapur. Free due-date calculator.",
    body: pregnancyPage(),
  },
  {
    file: "laparoscopic-surgery.html",
    active: "surgery",
    title: "Laparoscopic & Hysteroscopic Surgery",
    description:
      "Gynaec laparoscopic surgery in Chandrapur — laparoscopic hysterectomy, myomectomy, ovarian cystectomy, ectopic pregnancy surgery and hysteroscopy, with 1,000+ procedures performed by Dr. Amit Gurnule.",
    body: surgeryPage(),
  },
  {
    file: "fertility-pcos.html",
    active: "fertility",
    title: "Fertility & PCOS Care",
    description:
      "Couple-based fertility evaluation, PCOS diagnosis and treatment, ovulation induction and referral for IUI/IVF when needed — with a free PCOS self-check and ovulation calculator.",
    body: fertilityPage(),
  },
  {
    file: "health.html",
    active: "health",
    title: "Health Library",
    description:
      "Plain-language women's health guides on PCOS, heavy periods, pregnancy, fibroids and laparoscopic surgery, reviewed for patients of Maya Women's Clinic, Chandrapur.",
    body: healthPage(),
  },
  {
    file: "contact.html",
    active: "contact",
    title: "Contact & Book an Appointment",
    description:
      "Book an appointment with Dr. Amit Gurnule at Maya Women's Clinic, Khobragade Complex, near Jayant Talkies, Chandrapur. Call, WhatsApp or send a booking request. Mon–Sat 10:30 AM – 9:00 PM.",
    body: contactPage(),
  },
];
for (const pg of pages) {
  const html = layout({
    title: pg.title,
    description: pg.description,
    body: pg.body,
    active: pg.active,
    jsonLd: pg.jsonLd || "",
  });
  fs.writeFileSync(p(pg.file), html, "utf8");
}

// Articles
fs.mkdirSync(p("health"), { recursive: true });
for (const a of articles) {
  const html = layout({
    title: a.title,
    description: a.excerpt,
    body: articlePage(a),
    active: "health",
  });
  fs.writeFileSync(p("health", `${a.slug}.html`), html, "utf8");
}

// 404 (root-absolute asset paths are handled by layout)
fs.writeFileSync(
  p("404.html"),
  layout({
    title: "Page not found",
    description: "The page you were looking for could not be found.",
    body: notFoundPage(),
    active: "none",
  }),
  "utf8"
);

// 6. robots.txt + sitemap.xml (update SITE_URL when a custom domain is connected)
const SITE_URL = "https://maya-womens-clinic.vercel.app";
const sitemapUrls = [
  ...pages.map((pg) => ({ loc: `${SITE_URL}/${pg.file}`, pri: pg.file === "index.html" ? "1.0" : "0.8" })),
  ...articles.map((a) => ({ loc: `${SITE_URL}/health/${a.slug}.html`, pri: "0.6" })),
];
fs.writeFileSync(
  p("sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls
    .map((u) => `  <url><loc>${u.loc}</loc><priority>${u.pri}</priority></url>`)
    .join("\n")}\n</urlset>\n`,
  "utf8"
);
fs.writeFileSync(p("robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`, "utf8");

// 7. vercel.json
const vercelJson = {
  $schema: "https://openapi.vercel.sh/vercel.json",
  framework: null,
  outputDirectory: ".",
  cleanUrls: false,
  trailingSlash: false,
  headers: [
    {
      source: "/assets/(.*)",
      headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
    },
    {
      source: "/api/(.*)",
      headers: [{ key: "Cache-Control", value: "no-store" }],
    },
    {
      source: "/(.*)",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      ],
    },
  ],
};
fs.writeFileSync(p("vercel.json"), JSON.stringify(vercelJson, null, 2), "utf8");

// 8. Build audit — every local src/href referenced in HTML must exist on disk
const htmlFiles = walk(ROOT).filter((f) => f.endsWith(".html") && !f.includes(`${path.sep}src${path.sep}`));
let errors = 0;
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  const refs = new Set();
  for (const m of html.matchAll(/(?:href|src)="(\/[^"#?]*)(?:\?[^"]*)?"/g)) refs.add(m[1]);
  for (const ref of refs) {
    if (ref.startsWith("/api/")) continue;
    const target = ref === "/" ? "/index.html" : ref;
    const onDisk = p(target.replace(/^\//, ""));
    if (!fs.existsSync(onDisk)) {
      // clean URLs like /about could be directories — flag anything without an extension
      console.error(`  MISSING ${ref} referenced in ${path.relative(ROOT, file)}`);
      errors++;
    }
  }
  // scripts must have src or no text, and all local scripts must exist (covered above)
  const scriptOpens = (html.match(/<script\b/g) || []).length;
  const scriptCloses = (html.match(/<\/script>/g) || []).length;
  if (scriptOpens !== scriptCloses) {
    console.error(`  SCRIPT TAG MISMATCH in ${path.relative(ROOT, file)}`);
    errors++;
  }
}
if (errors) {
  console.error(`\nBuild audit failed with ${errors} error(s).`);
  process.exit(1);
}

const kb = (f) => Math.round(fs.statSync(f).size / 1024);
console.log(`Built ${pages.length + articles.length} pages + 404`);
console.log(`  index.html ${kb(p("index.html"))} KB · services.html ${kb(p("services.html"))} KB · style.css ${kb(p("assets/css/style.css"))} KB · app.js ${kb(p("assets/js/app.js"))} KB`);
console.log(`Audit passed: all local href/src references resolve (${htmlFiles.length} HTML files).`);

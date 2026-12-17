# Maya Women's Clinic — Dr. Amit Gurnule (website demo)

A fast, multi-page, interactive website for **Dr. Amit Gurnule**, obstetrician, gynaecologist and
gynaec laparoscopic surgeon, practising at **Maya Women's Clinic, Chandrapur** (with a second clinic
in Nagpur).

Built as a static site with a small Node generator + one Vercel serverless function for appointment
requests. No frameworks, no runtime dependencies.

---

## ⚠️ Before launch — four things to confirm with the clinic

1. **Phone / WhatsApp number.** The Chandrapur Google Business Profile lists **no phone number**
   (the listing literally says "Add place's phone number"). The number used across this demo is
   **+91 80480 38876**, which is the number published on the clinic's **Nagpur** Google listing.
   It is used for both the "Call clinic" links and the WhatsApp handoff. Replace it with the
   Chandrapur clinic's mobile/WhatsApp number — it appears in **one place**:
   `src/data.mjs` → `phoneDisplay`, `phoneTel`, `whatsapp` (digits only, with country code, for wa.me).
2. **Doctor's photograph.** The client-supplied portrait is now integrated (hero, "Meet your
   doctor", About page, booking modal, article byline, avatars). Source file was 228×324 px, so
   `src/assets/img/doctor.png` (456×612, transparent cut-out) and `doctor-avatar.jpg` (480×480)
   were upscaled from it. If a higher-resolution original becomes available, drop it in and
   regenerate those two files — no template changes needed.
3. **Experience figure.** "17+ years" comes from the client brief; the doctor's LinkedIn profile
   says "at least 9 years" and directory listings quote 21 and 27 years. Use whichever figure the
   doctor confirms — it lives in `src/data.mjs` → `experience` and hero copy.
4. **Clinic hours.** The Google Business Profile says Mon–Sat 10:30 AM – 9:00 PM, Sunday closed.
   Some directories still say Fri–Sat only, 11 AM – 7 PM. The site follows the Google profile.

---

## What is in the site

| Page | File | Highlights |
|---|---|---|
| Home | `index.html` | Hero, animated condition marquee, stats band, **"What brings you in?" concern finder**, featured services, doctor intro, 4 pillars, visit journey, due-date calculator, Google reviews slider, myths vs facts, health library preview, FAQ, CTA |
| About | `about.html` | Approach, training timeline (MBBS IGGMC → MS KEM Mumbai → fellowships → FMAS), AMOGS 2025 role, both clinics |
| Services | `services.html` | All 14 services with **category filter tabs**, **detail modal** per service, concern finder, FAQ |
| Pregnancy care | `pregnancy-care.html` | Antenatal, delivery, high-risk, postnatal; visit schedule; **warning-signs checklist**; C-section explained; due-date calculator |
| Laparoscopic surgery | `laparoscopic-surgery.html` | 6 procedures, laparoscopic vs open comparison table, before/after timeline, second-opinion section |
| Fertility & PCOS | `fertility-pcos.html` | When to seek help, 5-step fertility work-up, **PCOS self-check quiz**, PCOS care, **ovulation calculator** |
| Health library | `health.html` + 5 × `health/<slug>.html` | Full articles with key takeaways, sticky table of contents, reading-progress bar, related posts |
| Contact | `contact.html` | Call/WhatsApp cards, hours with "today" highlight, Google map embed, appointment form |
| 404 | `404.html` | Friendly recovery page |

Every page also has: sticky header with live **Open now / Closed** status, mobile off-canvas menu,
WhatsApp float, back-to-top, sticky mobile action bar (Call · WhatsApp · Book visit), and a
**3-step booking wizard** (reason → date & time with real Mon–Sat slot logic and Sunday closure →
details) whose final screen hands the patient to WhatsApp with a pre-filled message and reference number.

### Interactive tools (all client-side, no data leaves the browser)
- **Due-date calculator** — Naegele's rule adjusted for cycle length, current gestational age,
  trimester, days to go and six pregnancy milestones.
- **Ovulation calculator** — fertile window + next three cycles for regular cycles.
- **PCOS self-check** — 8 Yes/No questions, banded result with disclaimer (awareness tool, not a diagnosis).
- **Concern finder** — maps 8 common concerns to the right service, guidance and booking CTA.

---

## Project structure

```
.
├── index.html, about.html, …      ← generated pages (deploy root = repo root)
├── health/<slug>.html             ← generated articles
├── assets/                        ← copied from src/assets (CSS, JS, images, favicon)
├── api/lead.js                    ← Vercel serverless function (POST /api/lead)
├── vercel.json                    ← caching + security headers
├── 404.html, robots.txt
├── build.mjs                      ← generator + build audit (fails on missing refs)
└── src/
    ├── data.mjs                   ← ALL content + contact config (single source of truth)
    ├── layout.mjs                 ← head, header, footer, floating actions, booking modal, icons
    ├── components.mjs             ← service card, post card, reviews, FAQs, calculators, CTA band
    ├── pages/*.mjs                ← one module per page
    ├── assets/css/style.css       ← design system (Fraunces + Plus Jakarta Sans, rose/plum palette)
    ├── assets/js/app.js           ← all interactions (vanilla JS, no dependencies)
    └── api/lead.js                ← source of the serverless function
```

To change copy, contact details or services, edit **`src/data.mjs`** (or the relevant
`src/pages/*.mjs`) and run:

```bash
node build.mjs
```

The build copies assets, fingerprints every asset URL with `?v=<md5>` (so Vercel's immutable
caching never serves a stale stylesheet), regenerates all 14 HTML files and **audits** that every
local `href`/`src` resolves on disk.

Local preview: `python -m http.server 8099` then open <http://127.0.0.1:8099/index.html>.

---

## Appointment requests

The site's forms POST JSON to `/api/lead` (`api/lead.js`). The function validates the payload and
can deliver it anywhere via environment variables (set in Vercel → Project → Settings → Environment
Variables):

| Variable | Purpose |
|---|---|
| `LEAD_WEBHOOK_URL` | Any endpoint accepting JSON (Zapier, Make, Slack webhook, n8n, Google Apps Script) |
| `RESEND_API_KEY` + `LEAD_EMAIL_TO` | Email delivery via Resend (`LEAD_EMAIL_FROM` optional) |

With nothing configured, requests are **not stored** — they are logged to Vercel's function logs and
the browser shows the confirmation screen with the **"Send on WhatsApp"** button, which is the
clinic's primary booking channel (the patient sends the pre-filled message from her own WhatsApp).
The function returns `{ok, ref, delivered}`; the UI text is the same either way ("Your request is
ready…"), so nothing claims the request was delivered when it was not.

For a production launch, the simplest reliable setup is a `LEAD_WEBHOOK_URL` (Zapier/Make → Google
Sheet + WhatsApp/email alert) or Resend email to the clinic's inbox.

---

## Deployment

- **GitHub:** <https://github.com/Neenad123/maya-womens-clinic> (the repo root is the deploy root)
- **Vercel:** static deploy, framework preset "Other", no build command required. `vercel deploy --prod`
  or connect the repo.

After deploying, confirm:
1. `/index.html` and `/assets/css/style.css` return 200 (CSS source, not a 404).
2. A booking request completes and lands on the "Send on WhatsApp" screen.
3. When a custom domain (`mayawomensclinic.com` currently does not resolve) is connected, change
   `SITE_URL` in `build.mjs`, rebuild and redeploy so `sitemap.xml` and `robots.txt` point at it.

---

## Sources used for the content

- **Google Business Profile** (via the place link and Maps place ID `ChIJccCbGfvV0jsRFwimj26_pGg`):
  name, address (Khobragade Complex, near Jayant Talkies, Bazar Ward, Chandrapur 442402), category,
  hours, rating **5.0 (21 reviews)**, and the quoted patient reviews.
- **Google Business Profile (Nagpur)** — Maya Women's Clinic, Mangalam Snehdeep Apartment, West High
  Court Road, Surendra Nagar, Pratap Nagar, Nagpur 440015; Mon–Sat 11:00–22:00; phone +91 80480 38876;
  rating 4.6 (9 reviews).
- **Dr. Amit Gurunule's LinkedIn** — MBBS IGGMC Nagpur, MS (OBGY) Seth GS Medical College & KEM
  Hospital Mumbai, fellowships in advanced gynaec laparoscopic surgery, ultrasonography and
  colposcopy; "almost 1000s of Lap surgeries"; practices in Nagpur & Chandrapur.
- **AMOGS 2025 scientific programme (FOGSI PDF)** — Dr. Amit Gurnule listed on the organising committee
  and as a panelist ("Complications in Laparoscopy: From Entry to Exit").
- **Client brief** — 17+ years of experience, Maya Women's Clinic, Chandrapur, services list.
- **Justdial listing** — category, rating 4.8 (23 ratings) as displayed in search results.

Medical copy (service descriptions, visit schedule, warning signs, PCOS/fertility information,
myths, FAQs, articles) is standard patient-education content written for the site and should be
reviewed by Dr. Gurnule before launch.

## Photography

**Dr. Amit Gurnule's portrait** is client-supplied. The original PNG (228×324, transparent
background, blue scrubs, arms folded) was trimmed, the pale fade strip at the base removed, the
bottom 30 px dissolved to transparency so it sits naturally on the blush panels, upscaled 2× with
Lanczos + light unsharp mask, and saved as `doctor.png`; a square head-and-shoulders crop on a
blush gradient became `doctor-avatar.jpg`. It is used in the home hero frame, the home "Meet your
doctor" panel, the About page hero, the booking-modal doctor chip, article author rows and the
hero name card.

Stock photos are from Unsplash (free to use under the Unsplash License), downloaded and resized
locally so the site does not hotlink. They show generic scenes (pregnancy, motherhood, a
consultation desk, clinic interior) and are **not** presented as photographs of Dr. Gurnule, his
staff or his premises. Unsplash photo IDs: `photo-1493894473891-10fc1e5dbd22` (pregnancy),
`photo-1531983412531-1f49a365ffed` (mother & baby), `photo-1544126592-807ade215a0b` (newborn),
`photo-1555252333-9f8e92e65df9` (baby feet), `photo-1576091160550-2173dba999ef` (consultation desk),
`photo-1519494026892-80bbd2d6fd0d` (clinic interior), `photo-1584515933487-779824d29309` (hands),
`photo-1518310383802-640c2de311b2` (family), `photo-1559839734-2b71ea197ec2` (female doctor),
`photo-1516585427167-9f4af9627e6c` (portrait). Replace with the clinic's own photos when available.

## Accessibility & quality notes

- Skip link, semantic landmarks, labelled forms, `aria-live` results, visible focus rings.
- Every animation has a `prefers-reduced-motion` fallback; scroll reveal is driven by
  IntersectionObserver **with a 2.6 s failsafe** and is gated on a `js` class, so content stays
  readable if JavaScript fails.
- Verified no horizontal overflow from 320 px to 1440 px; the mobile drawer is `display:none` when
  closed so it never leaks into scroll width.
- Forms validate client-side and server-side (Indian mobile pattern, consent, date format).
- No analytics/tag containers are injected. Named events (`consultation_booked`, `whatsapp_click`,
  `phone_click`, `cta_click`, `due_date_calculated`, `pcos_quiz_completed`, …) are pushed to
  `window.dataLayer` so GTM/GA4 can be attached later without touching the code.

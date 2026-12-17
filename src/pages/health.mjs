import { site, articles } from "../data.mjs";
import { asset, icon, esc, waLink, WA_DEFAULT } from "../layout.mjs";
import { phero, postCard, ctaBand, img } from "../components.mjs";

export function healthPage() {
  return `
${phero({
  crumbs: [["Home", "/index.html"], ["Health Library"]],
  title: "Women's health, <em>explained clearly</em>",
  lead: "Practical guides on PCOS, periods, pregnancy, fibroids and gynaecological surgery — written in plain language and reviewed for patients of Maya Women's Clinic.",
  chips: ["PCOS", "Heavy periods", "Pregnancy", "Fibroids", "Laparoscopic surgery"],
  center: true,
})}

<section class="sec sec--tight">
  <div class="wrap">
    <div class="posts">
      ${articles.map((a, i) => postCard(a, i)).join("\n      ")}
    </div>
    <div class="reveal" style="margin-top:36px;background:var(--bg-2);border:1px solid var(--line);border-radius:24px;padding:26px 28px;display:flex;gap:16px;align-items:flex-start;flex-wrap:wrap">
      <span class="svc__ico" style="background:#fff;color:var(--rose);flex:none">${icon("heart")}</span>
      <div style="flex:1;min-width:240px">
        <h3 style="margin-bottom:6px">Have a question that isn't answered here?</h3>
        <p style="color:var(--muted);font-size:.93rem;margin:0">These guides are general education — your situation may need a different answer. Bring your question to a consultation and we will address it directly.</p>
      </div>
      <button type="button" class="btn btn--primary" data-book data-source="health-index" style="flex:none">Ask the doctor</button>
    </div>
    <p style="font-size:.8rem;color:var(--muted);margin-top:18px">All articles are reviewed by Dr. Amit Gurnule, MBBS, MS (Obstetrics &amp; Gynaecology), FMAS. They are for education only and do not replace a consultation. In an emergency, go to the nearest hospital.</p>
  </div>
</section>

${ctaBand({ eyebrow: "Still unsure?", title: "Reading helps. A consultation settles it.", text: "If a symptom has been worrying you, book a visit. Assessment, examination and — only if needed — tests will give you a definite answer.", primary: "Book an appointment" })}
`;
}

export function articlePage(a) {
  const others = articles.filter((x) => x.slug !== a.slug).slice(0, 3);
  return `
<div class="readbar" aria-hidden="true"></div>
<article>
  <header class="article-hero">
    <div class="wrap">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="/index.html">Home</a><span>/</span><a href="/health.html">Health Library</a><span>/</span><span aria-current="page" style="opacity:1;color:var(--ink-2);font-weight:600">${esc(a.category)}</span></nav>
      <div class="article-hero__meta"><span class="pill">${esc(a.category)}</span><span>${esc(a.date)}</span><span>·</span><span>${esc(a.read)}</span></div>
      <h1>${esc(a.title)}</h1>
      <p class="lead">${esc(a.excerpt)}</p>
      <div class="article-cover">${img(a.img, a.title, "", true)}</div>
    </div>
  </header>

  <section class="sec">
    <div class="wrap article-grid">
      <div class="prose">
        <div class="takeaways">
          <h2>Key takeaways</h2>
          <ul>
            ${a.takeaways.map((t) => `<li>${icon("check")}<span>${esc(t)}</span></li>`).join("\n            ")}
          </ul>
        </div>
        ${a.sections.map((s) => `<h2 id="${s.id}">${esc(s.h)}</h2>
        ${(s.p || []).map((p) => `<p>${esc(p)}</p>`).join("\n        ")}
        ${s.list ? `<ul>${s.list.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>` : ""}
        ${(s.pAfter || []).map((p) => `<p>${esc(p)}</p>`).join("\n        ")}`).join("\n        ")}

        <div class="author-row">
          <span class="hero__avatar"><img src="${asset("/assets/img/doctor-avatar.jpg")}" alt="" width="44" height="44"></span>
          <div><b>Reviewed by Dr. Amit Gurnule</b><span>MBBS, MS (Obstetrics &amp; Gynaecology), FMAS · Maya Women's Clinic, Chandrapur</span></div>
        </div>
        <p style="font-size:.82rem;color:var(--muted);margin-top:18px;padding:16px 18px;background:var(--bg-2);border-radius:14px">${esc(site.disclaimer)} Fertility, pregnancy and gynaecological decisions should be made with your doctor after an examination and, where needed, tests.</p>
      </div>
      <aside class="article-side">
        <nav class="toc" aria-label="In this article">
          <h3>In this article</h3>
          ${a.sections.map((s) => `<a href="#${s.id}">${esc(s.h)}</a>`).join("\n          ")}
        </nav>
        <div class="side-cta">
          <h3>Have a question about this?</h3>
          <p>Book a consultation with Dr. Amit Gurnule at Maya Women's Clinic, Chandrapur.</p>
          <button type="button" class="btn btn--light btn--sm" data-book data-source="article-sidebar" data-reason="New consultation" data-notes="Read: ${esc(a.title)}">Book an appointment</button>
          <a href="${waLink("Hello Maya Women's Clinic, I have a question after reading: " + a.title)}" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:6px;margin-top:12px;color:#ffc9a8;font-weight:700;font-size:.84rem">${icon("whatsapp", "ico--solid")} Ask on WhatsApp</a>
        </div>
      </aside>
    </div>
  </section>
</article>

<section class="sec sec--tint sec--tight">
  <div class="wrap">
    <div class="sec__head sec__head--row reveal">
      <div><span class="eyebrow">Keep reading</span><h2>More from the health library</h2></div>
      <a class="btn btn--outline" href="/health.html">All guides ${icon("arrow")}</a>
    </div>
    <div class="posts">
      ${others.map((o, i) => postCard(o, i)).join("\n      ")}
    </div>
  </div>
</section>

${ctaBand()}
`;
}

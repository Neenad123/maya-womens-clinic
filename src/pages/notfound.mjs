import { icon } from "../layout.mjs";

export function notFoundPage() {
  return `
<section class="nf">
  <div class="wrap">
    <div class="nf__code">404</div>
    <h1 style="font-size:clamp(1.8rem,3.4vw,2.6rem);margin-bottom:12px">This page has moved on</h1>
    <p>The link may be out of date, or the page may have been renamed. Let's get you back to something useful.</p>
    <div class="nf__btns">
      <a class="btn btn--primary" href="/index.html">${icon("arrow")} Back to home</a>
      <a class="btn btn--outline" href="/services.html">Browse services</a>
      <a class="btn btn--outline" href="/contact.html">Contact the clinic</a>
    </div>
  </div>
</section>`;
}

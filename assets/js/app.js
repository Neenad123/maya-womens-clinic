/* ==========================================================================
   Maya Women's Clinic — interactions
   No dependencies. Every feature degrades to readable content without JS.
   ========================================================================== */
(function () {
  "use strict";
  var doc = document;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };

  function readJSON(id, fallback) {
    var el = doc.getElementById(id);
    if (!el) return fallback;
    try { return JSON.parse(el.textContent); } catch (e) { return fallback; }
  }
  var services = readJSON("servicesData", []);
  var concerns = readJSON("concernsData", []);

  function track(name, data) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(Object.assign({ event: name }, data || {}));
  }

  var PHONE_TEL = (function () { var a = $("a[href^='tel:']"); return a ? a.getAttribute("href").replace("tel:", "") : ""; })();
  var WHATSAPP = (function () { var a = $(".float-wa, .mobile-bar a[href*='wa.me']"); if (!a) return ""; var m = a.getAttribute("href").match(/wa\.me\/(\d+)/); return m ? m[1] : ""; })();
  function waLink(text) { return "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(text); }

  /* ---------------------------------------------------------------------
     Header, nav, open status
     --------------------------------------------------------------------- */
  var head = $("#siteHead");
  function onScroll() {
    if (head) head.classList.toggle("is-stuck", window.scrollY > 8);
    var top = $("#toTop");
    if (top) top.classList.toggle("is-show", window.scrollY > 700);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var navToggle = $("#navToggle");
  var nav = $("#primaryNav");
  function setNav(open) {
    if (!nav || !navToggle) return;
    nav.classList.toggle("is-open", open);
    doc.body.classList.toggle("nav-open", open);
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  if (navToggle) navToggle.addEventListener("click", function () { setNav(!nav.classList.contains("is-open")); });
  if (nav) nav.addEventListener("click", function (e) { if (e.target.closest("a")) setNav(false); });

  // Clinic time is always India Standard Time, whatever the visitor's timezone
  function istNow() {
    try {
      var parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
      var get = function (t) { var p = parts.filter(function (x) { return x.type === t; })[0]; return p ? p.value : ""; };
      var map = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      var h = parseInt(get("hour"), 10) % 24;
      return { day: map[get("weekday")] != null ? map[get("weekday")] : new Date().getDay(), mins: h * 60 + parseInt(get("minute"), 10) };
    } catch (e) {
      var d = new Date();
      return { day: d.getDay(), mins: d.getHours() * 60 + d.getMinutes() };
    }
  }

  // Open / closed status pill (Chandrapur hours: Mon–Sat 10:30–21:00)
  (function () {
    var el = $("[data-open-status]");
    if (!el) return;
    var txt = $("[data-open-text]", el);
    var now = istNow();
    var day = now.day;
    var mins = now.mins;
    var open = day !== 0 && mins >= 630 && mins < 1260;
    el.classList.toggle("is-closed", !open);
    if (txt) {
      if (open) txt.textContent = "Open now · closes 9:00 PM";
      else if (day === 0) txt.textContent = "Closed today (Sunday) · opens Mon 10:30 AM";
      else if (mins < 630) txt.textContent = "Opens today at 10:30 AM";
      else txt.textContent = "Closed now · opens tomorrow 10:30 AM";
    }
  })();

  /* ---------------------------------------------------------------------
     Scroll reveal (with failsafe so nothing stays hidden)
     --------------------------------------------------------------------- */
  var revealEls = $$(".reveal");
  if (revealEls.length) {
    if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
      revealEls.forEach(function (el) { io.observe(el); });
      setTimeout(function () { revealEls.forEach(function (el) { el.classList.add("is-in"); }); }, 2600);
    } else {
      revealEls.forEach(function (el) { el.classList.add("is-in"); });
    }
  }

  /* ---------------------------------------------------------------------
     Modal helpers
     --------------------------------------------------------------------- */
  var lastFocus = null;
  function openModal(m) {
    if (!m) return;
    lastFocus = doc.activeElement;
    m.classList.add("is-open");
    m.setAttribute("aria-hidden", "false");
    doc.body.style.overflow = "hidden";
    var f = m.querySelector("[autofocus], input:not([type=hidden]), button, a[href]");
    if (f) setTimeout(function () { try { f.focus({ preventScroll: true }); } catch (e) { f.focus(); } }, 120);
  }
  function closeModal(m) {
    if (!m) return;
    m.classList.remove("is-open");
    m.setAttribute("aria-hidden", "true");
    doc.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  doc.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var open = $(".modal.is-open");
    if (open) { closeModal(open); return; }
    if (nav && nav.classList.contains("is-open")) setNav(false);
  });
  // backdrop click / close buttons
  doc.addEventListener("click", function (e) {
    var closer = e.target.closest("[data-book-close]");
    if (closer) { var m = closer.closest(".modal"); if (m) closeModal(m); }
    if (e.target.classList && e.target.classList.contains("modal__backdrop")) closeModal(e.target.closest(".modal"));
    if (e.target === doc.body && nav && nav.classList.contains("is-open")) setNav(false);
  });

  /* ---------------------------------------------------------------------
     Booking wizard
     --------------------------------------------------------------------- */
  var bookModal = $("#bookModal");
  var bookForm = $("#bookForm");
  var bookState = { step: 1, reason: null };
  var slotSets = {
    Chandrapur: {
      morning: ["10:30 AM", "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM", "1:00 PM"],
      evening: ["5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM"]
    },
    Nagpur: {
      morning: ["11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM"],
      evening: ["5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM"]
    }
  };
  var REASON_BY_SERVICE = {
    "antenatal-care": "Pregnancy care", "labour-delivery": "Pregnancy care", "high-risk-pregnancy": "Pregnancy care",
    "postnatal-care": "Postnatal check", "pcos-hormonal": "PCOS / menstrual concern", "menstrual-disorders": "PCOS / menstrual concern",
    "infections": "New consultation", "fibroids-cysts": "Second opinion for surgery", "menopause": "New consultation",
    "adolescent-gynae": "New consultation", "infertility": "Fertility / trying to conceive",
    "laparoscopic-surgery": "Second opinion for surgery", "hysteroscopy": "Second opinion for surgery", "ultrasonography": "New consultation"
  };

  function pad(n) { return n < 10 ? "0" + n : "" + n; }
  function toISO(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function prettyDate(iso) {
    if (!iso) return "";
    var p = iso.split("-");
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    return d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
  }
  function isSunday(iso) {
    var p = iso.split("-");
    return new Date(+p[0], +p[1] - 1, +p[2]).getDay() === 0;
  }

  function bookStep(n) {
    if (!bookForm) return;
    bookState.step = n;
    $$(".bstep", bookForm).forEach(function (s) { s.classList.toggle("is-active", +s.getAttribute("data-step") === n); });
    $$(".book__steps span", bookModal).forEach(function (s) {
      var d = +s.getAttribute("data-dot");
      s.classList.toggle("is-on", d === n);
      s.classList.toggle("is-done", d < n);
    });
    var err = $("[data-err='" + n + "']", bookForm);
    if (err) err.textContent = "";
    var first = bookForm.querySelector(".bstep.is-active input:not([type=hidden]):not([type=radio]), .bstep.is-active textarea");
    if (first) setTimeout(function () { try { first.focus({ preventScroll: true }); } catch (e) {} }, 80);
  }

  function renderSlots() {
    var list = $("#slotList");
    var timeInput = $("#bookTime");
    if (!list || !bookForm) return;
    var date = bookForm.elements.date.value;
    var clinic = bookForm.elements.clinic.value || "Chandrapur";
    timeInput.value = "";
    if (!date) { list.innerHTML = '<span class="slots__empty">Choose a date to see available times.</span>'; return; }
    if (isSunday(date)) { list.innerHTML = '<span class="slots__note">The clinic is closed on Sundays. Please pick Monday to Saturday.</span>'; return; }
    var sets = slotSets[clinic] || slotSets.Chandrapur;
    var html = "";
    [["Morning", sets.morning], ["Evening", sets.evening]].forEach(function (grp) {
      grp[1].forEach(function (t) {
        html += '<button type="button" class="slot" data-time="' + t + '" aria-label="' + grp[0] + " " + t + '">' + t + "</button>";
      });
    });
    list.innerHTML = html;
  }
  if (bookForm) {
    var today = new Date();
    var maxD = new Date(); maxD.setDate(maxD.getDate() + 90);
    bookForm.elements.date.min = toISO(today);
    bookForm.elements.date.max = toISO(maxD);
    bookForm.elements.date.addEventListener("change", renderSlots);
    bookForm.elements.clinic.addEventListener("change", function () { renderSlots(); });
    $("#slotList").addEventListener("click", function (e) {
      var b = e.target.closest(".slot");
      if (!b) return;
      $$(".slot", this).forEach(function (s) { s.classList.remove("is-sel"); s.setAttribute("aria-pressed", "false"); });
      b.classList.add("is-sel"); b.setAttribute("aria-pressed", "true");
      $("#bookTime").value = b.getAttribute("data-time");
      var err = $("[data-err='2']", bookForm); if (err) err.textContent = "";
    });

    bookForm.addEventListener("click", function (e) {
      if (e.target.closest("[data-next]")) {
        if (bookState.step === 1) { bookStep(2); return; }
        if (bookState.step === 2) {
          var date = bookForm.elements.date.value;
          var time = bookForm.elements.time.value;
          var err = $("[data-err='2']", bookForm);
          if (!date) { err.textContent = "Please choose a preferred date."; return; }
          if (isSunday(date)) { err.textContent = "Sundays are closed — please pick another day."; return; }
          if (!time) { err.textContent = "Please pick a time slot that suits you."; return; }
          bookStep(3);
        }
        return;
      }
      if (e.target.closest("[data-prev]")) {
        bookStep(Math.max(1, bookState.step - 1));
      }
    });

    bookForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = bookForm.elements;
      var err = $("[data-err='3']", bookForm);
      var name = (f.name.value || "").trim();
      var phoneRaw = (f.phone.value || "").replace(/[^\d]/g, "");
      if (phoneRaw.length === 12 && phoneRaw.indexOf("91") === 0) phoneRaw = phoneRaw.slice(2);
      if (name.length < 2) { err.textContent = "Please enter your name."; f.name.focus(); return; }
      if (!/^[6-9]\d{9}$/.test(phoneRaw)) { err.textContent = "Enter a valid 10-digit Indian mobile number."; f.phone.focus(); return; }
      if (!f.consent.checked) { err.textContent = "Please tick the consent box so we can contact you."; return; }
      err.textContent = "";

      var reason = (f.reason.value || "New consultation");
      var payload = {
        name: name, phone: phoneRaw, reason: reason,
        date: f.date.value, time: f.time.value, clinic: f.clinic.value,
        notes: (f.notes.value || "").trim(), source: "booking-wizard", page: doc.body.getAttribute("data-page") || ""
      };
      var ref = "MWC-" + Date.now().toString(36).toUpperCase().slice(-5);
      var msg = "Hello Maya Women's Clinic, I would like to book an appointment with Dr. Amit Gurnule.\n"
        + "Name: " + payload.name + "\n"
        + "Reason: " + payload.reason + "\n"
        + "Preferred: " + prettyDate(payload.date) + ", " + payload.time + " (" + payload.clinic + ")\n"
        + "Mobile: " + payload.phone
        + (payload.notes ? "\nNote: " + payload.notes : "")
        + "\nRef: " + ref;
      var submitBtn = $("[data-submit]", bookForm);
      if (submitBtn) { submitBtn.disabled = true; submitBtn.style.opacity = ".7"; }

      function finish() {
        if (submitBtn) { submitBtn.disabled = false; submitBtn.style.opacity = ""; }
        var done = $("#bookDone");
        if (!done) return;
        $("#bookWa").href = waLink(msg);
        $("#bookRef").textContent = ref;
        bookForm.hidden = true;
        $(".book__steps", bookModal).hidden = true;
        done.hidden = false;
        track("consultation_booked", { source: "booking-wizard", reason: reason, clinic: payload.clinic });
      }

      if (window.fetch) {
        fetch("/api/lead", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        }).then(function () { finish(); }).catch(function () { finish(); });
      } else { finish(); }
    });
  }

  function openBooking(opts) {
    if (!bookModal || !bookForm) return;
    opts = opts || {};
    var done = $("#bookDone");
    if (done && !done.hidden) {
      done.hidden = true; bookForm.hidden = false; bookForm.reset();
      var stepsEl = $(".book__steps", bookModal); if (stepsEl) stepsEl.hidden = false;
      $("#slotList").innerHTML = '<span class="slots__empty">Choose a date to see available times.</span>';
    }
    if (opts.reason) {
      var radios = $$("input[name=reason]", bookForm);
      var match = radios.filter(function (r) { return r.value.toLowerCase().indexOf(opts.reason.toLowerCase().split(" ")[0]) === 0; })[0];
      if (match) match.checked = true;
    }
    if (opts.clinic) bookForm.elements.clinic.value = opts.clinic;
    var notes = bookForm.elements.notes;
    if (opts.notes && notes && !notes.value) notes.value = opts.notes;
    bookStep(1);
    renderSlotsIfDate();
    openModal(bookModal);
    track("cta_click", { source: opts.source || "book" });
  }
  function renderSlotsIfDate() {
    if (bookForm && bookForm.elements.date.value) renderSlots();
  }
  doc.addEventListener("click", function (e) {
    var t = e.target.closest("[data-book]");
    if (!t) return;
    e.preventDefault();
    openBooking({
      reason: t.getAttribute("data-reason") || "",
      clinic: t.getAttribute("data-clinic") || "",
      notes: t.getAttribute("data-notes") || "",
      source: t.getAttribute("data-source") || "cta"
    });
  });
  // phone / whatsapp click tracking
  doc.addEventListener("click", function (e) {
    var t = e.target.closest("[data-track]");
    if (t) track(t.getAttribute("data-track"), { page: doc.body.getAttribute("data-page") || "" });
  });

  /* ---------------------------------------------------------------------
     Service detail modal
     --------------------------------------------------------------------- */
  var svcModal = null;
  function buildSvcModal() {
    svcModal = doc.createElement("div");
    svcModal.className = "modal";
    svcModal.id = "svcModal";
    svcModal.setAttribute("aria-hidden", "true");
    svcModal.innerHTML = '<div class="modal__backdrop"></div><div class="detail" role="dialog" aria-modal="true" aria-labelledby="svcTitle">'
      + '<button class="modal__x" type="button" aria-label="Close service details"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>'
      + '<div class="detail__svg" data-d-icon></div><h3 id="svcTitle" data-d-title></h3><p data-d-summary></p>'
      + '<h4>What it includes</h4><ul data-d-list></ul>'
      + '<div class="detail__when"><strong>When to see us</strong><span data-d-when></span></div>'
      + '<div class="detail__cta"><button type="button" class="btn btn--primary" data-book data-source="service-modal">Book about this</button>'
      + '<a class="btn btn--outline" href="tel:' + PHONE_TEL + '">Call the clinic</a></div></div>';
    doc.body.appendChild(svcModal);
    svcModal.addEventListener("click", function (e) {
      if (e.target.closest(".modal__backdrop") || e.target.closest(".modal__x")) closeModal(svcModal);
    });
    svcModal.addEventListener("click", function (e) {
      var b = e.target.closest("[data-book]");
      if (b) closeModal(svcModal);
    });
  }
  function openService(id) {
    var s = services.filter(function (x) { return x.id === id; })[0];
    if (!s) return;
    if (!svcModal) buildSvcModal();
    $("[data-d-title]", svcModal).textContent = s.title;
    $("[data-d-summary]", svcModal).textContent = s.summary;
    $("[data-d-when]", svcModal).textContent = s.when;
    $("[data-d-icon]", svcModal).innerHTML = s.iconSvg || "";
    $("[data-d-list]", svcModal).innerHTML = s.includes.map(function (i) {
      return '<li><svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12.5l5 5 10-11"/></svg><span>' + i + "</span></li>";
    }).join("");
    var bookBtn = $(".detail__cta [data-book]", svcModal);
    bookBtn.setAttribute("data-reason", REASON_BY_SERVICE[s.id] || "New consultation");
    bookBtn.setAttribute("data-notes", "Interested in: " + s.title);
    openModal(svcModal);
  }
  doc.addEventListener("click", function (e) {
    var t = e.target.closest("[data-service]");
    if (!t) return;
    e.preventDefault();
    openService(t.getAttribute("data-service"));
  });

  /* ---------------------------------------------------------------------
     Services page filter tabs
     --------------------------------------------------------------------- */
  $$(".tabs").forEach(function (tabs) {
    var grid = $("#svcGrid");
    if (!grid) return;
    tabs.addEventListener("click", function (e) {
      var b = e.target.closest(".tab");
      if (!b) return;
      var cat = b.getAttribute("data-filter");
      $$(".tab", tabs).forEach(function (x) { x.classList.toggle("is-on", x === b); x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      $$(".svc", grid).forEach(function (card) {
        card.classList.toggle("is-hidden", !(cat === "all" || card.getAttribute("data-cat") === cat));
      });
    });
  });

  /* ---------------------------------------------------------------------
     Concern finder
     --------------------------------------------------------------------- */
  $$("[data-finder]").forEach(function (finder) {
    var chips = $(".finder__chips", finder);
    var out = $(".finder__out", finder);
    if (!chips || !out || !concerns.length) return;
    function show(id) {
      var c = concerns.filter(function (x) { return x.id === id; })[0];
      if (!c) return;
      var svc = services.filter(function (x) { return x.id === c.service; })[0] || {};
      $$(".fchip", chips).forEach(function (b) {
        var on = b.getAttribute("data-concern") === id;
        b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      var reason = REASON_BY_SERVICE[c.service] || "New consultation";
      out.innerHTML = '<span class="finder__tag"><svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>' + c.tag + "</span>"
        + "<h3>" + svc.title + "</h3><p>" + c.note + "</p>"
        + '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px">'
        + '<button type="button" class="btn btn--primary" data-book data-source="concern-finder" data-reason="' + reason + '" data-notes="Concern: ' + c.label + '">Book about this</button>'
        + '<a class="btn btn--outline" href="/services.html#' + c.service + '">Service details</a></div>';
      out.classList.remove("finder__swap"); void out.offsetWidth; out.classList.add("finder__swap");
    }
    chips.addEventListener("click", function (e) {
      var b = e.target.closest("[data-concern]");
      if (b) show(b.getAttribute("data-concern"));
    });
  });

  /* ---------------------------------------------------------------------
     Reviews slider
     --------------------------------------------------------------------- */
  $$("[data-revs]").forEach(function (root) {
    var track = $(".revs__track", root);
    var dots = $(".revs__dots", root);
    if (!track || !dots) return;
    var cards = $$(".rev", track);
    function perView() { return Math.max(1, Math.round(track.clientWidth / cards[0].getBoundingClientRect().width)); }
    function pages() { return Math.max(1, Math.ceil(cards.length / perView())); }
    function step() { return cards[0].getBoundingClientRect().width + 18; }
    var page = 0;
    function buildDots() {
      dots.innerHTML = "";
      for (var i = 0; i < pages(); i++) {
        var b = doc.createElement("button");
        b.type = "button"; b.setAttribute("aria-label", "Reviews page " + (i + 1));
        b.addEventListener("click", (function (idx) { return function () { go(idx); }; })(i));
        dots.appendChild(b);
      }
      mark();
    }
    function mark() {
      var idx = Math.round(track.scrollLeft / (step() * perView()));
      page = Math.min(pages() - 1, Math.max(0, idx));
      $$("button", dots).forEach(function (b, i) { b.classList.toggle("is-on", i === page); });
    }
    function go(i) {
      page = (i + pages()) % pages();
      track.scrollTo({ left: page * perView() * step(), behavior: "smooth" });
    }
    $$(".revs__arrows button", root).forEach(function (b) {
      b.addEventListener("click", function () { go(page + (b.getAttribute("data-dir") === "next" ? 1 : -1)); });
    });
    track.addEventListener("scroll", function () { clearTimeout(track._t); track._t = setTimeout(mark, 90); });
    window.addEventListener("resize", function () { buildDots(); });
    buildDots();
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      var timer = setInterval(function () { if (!doc.hidden && !root.matches(":hover")) go(page + 1); }, 6500);
      root.addEventListener("mouseenter", function () { clearInterval(timer); });
    }
  });

  /* ---------------------------------------------------------------------
     Due-date calculator
     --------------------------------------------------------------------- */
  var fmtLong = function (d) {
    var wd = d.toLocaleDateString("en-IN", { weekday: "short" });
    var rest = d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
    return wd + ", " + rest;
  };
  var addDays = function (d, n) { var x = new Date(d.getTime()); x.setDate(x.getDate() + n); return x; };
  function parseDate(iso) { var p = iso.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }

  $$("[data-calc='due']").forEach(function (root) {
    var form = $("form", root);
    var out = $("[data-out]", root);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var lmpIso = form.elements.lmp.value;
      var cycle = Math.min(45, Math.max(21, parseInt(form.elements.cycle.value, 10) || 28));
      if (!lmpIso) { out.innerHTML = '<p class="calc__placeholder"><b>Pick a date first</b>The first day of your last period is all we need to estimate your due date.</p>'; form.elements.lmp.focus(); return; }
      var lmp = parseDate(lmpIso);
      var now = new Date(); now.setHours(0, 0, 0, 0);
      var days = Math.floor((now - lmp) / 86400000);
      if (days < 0) { out.innerHTML = '<p class="calc__placeholder"><b>That date is in the future</b>Please choose the first day of your last period.</p>'; return; }
      if (days > 315) { out.innerHTML = '<p class="calc__placeholder"><b>That date is too far back</b>Please check the date — it should be within the last 10 months.</p>'; return; }
      var edd = addDays(lmp, 280 + (cycle - 28));
      var weeks = Math.floor(days / 7), dleft = days % 7;
      var tri = weeks < 14 ? "First trimester" : (weeks < 28 ? "Second trimester" : "Third trimester");
      var toGo = Math.max(0, Math.floor((edd - now) / 86400000));
      var milestones = [
        ["First antenatal visit", 8],
        ["NT scan window opens", 84],
        ["Anomaly scan window", 126],
        ["Third trimester begins", 196],
        ["Weekly visits begin", 252],
        ["Estimated due date", 280 + (cycle - 28)]
      ];
      var list = milestones.map(function (m) {
        var dt = addDays(lmp, m[1]);
        var done = dt < now;
        return '<li' + (m[1] > 300 ? ' class="is-due"' : "") + "><span>" + m[0] + '</span><b>' + fmtLong(dt) + (done ? " · passed" : "") + "</b></li>";
      }).join("");
      out.innerHTML = '<span class="calc__label">Estimated due date</span><div class="calc__big">' + fmtLong(edd) + "</div>"
        + '<p class="calc__sub">Based on a ' + cycle + "-day cycle. Your dating scan may adjust this date.</p>"
        + '<div class="calc__row"><div class="calc__stat"><b>' + weeks + "w " + dleft + 'd</b><span>Today</span></div>'
        + '<div class="calc__stat"><b>' + toGo + '</b><span>Days to go</span></div>'
        + '<div class="calc__stat"><b>' + (weeks < 14 ? "1st" : weeks < 28 ? "2nd" : "3rd") + '</b><span>' + tri + "</span></div></div>"
        + '<ul class="calc__list">' + list + "</ul>";
      track("due_date_calculated", {});
    });
  });

  /* ---------------------------------------------------------------------
     Ovulation calculator
     --------------------------------------------------------------------- */
  $$("[data-calc='ovulation']").forEach(function (root) {
    var form = $("form", root);
    var out = $("[data-out]", root);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var lmpIso = form.elements.lmp.value;
      var cycle = Math.min(45, Math.max(21, parseInt(form.elements.cycle.value, 10) || 28));
      if (!lmpIso) { out.innerHTML = '<p class="calc__placeholder"><b>Pick a date first</b>Enter the first day of your last period to see your fertile window.</p>'; form.elements.lmp.focus(); return; }
      var lmp = parseDate(lmpIso);
      var now = new Date(); now.setHours(0, 0, 0, 0);
      if (lmp > now) { out.innerHTML = '<p class="calc__placeholder"><b>That date is in the future</b>Please choose the first day of your last period.</p>'; return; }
      // advance to the next cycle that starts after today
      var start = new Date(lmp.getTime());
      var guard = 0;
      while (addDays(start, cycle) <= now && guard++ < 36) start = addDays(start, cycle);
      var rows = "";
      for (var i = 0; i < 3; i++) {
        var s = addDays(start, i * cycle);
        var ov = addDays(s, cycle - 14);
        var fwStart = addDays(ov, -5), fwEnd = addDays(ov, 1);
        rows += '<div class="calc__cycle"><span>Cycle ' + (i + 1) + ' · period from <b>' + fmtLong(s) + "</b></span><span>Fertile: <b>" + fwStart.toLocaleDateString("en-IN", { day: "numeric", month: "short" }) + " – " + fwEnd.toLocaleDateString("en-IN", { day: "numeric", month: "short" }) + "</b></span></div>";
      }
      var s0 = addDays(start, 0), ov0 = addDays(s0, cycle - 14);
      out.innerHTML = '<span class="calc__label">Most fertile days (next cycle)</span><div class="calc__big">' + addDays(ov0, -5).toLocaleDateString("en-IN", { day: "numeric", month: "short" }) + " – " + addDays(ov0, 1).toLocaleDateString("en-IN", { day: "numeric", month: "short" }) + "</div>"
        + '<p class="calc__sub">Estimated ovulation: <strong>' + fmtLong(ov0) + "</strong> · next period expected " + fmtLong(addDays(s0, cycle)) + ".</p>"
        + '<div class="calc__cycles">' + rows + "</div>"
        + '<p class="calc__sub" style="margin:14px 0 0;font-size:.78rem">Estimates assume a regular cycle. Irregular cycles need a proper evaluation — book a consultation.</p>';
      track("ovulation_calculated", {});
    });
  });

  /* ---------------------------------------------------------------------
     PCOS self-check
     --------------------------------------------------------------------- */
  $$("[data-quiz]").forEach(function (root) {
    var form = $("form", root);
    var out = $("[data-out]", root);
    var qs = $$("[data-q]", form);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var unanswered = 0, yes = 0;
      qs.forEach(function (q) {
        var picked = q.querySelector("input:checked");
        if (!picked) unanswered++; else if (picked.value === "yes") yes++;
        q.classList.toggle("is-missing", !picked);
      });
      if (unanswered) { out.innerHTML = '<div class="quiz__res"><h3>Almost there</h3><p>' + unanswered + " question" + (unanswered > 1 ? "s" : "") + " still needs an answer. Please choose Yes or No for each.</p></div>"; out.scrollIntoView({ behavior: "smooth", block: "nearest" }); return; }
      var band, title, advice;
      if (yes <= 1) { band = "low"; title = "Few PCOS features"; advice = "Your answers suggest a low likelihood of PCOS. If your periods are still irregular, heavy or painful, that alone is worth a check — bring your cycle dates to a consultation."; }
      else if (yes <= 3) { band = "mid"; title = "Some features worth checking"; advice = "You have a few features that can be seen in PCOS. The right next step is a simple assessment — history, an ultrasound and a few hormone blood tests — rather than guessing or self-treating."; }
      else { band = "high"; title = "Several features — get assessed"; advice = "Your answers include several features commonly associated with PCOS. This does not confirm the diagnosis, but a proper evaluation is recommended. PCOS is very manageable once assessed — for cycles, skin, weight and fertility."; }
      out.innerHTML = '<div class="quiz__res quiz__res--' + band + '"><span class="calc__label">Your result</span><h3>' + title + '</h3><p class="quiz__score">' + yes + " of " + qs.length + " answers were “Yes”.</p><p>" + advice + "</p>"
        + '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px"><button type="button" class="btn btn--light" data-book data-source="pcos-quiz" data-reason="PCOS / menstrual concern" data-notes="PCOS self-check: ' + yes + ' of ' + qs.length + ' answers yes">Book a PCOS consultation</button></div>'
        + '<p class="quiz__disc">This is an awareness tool, not a diagnosis. Only a qualified doctor can diagnose PCOS after examination and tests.</p></div>';
      out.scrollIntoView({ behavior: "smooth", block: "nearest" });
      track("pcos_quiz_completed", { score: yes });
    });
  });

  /* ---------------------------------------------------------------------
     Contact page form
     --------------------------------------------------------------------- */
  $$("[data-contact-form]").forEach(function (form) {
    var wrap = form.closest("[data-contact-wrap]") || form.parentNode;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = form.elements;
      var msg = $("[data-cform-msg]", wrap);
      var name = (f.name.value || "").trim();
      var phoneRaw = (f.phone.value || "").replace(/[^\d]/g, "");
      if (phoneRaw.length === 12 && phoneRaw.indexOf("91") === 0) phoneRaw = phoneRaw.slice(2);
      function fail(text, field) { if (msg) { msg.textContent = text; msg.className = "formmsg is-err"; } if (field) field.focus(); }
      if (name.length < 2) return fail("Please enter your full name.", f.name);
      if (!/^[6-9]\d{9}$/.test(phoneRaw)) return fail("Please enter a valid 10-digit mobile number.", f.phone);
      if (!form.elements.date.value) return fail("Please choose a preferred date.", f.date);
      if (msg) { msg.className = "formmsg"; msg.textContent = ""; }
      var payload = {
        name: name, phone: phoneRaw, reason: f.reason.value || "New consultation",
        date: f.date.value, time: f.time.value || "Any time", clinic: f.clinic ? f.clinic.value : "Chandrapur",
        notes: (f.notes.value || "").trim(), source: "contact-page", page: "contact"
      };
      var ref = "MWC-" + Date.now().toString(36).toUpperCase().slice(-5);
      var waText = "Hello Maya Women's Clinic, I would like to book an appointment with Dr. Amit Gurnule.\n"
        + "Name: " + payload.name + "\nReason: " + payload.reason + "\nPreferred: " + prettyDate(payload.date) + ", " + payload.time + " (" + payload.clinic + ")\nMobile: " + payload.phone
        + (payload.notes ? "\nNote: " + payload.notes : "") + "\nRef: " + ref;
      var btn = form.querySelector("[type=submit]");
      if (btn) { btn.disabled = true; btn.style.opacity = ".7"; }
      function done() {
        var ok = doc.createElement("div");
        ok.className = "formdone";
        ok.innerHTML = '<span class="book__tick"><svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12.5l5 5 10-11"/></svg></span>'
          + "<h3>One last step</h3><p>Your request is ready. Send it to the clinic on WhatsApp for the fastest confirmation, or call us directly during clinic hours.</p>"
          + '<div class="formdone__btns"><a class="btn btn--wa" href="' + waLink(waText) + '" target="_blank" rel="noopener">Send on WhatsApp</a>'
          + '<a class="btn btn--outline" href="tel:' + PHONE_TEL + '">Call the clinic</a></div>'
          + '<p style="margin-top:14px;font-size:.8rem">Reference: <strong>' + ref + "</strong></p>";
        // Hide the form card's heading/copy too, so the confirmation reads as its own panel
        Array.prototype.slice.call(wrap.children).forEach(function (c) { c.hidden = true; });
        wrap.appendChild(ok);
        ok.hidden = false;
        track("contact_form_submit", { reason: payload.reason });
        track("consultation_booked", { source: "contact-page", reason: payload.reason });
      }
      if (window.fetch) {
        fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) })
          .then(done).catch(done);
      } else { done(); }
    });
  });

  /* ---------------------------------------------------------------------
     Article: reading progress + TOC highlight
     --------------------------------------------------------------------- */
  var readbar = $(".readbar");
  if (readbar) {
    var prose = $(".prose");
    var onRead = function () {
      if (!prose) return;
      var rect = prose.getBoundingClientRect();
      var total = rect.height - window.innerHeight + 200;
      var done = Math.min(1, Math.max(0, (-rect.top + 120) / Math.max(1, total)));
      readbar.style.width = (done * 100) + "%";
    };
    window.addEventListener("scroll", onRead, { passive: true });
    onRead();
  }
  var toc = $(".toc");
  if (toc) {
    var links = $$("a", toc);
    var targets = links.map(function (a) { return doc.getElementById(a.getAttribute("href").slice(1)); }).filter(Boolean);
    if ("IntersectionObserver" in window && targets.length) {
      var tio = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          links.forEach(function (a) { a.classList.toggle("is-on", a.getAttribute("href") === "#" + en.target.id); });
        });
      }, { rootMargin: "-90px 0px -65% 0px" });
      targets.forEach(function (t) { tio.observe(t); });
    }
  }

  /* ---------------------------------------------------------------------
     Misc
     --------------------------------------------------------------------- */
  var toTop = $("#toTop");
  if (toTop) toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  // Deep links like /services.html#pcos-hormonal scroll & flash the card
  if (location.hash && location.pathname.indexOf("services") !== -1) {
    var card = doc.querySelector('.svc[data-id="' + location.hash.slice(1) + '"]');
    if (card) {
      card.classList.add("is-in");
      setTimeout(function () { card.scrollIntoView({ behavior: "smooth", block: "center" }); }, 250);
    }
  }

  // Highlight today's row in the contact hours table (IST)
  $$(".hours-list li[data-day]").forEach(function (li) {
    if (+li.getAttribute("data-day") === istNow().day) li.classList.add("today");
  });

  // Phone inputs: keep digits and an optional leading +
  $$("input[type=tel]").forEach(function (inp) {
    inp.addEventListener("input", function () {
      var v = inp.value.replace(/[^\d+ ]/g, "").slice(0, 14);
      if (v !== inp.value) inp.value = v;
    });
  });
})();

(function () {
  "use strict";

  var config = window.RADCUBE_CONFIG || {};
  var images = config.images || {};
  var social = config.social || {};
  var root = document.documentElement;
  var STORAGE_KEY = "radcube-age-verified";
  var DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  /* ---------- helpers ---------- */
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function store(value) {
    try {
      if (value === null) window.localStorage.removeItem(STORAGE_KEY);
      else window.localStorage.setItem(STORAGE_KEY, value);
    } catch (e) { /* private mode or storage disabled: the gate just asks again next visit */ }
  }

  function parseDate(str) {
    var p = String(str).split("-").map(Number);
    return new Date(p[0], p[1] - 1, p[2]);
  }

  /* ---------- images from config (with optional fallback, e.g. heroFallback) ---------- */
  document.querySelectorAll("[data-img]").forEach(function (img) {
    var key = img.getAttribute("data-img");
    var fallback = images[key + "Fallback"];
    if (fallback) {
      img.addEventListener("error", function onErr() {
        img.removeEventListener("error", onErr);
        img.src = fallback;
      });
    }
    if (images[key]) img.src = images[key];
    else if (fallback) img.src = fallback;
  });

  /* ---------- social links from config ---------- */
  document.querySelectorAll("[data-social]").forEach(function (node) {
    var key = node.getAttribute("data-social");
    if (!social[key]) return;
    if (key === "handle") node.textContent = social.handle;
    else node.href = social[key];
  });

  /* ---------- 1. age gate ---------- */
  var gate = document.getElementById("age-gate");
  var page = document.getElementById("page");

  function setInert(on) {
    if (on) { page.setAttribute("inert", ""); page.setAttribute("aria-hidden", "true"); }
    else { page.removeAttribute("inert"); page.removeAttribute("aria-hidden"); }
  }

  function focusGate() {
    var target = root.classList.contains("gate-denied")
      ? gate.querySelector('[data-gate="reset"]')
      : gate.querySelector('[data-gate="yes"]');
    if (target) target.focus();
  }

  if (root.classList.contains("gate-open")) {
    setInert(true);
    focusGate();
  }

  gate.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-gate]");
    if (!btn) return;
    var choice = btn.getAttribute("data-gate");

    if (choice === "yes") {
      store("yes");
      root.classList.add("gate-closing");
      setInert(false);
      setTimeout(function () {
        root.classList.remove("gate-open", "gate-denied", "gate-closing");
      }, 350);
    } else if (choice === "no") {
      store("no");
      root.classList.add("gate-denied");
      focusGate();
    } else if (choice === "reset") {
      store(null);
      root.classList.remove("gate-denied");
      focusGate();
    }
  });

  // keep keyboard focus inside the gate while it is open
  gate.addEventListener("keydown", function (e) {
    if (e.key !== "Tab") return;
    var focusable = Array.prototype.filter.call(
      gate.querySelectorAll("button"),
      function (b) { return b.offsetParent !== null; }
    );
    if (!focusable.length) return;
    var first = focusable[0], last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* ---------- mobile menu ---------- */
  var toggle = document.getElementById("menu-toggle");
  var menu = document.getElementById("menu");

  function setMenu(open) {
    root.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.querySelector(".menu-toggle__label").textContent = open ? "Close" : "Menu";
  }

  toggle.addEventListener("click", function () {
    setMenu(!root.classList.contains("menu-open"));
  });
  menu.addEventListener("click", function (e) {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && root.classList.contains("menu-open")) {
      setMenu(false);
      toggle.focus();
    }
  });
  window.matchMedia("(min-width: 1024px)").addEventListener("change", function (mq) {
    if (mq.matches) setMenu(false);
  });

  /* ---------- 4. accounts ---------- */
  var accountsList = document.getElementById("accounts-list");
  (config.accounts || []).forEach(function (a) {
    var li = el("li", "account");
    li.appendChild(el("h3", "account__name", a.name));
    li.appendChild(el("p", "account__meta", [a.type, a.area].filter(Boolean).join(" · ")));
    accountsList.appendChild(li);
  });

  /* ---------- 5. events ---------- */
  var eventsList = document.getElementById("events-list");
  var events = (config.events || []).slice().sort(function (a, b) {
    return String(a.date).localeCompare(String(b.date));
  });

  events.forEach(function (ev) {
    var d = parseDate(ev.date);
    var li = el("li", "event");

    var date = el("time", "event__date");
    date.setAttribute("datetime", ev.date);
    date.appendChild(el("span", "event__mon", MONTHS[d.getMonth()] + " " + d.getFullYear()));
    date.appendChild(el("span", "event__day", String(d.getDate())));
    date.appendChild(el("span", "event__dow", DAYS[d.getDay()]));
    li.appendChild(date);

    var body = el("div", "event__body");
    body.appendChild(el("h3", "event__title", ev.title));
    body.appendChild(el("p", "event__venue", ev.venue + ", " + ev.area));
    body.appendChild(el("p", "event__time", ev.time));
    li.appendChild(body);

    var cta = el("a", "btn btn--line btn--sm event__cta", "Remind me");
    cta.href = "#newsletter";
    cta.setAttribute("aria-label", "Get a reminder for " + ev.title + " at " + ev.venue);
    li.appendChild(cta);

    eventsList.appendChild(li);
  });

  /* ---------- announcement bar: next upcoming event ---------- */
  var today = new Date();
  today.setHours(0, 0, 0, 0);
  var next = events.filter(function (ev) { return parseDate(ev.date) >= today; })[0];
  if (next) {
    var nd = parseDate(next.date);
    document.getElementById("notice-text").textContent =
      "Next tasting: " + DAYS[nd.getDay()] + ", " + MONTHS[nd.getMonth()] + " " +
      nd.getDate() + " at " + next.venue.replace(/\s*\(.*\)$/, "");
  }

  /* ---------- 6. social posts ---------- */
  var posts = document.getElementById("posts-grid");
  (images.social || []).forEach(function (src, i) {
    var li = el("li", "post");
    var a = el("a");
    a.href = social.instagram || "#";
    a.target = "_blank";
    a.rel = "noopener";
    a.setAttribute("aria-label", "Radcube on Instagram, post " + (i + 1));
    var img = el("img");
    img.src = src;
    img.alt = "";
    img.loading = "lazy";
    img.width = 600;
    img.height = 600;
    a.appendChild(img);
    li.appendChild(a);
    posts.appendChild(li);
  });

  /* ---------- 7. newsletter (front end only) ---------- */
  var form = document.getElementById("signup");
  var input = document.getElementById("signup-email");
  var error = document.getElementById("signup-error");
  var thanks = document.getElementById("signup-thanks");
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!EMAIL_RE.test(input.value.trim())) {
      error.textContent = "Enter a valid email address.";
      input.setAttribute("aria-invalid", "true");
      input.focus();
      return;
    }
    error.textContent = "";
    input.removeAttribute("aria-invalid");
    form.classList.add("is-done");
    thanks.focus();
  });

  input.addEventListener("input", function () {
    if (error.textContent) { error.textContent = ""; input.removeAttribute("aria-invalid"); }
  });

  /* ---------- header rule once the page scrolls ---------- */
  var header = document.getElementById("masthead");
  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 40); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();

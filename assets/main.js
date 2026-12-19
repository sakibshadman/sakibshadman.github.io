(function () {
  var root = document.documentElement;

  // ---- dark mode ----
  var saved;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  if (saved) root.setAttribute("data-theme", saved);
  var themeBtn = document.getElementById("theme");
  if (themeBtn) themeBtn.addEventListener("click", function () {
    var dark = root.getAttribute("data-theme") === "dark";
    if (dark) root.removeAttribute("data-theme"); else root.setAttribute("data-theme", "dark");
    try { localStorage.setItem("theme", dark ? "light" : "dark"); } catch (e) {}
  });

  // ---- mobile menu ----
  var nav = document.getElementById("navlinks");
  var menu = document.getElementById("menu");
  if (menu) menu.addEventListener("click", function () { nav.classList.toggle("open"); });
  nav.addEventListener("click", function (e) { if (e.target.tagName === "A") nav.classList.remove("open"); });

  // ---- active nav link on scroll ----
  var links = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]'));
  var secs = links.map(function (a) { return document.querySelector(a.getAttribute("href")); });
  function onScroll() {
    var y = window.scrollY + 130, cur = 0;
    secs.forEach(function (s, i) { if (s && s.offsetTop <= y) cur = i; });
    links.forEach(function (a, i) { a.classList.toggle("active", i === cur); });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---- news show more ----
  var newsBtn = document.getElementById("news-more");
  if (newsBtn) newsBtn.addEventListener("click", function () {
    var card = newsBtn.closest(".news");
    var open = card.classList.toggle("open");
    newsBtn.textContent = open ? "Show less ↑" : "Show all news ↓";
    newsBtn.setAttribute("aria-expanded", open);
  });

  // ---- publication filters ----
  var pubs = Array.prototype.slice.call(document.querySelectorAll(".pub"));
  document.querySelectorAll(".filter").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".filter").forEach(function (b) { b.classList.remove("on"); });
      btn.classList.add("on");
      var f = btn.getAttribute("data-f");
      pubs.forEach(function (p) {
        var show = f === "all" || (" " + p.getAttribute("data-cats") + " ").indexOf(" " + f + " ") > -1;
        p.classList.toggle("hide", !show);
      });
    });
  });

  // ---- lightbox ----
  var lb = document.getElementById("lightbox");
  var lbImg = lb.querySelector("img"), lbCap = lb.querySelector("figcaption");
  function closeLb() { lb.setAttribute("hidden", ""); lbImg.removeAttribute("src"); document.body.style.overflow = ""; }
  document.querySelectorAll(".thumb[data-full]").forEach(function (t) {
    t.addEventListener("click", function () {
      lbImg.src = t.getAttribute("data-full");
      lbImg.alt = t.getAttribute("data-caption");
      lbCap.textContent = t.getAttribute("data-caption");
      lb.removeAttribute("hidden");
      document.body.style.overflow = "hidden";
    });
  });
  lb.addEventListener("click", closeLb);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !lb.hasAttribute("hidden")) closeLb(); });
})();

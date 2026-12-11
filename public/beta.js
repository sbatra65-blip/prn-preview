/* LabelDesk is in beta: a small "Beta" tag after the LabelDesk name on every page (website, web app, Windows and phone
   apps). Hover, focus or tap shows what beta means. Styles: .ld-beta and .ld-betapop in /theme.css. */
(function () {
  var SEL = ".brand,.rbrand,.dz-brand,.ld-brand,header>a[href='/']", pop = null, owner = null, y0 = 0;
  var TEXT = "<b>LabelDesk is in beta</b>This is not the final version. Features may change, and some printers are still being tested. Print one test label before a large run.";
  function hide() { if (pop) { pop.remove(); pop = null; } if (owner) owner.setAttribute("aria-expanded", "false"); owner = null; }
  function show(t) {
    if (owner === t) return; hide(); owner = t; y0 = scrollY; t.setAttribute("aria-expanded", "true");
    pop = document.createElement("div"); pop.className = "ld-betapop"; pop.id = "ldBetaPop"; pop.setAttribute("role", "tooltip"); pop.innerHTML = TEXT;
    document.body.appendChild(pop);
    var r = t.getBoundingClientRect(), w = pop.offsetWidth;
    pop.style.left = Math.max(8, Math.min(r.left, innerWidth - w - 8)) + "px"; pop.style.top = (r.bottom + 8) + "px";
  }
  function tag(brand) {
    if (brand.querySelector(".ld-beta") || !/LabelDesk/.test(brand.textContent.replace(/\s/g, ""))) return;
    var t = document.createElement("span"); t.className = "ld-beta"; t.textContent = "Beta"; t.tabIndex = 0;
    t.setAttribute("role", "button"); t.setAttribute("aria-label", "Beta: about this version"); t.setAttribute("aria-describedby", "ldBetaPop"); t.setAttribute("aria-expanded", "false");
    // inside the name's link: a tap on the tag shows the note instead of following the link
    t.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); owner === t ? hide() : show(t); });
    t.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); owner === t ? hide() : show(t); } if (e.key === "Escape") hide(); });
    t.addEventListener("mouseenter", function (e) { if (matchMedia("(hover: hover)").matches) show(t); });
    t.addEventListener("mouseleave", function () { if (matchMedia("(hover: hover)").matches) hide(); });
    t.addEventListener("focus", function () { show(t); }); t.addEventListener("blur", hide);
    brand.appendChild(t);
  }
  function scan() { var b = document.querySelectorAll(SEL); for (var i = 0; i < b.length; i++) tag(b[i]); }
  function boot() {
    scan(); var q = 0; // names added later (the app's menu bar, dialogs) get the tag too
    new MutationObserver(function () { if (!q) q = setTimeout(function () { q = 0; scan(); }, 120); }).observe(document.body, { childList: true, subtree: true });
    document.addEventListener("click", function (e) { if (pop && !e.target.closest(".ld-beta")) hide(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") hide(); });
    addEventListener("scroll", function () { if (pop && Math.abs(scrollY - y0) > 4) hide(); }, { passive: true }); addEventListener("resize", hide); // page scrolls only: moving parts inside the page scroll too
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();

/* hero-001 */
(function () {
  try {
/* IX2 port (was Webflow legacy interactions) */
(function () {
  if (!window.gsap) return;
  var q = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var byId = function (id) { return document.querySelector('[data-w-id="' + id + '"]'); };
  // Scroll-into-view reveals: blur + rise ("view 0.2" and "view 0.1 3")
  var reveal = function (ids, y0, y1, delay) {
    ids.forEach(function (id) {
      var el = byId(id); if (!el) return;
      gsap.fromTo(el, { yPercent: y0, y: 0, opacity: 0, filter: "blur(10px)" },
        { yPercent: y1, opacity: 1, filter: "blur(0px)", duration: 0.8, delay: delay, ease: "power1.inOut",
          scrollTrigger: { trigger: el, start: "top bottom", once: true } });
    });
  };
  reveal(["0cb262e8-692e-f179-9f93-314d1ea0f960", "0cb262e8-692e-f179-9f93-314d1ea0f963", "0cb262e8-692e-f179-9f93-314d1ea0f966", "0cb262e8-692e-f179-9f93-314d1ea0f969"], 15, 0, 0.2);
  reveal(["0cb262e8-692e-f179-9f93-314d1ea0f955", "e5eb4bc4-f83d-d07f-17fe-edce721d6ba6"], 10, 10, 0.1);
  // Banner close
  q(".banner_close-button").forEach(function (b) {
    b.addEventListener("click", function (e) { e.preventDefault(); var c = b.closest(".banner_component"); if (c) c.style.display = "none"; });
  });
  // Logo marquee loop
  q(".logos").forEach(function (l) { gsap.fromTo(l, { x: 0 }, { x: "-47rem", duration: 10, ease: "none", repeat: -1 }); });
  // Header scroll: hero content fades / scales as you scroll past
  var trig = document.querySelector(".hero-001__header-ix-trigger");
  if (trig && window.ScrollTrigger) {
    var sib = function (s) { return q(s, trig.parentElement).filter(function (e) { return e !== trig; }); };
    gsap.matchMedia().add("(min-width: 992px)", function () {
      var tl = gsap.timeline({ scrollTrigger: { trigger: trig, start: "top bottom", end: "bottom top", scrub: 0.5 } });
      tl.fromTo(sib(".hero-001__header-content-bottom"), { scale: 1 }, { scale: 1.2, ease: "power1.inOut", duration: 0.16 }, 0)
        .fromTo(sib(".hero-001__header-content"), { opacity: 1 }, { opacity: 0, ease: "none", duration: 0.16 }, 0)
        .to({}, { duration: 0.84 });
    }).add("(max-width: 991px)", function () {
      var tl = gsap.timeline({ scrollTrigger: { trigger: trig, start: "top bottom", end: "bottom top", scrub: 0.5 } });
      tl.fromTo(sib(".hero-001__header-content"), { scale: 1, opacity: 1 }, { scale: 0.95, opacity: 0, ease: "none", duration: 0.25 }, 0)
        .to({}, { duration: 0.75 });
    });
  }
  // Tabs: paragraph under the active tab link expands
  q(".layouts_tab-link").forEach(function (l) {
    var p = q(".layout_paragraph", l);
    gsap.set(p, { height: l.classList.contains("w--current") ? "auto" : 0, overflow: "hidden" });
    l.addEventListener("wf:tab", function (e) {
      if (e.target !== l) return;
      gsap.to(p, { height: e.detail.active ? "auto" : 0, duration: 0.4, ease: "power1.inOut" });
    });
  });
})();
  } catch (e) { console.warn('[hero-001]', e); }
})();

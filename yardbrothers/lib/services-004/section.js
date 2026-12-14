/* services-004 */
(function () {
  try {
/* ---- block 1 ---- */
document.addEventListener("DOMContentLoaded", () => {
  if (!window.gsap) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (matchMedia("(pointer: coarse)").matches) return; // mobile e native scroll

  const html = document.documentElement;
  html.style.scrollBehavior = "auto";

  const SPEED = 1;       // wheel e koto dur jabe
  const DURATION = 1.1;  // beshi = aro smooth
  const pos = { y: window.scrollY };
  let target = window.scrollY;
  let animating = false;

  const maxScroll = () => html.scrollHeight - window.innerHeight;
  const stop = () => { gsap.killTweensOf(pos); animating = false; };

  window.addEventListener("wheel", (e) => {
    if (e.ctrlKey || e.defaultPrevented) return;
    if (e.target.closest && e.target.closest("[data-native-scroll]")) return;
    e.preventDefault();

    let d = e.deltaY;
    if (e.deltaMode === 1) d *= 16;
    else if (e.deltaMode === 2) d *= window.innerHeight;

    if (!animating) pos.y = target = window.scrollY;
    target = gsap.utils.clamp(0, maxScroll(), target + d * SPEED);
    animating = true;

    gsap.to(pos, {
      y: target,
      duration: DURATION,
      ease: "power3.out",
      overwrite: true,
      onUpdate: () => window.scrollTo(0, pos.y),
      onComplete: () => { animating = false; }
    });
  }, { passive: false });

  window.addEventListener("mousedown", stop);
  window.addEventListener("keydown", stop);
  document.addEventListener("click", (e) => {
    if (e.target.closest && e.target.closest('a[href*="#"]')) stop();
  });
  window.addEventListener("scroll", () => {
    if (!animating) pos.y = target = window.scrollY;
  }, { passive: true });
});
  } catch (e) { console.warn('[services-004]', e); }
  try {
/* ---- block 2 ---- */
// Stats counter: add data-counter to any number text (optional: data-counter-start, data-counter-duration)
document.addEventListener("DOMContentLoaded", () => {
  const els = document.querySelectorAll("[data-counter]");
  if (!els.length || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  els.forEach((el) => {
    const raw = el.textContent.trim();
    const m = raw.match(/^([^\d]*)(\d[\d,]*(?:\.\d+)?)(.*)$/);
    if (!m) return;
    const [, prefix, numStr, suffix] = m;
    const end = parseFloat(numStr.replace(/,/g, ""));
    const decimals = (numStr.split(".")[1] || "").length;
    const useComma = numStr.includes(",");
    const intLen = numStr.split(".")[0].replace(/,/g, "").length;
    const pad = numStr[0] === "0" && intLen > 1 ? intLen : 0;
    const start = parseFloat(el.getAttribute("data-counter-start")) || 0;
    const duration = parseFloat(el.getAttribute("data-counter-duration")) || 2;

    const format = (v) => {
      let [i, d] = v.toFixed(decimals).split(".");
      if (pad) i = i.padStart(pad, "0");
      if (useComma) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      return prefix + i + (d ? "." + d : "") + suffix;
    };

    el.style.fontVariantNumeric = "tabular-nums";
    el.textContent = format(start);

    const run = () => {
      const obj = { v: start };
      const update = () => (el.textContent = format(obj.v));
      if (window.gsap) {
        gsap.to(obj, { v: end, duration, ease: "power2.out", onUpdate: update, onComplete: () => (el.textContent = raw) });
      } else {
        const t0 = performance.now();
        const step = (t) => {
          const k = Math.min((t - t0) / (duration * 1000), 1);
          obj.v = start + (end - start) * (1 - (1 - k) * (1 - k));
          update();
          k < 1 ? requestAnimationFrame(step) : (el.textContent = raw);
        };
        requestAnimationFrame(step);
      }
    };

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { run(); io.disconnect(); }
      });
    }, { threshold: 0.5 });
    io.observe(el);
  });
});
  } catch (e) { console.warn('[services-004]', e); }
})();

/*!
 * wf-lite.js: plain-JS replacement for webflow.js + jQuery.
 *  1. Components: nav, dropdown, slider, tabs, lightbox, forms, background video, anchor scroll
 *  2. IX3 player: plays Webflow "Interactions" data (window.__IX3) with GSAP + ScrollTrigger + SplitText
 * Needs: gsap, ScrollTrigger, SplitText loaded before this file (only for part 2).
 * Events it fires (for site code): "wf:nav" {open}, "wf:dropdown" {open}, "wf:tab" {link, pane, active}
 */
(function () {
  "use strict";
  var doc = document, root = doc.documentElement;
  root.classList.add("w-mod-js");
  if ("ontouchstart" in window) root.classList.add("w-mod-touch");

  var $$ = function (sel, ctx) { try { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); } catch (e) { return []; } };
  var emit = function (el, name, detail) { el.dispatchEvent(new CustomEvent(name, { bubbles: true, detail: detail })); };
  var BREAK = { medium: 991, small: 767, tiny: 479 };

  /* ---------------- NAV ---------------- */
  function initNav() {
    $$(".w-nav").forEach(function (nav) {
      var btn = nav.querySelector(".w-nav-button"), menu = nav.querySelector(".w-nav-menu");
      if (!btn || !menu) return;
      var collapse = nav.getAttribute("data-collapse") || "medium", open = false;
      var collapsed = function () { return collapse === "all" || (BREAK[collapse] && window.innerWidth <= BREAK[collapse]); };
      // Like webflow.js: while open on a collapsed layout the menu lives in .w-nav-overlay under the bar
      var overlay = nav.querySelector(":scope > .w-nav-overlay");
      if (!overlay) { overlay = doc.createElement("div"); overlay.className = "w-nav-overlay"; overlay.setAttribute("data-wf-ignore", ""); nav.appendChild(overlay); }
      var marker = doc.createComment("w-nav-menu"), dur = +(nav.getAttribute("data-duration") || 400);
      var ease = EASING[nav.getAttribute("data-easing") || "ease"] || "ease";
      var moveIn = function () {
        if (menu.parentNode === overlay) return;
        menu.parentNode.insertBefore(marker, menu); overlay.appendChild(menu);
      };
      var moveOut = function () { if (marker.parentNode) { marker.parentNode.insertBefore(menu, marker); marker.remove(); } };
      var set = function (v) {
        if (v === open) return;
        open = v;
        btn.classList.toggle("w--open", v);
        btn.setAttribute("aria-expanded", v ? "true" : "false");
        if (v) {
          if (collapsed()) moveIn();
          menu.setAttribute("data-nav-menu-open", "");
          overlay.style.display = menu.parentNode === overlay ? "block" : "";
          overlay.style.height = menu.parentNode === overlay ? menu.offsetHeight + "px" : "";
          if (menu.parentNode === overlay && dur) {
            menu.style.transition = "none"; menu.style.transform = "translateY(-" + menu.offsetHeight + "px)";
            requestAnimationFrame(function () { requestAnimationFrame(function () { menu.style.transition = "transform " + dur + "ms " + ease; menu.style.transform = "translateY(0)"; }); });
          }
        } else {
          var finish = function () { menu.removeAttribute("data-nav-menu-open"); menu.style.transition = menu.style.transform = ""; overlay.style.display = overlay.style.height = ""; moveOut(); };
          if (menu.parentNode === overlay && dur) {
            menu.style.transition = "transform " + dur + "ms " + ease; menu.style.transform = "translateY(-" + menu.offsetHeight + "px)";
            setTimeout(function () { if (!open) finish(); }, dur);
          } else finish();
        }
        $$(".w-dropdown", menu).forEach(function (d) { d.classList.toggle("w--nav-dropdown-open", v); });
        emit(nav, "wf:nav", { open: v });
      };
      btn.setAttribute("aria-expanded", "false");
      btn.addEventListener("click", function (e) { e.preventDefault(); set(!open); });
      btn.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); set(!open); } });
      $$("a", menu).forEach(function (a) {
        a.addEventListener("click", function () { if (!a.classList.contains("w-dropdown-toggle") && collapsed()) set(false); });
      });
      doc.addEventListener("click", function (e) { if (open && !nav.contains(e.target)) set(false); });
      doc.addEventListener("keydown", function (e) { if (open && e.key === "Escape") set(false); });
      window.addEventListener("resize", function () { if (open && !collapsed()) set(false); });
    });
  }

  /* ---------------- DROPDOWN ---------------- */
  function initDropdown() {
    $$(".w-dropdown").forEach(function (dd) {
      var toggle = dd.querySelector(".w-dropdown-toggle"), list = dd.querySelector(".w-dropdown-list");
      if (!toggle || !list) return;
      var hover = dd.getAttribute("data-hover") === "true", delay = +(dd.getAttribute("data-delay") || 0), t, open = false;
      var inNav = function () { return !!dd.closest("[data-nav-menu-open]"); };
      var set = function (v) {
        if (v === open) return;
        open = v;
        dd.classList.toggle("w--open", v); toggle.classList.toggle("w--open", v); list.classList.toggle("w--open", v);
        toggle.classList.toggle("w--nav-dropdown-toggle-open", v && inNav());
        list.classList.toggle("w--nav-dropdown-list-open", v && inNav());
        toggle.setAttribute("aria-expanded", v ? "true" : "false");
        emit(dd, "wf:dropdown", { open: v });
      };
      toggle.addEventListener("click", function (e) { e.preventDefault(); clearTimeout(t); set(!open); });
      if (hover) {
        dd.addEventListener("mouseenter", function () { if (inNav()) return; clearTimeout(t); set(true); });
        dd.addEventListener("mouseleave", function () { if (inNav()) return; clearTimeout(t); t = setTimeout(function () { set(false); }, delay); });
      }
      doc.addEventListener("click", function (e) { if (open && !dd.contains(e.target)) set(false); });
      doc.addEventListener("keydown", function (e) { if (open && e.key === "Escape") set(false); });
    });
  }

  /* ---------------- SLIDER ---------------- */
  var EASING = { ease: "ease", linear: "linear", "ease-in": "ease-in", "ease-out": "ease-out", "ease-in-out": "ease-in-out",
    easeInQuad: "cubic-bezier(.55,.085,.68,.53)", easeOutQuad: "cubic-bezier(.25,.46,.45,.94)", easeInOutQuad: "cubic-bezier(.455,.03,.515,.955)",
    easeInCubic: "cubic-bezier(.55,.055,.675,.19)", easeOutCubic: "cubic-bezier(.215,.61,.355,1)", easeInOutCubic: "cubic-bezier(.645,.045,.355,1)",
    easeInQuart: "cubic-bezier(.895,.03,.685,.22)", easeOutQuart: "cubic-bezier(.165,.84,.44,1)", easeInOutQuart: "cubic-bezier(.77,0,.175,1)",
    easeInQuint: "cubic-bezier(.755,.05,.855,.06)", easeOutQuint: "cubic-bezier(.23,1,.32,1)", easeInOutQuint: "cubic-bezier(.86,0,.07,1)",
    easeInExpo: "cubic-bezier(.95,.05,.795,.035)", easeOutExpo: "cubic-bezier(.19,1,.22,1)", easeInOutExpo: "cubic-bezier(1,0,0,1)",
    easeInCirc: "cubic-bezier(.6,.04,.98,.335)", easeOutCirc: "cubic-bezier(.075,.82,.165,1)", easeInOutCirc: "cubic-bezier(.785,.135,.15,.86)",
    easeInBack: "cubic-bezier(.6,-.28,.735,.045)", easeOutBack: "cubic-bezier(.175,.885,.32,1.275)", easeInOutBack: "cubic-bezier(.68,-.55,.265,1.55)" };

  function initSlider() {
    $$(".w-slider").forEach(function (sl) {
      var mask = sl.querySelector(".w-slider-mask");
      if (!mask) return;
      var slides = $$(":scope > .w-slide", mask);
      if (!slides.length) return;
      var A = function (n, d) { var v = sl.getAttribute("data-" + n); return v == null ? d : v; };
      var anim = A("animation", "slide"), dur = +A("duration", 500), infinite = A("infinite", "true") === "true";
      var autoplay = A("autoplay", "false") === "true", delay = +A("delay", 4000), limit = +A("autoplay-limit", 0);
      var hideArrows = A("hide-arrows", "false") === "true", noSwipe = A("disable-swipe", "false") === "true";
      var ease = EASING[A("easing", "ease")] || "ease";
      var left = sl.querySelector(".w-slider-arrow-left"), right = sl.querySelector(".w-slider-arrow-right"), nav = sl.querySelector(".w-slider-nav");
      var pages = [0], index = 0, timer = null, plays = 0, fade = anim === "fade" || anim === "cross";

      // keep each slide's own CSS transition (e.g. a hover width/scale effect); the slider only adds its transform/opacity
      slides.forEach(function (s) { var t = getComputedStyle(s).transition; s._ownT = /^all 0s ease 0s$|^none/.test(t) ? "" : t + ", "; });
      function tr(s, v) { return s._ownT ? s._ownT + v : v; }
      function measure() {
        slides.forEach(function (s) { s.style.transition = tr(s, "transform 0s, opacity 0s"); s.style.transform = ""; });
        var w = mask.clientWidth, start = slides[0].offsetLeft;
        pages = [0];
        if (!fade) {
          var pageStart = start;
          slides.forEach(function (s, i) {
            if (i && s.offsetLeft + s.offsetWidth - pageStart > w + 1) { pages.push(i); pageStart = s.offsetLeft; }
          });
        } else pages = slides.map(function (_, i) { return i; });
        if (index >= pages.length) index = pages.length - 1;
        buildDots(); go(index, true);
      }
      function buildDots() {
        if (!nav) return;
        nav.innerHTML = "";
        pages.forEach(function (_, i) {
          var d = doc.createElement("div");
          d.className = "w-slider-dot"; d.setAttribute("role", "button"); d.setAttribute("tabindex", "0");
          d.setAttribute("aria-label", "Show slide " + (i + 1) + " of " + pages.length);
          d.addEventListener("click", function () { go(i); restart(); });
          nav.appendChild(d);
        });
      }
      function go(i, instant) {
        var n = pages.length;
        if (infinite) i = (i % n + n) % n; else i = Math.max(0, Math.min(n - 1, i));
        index = i;
        var target = slides[pages[i]], x = -(target.offsetLeft - slides[0].offsetLeft);
        slides.forEach(function (s, k) {
          s.style.transition = tr(s, instant ? "transform 0s, opacity 0s" : (fade ? "opacity " + dur + "ms " + ease : "transform " + dur + "ms " + ease));
          if (fade) {
            s.style.transform = "translateX(" + -(s.offsetLeft - slides[0].offsetLeft) + "px)";
            s.style.opacity = k === pages[i] ? "1" : "0";
            s.style.visibility = "visible";
            s.style.zIndex = k === pages[i] ? "1" : "0";
          } else s.style.transform = "translateX(" + x + "px)";
          s.setAttribute("aria-hidden", (k >= pages[i] && (i === n - 1 || k < pages[i + 1])) ? "false" : "true");
        });
        if (nav) $$(".w-slider-dot", nav).forEach(function (d, k) { d.classList.toggle("w-active", k === i); });
        if (hideArrows && !infinite) {
          if (left) left.style.display = i === 0 ? "none" : "";
          if (right) right.style.display = i === n - 1 ? "none" : "";
        }
      }
      function next() { go(index + 1); }
      function prev() { go(index - 1); }
      function restart() {
        clearInterval(timer);
        if (!autoplay) return;
        timer = setInterval(function () {
          if (limit && ++plays > limit) return clearInterval(timer);
          if (!infinite && index === pages.length - 1) go(0); else next();
        }, delay + dur);
      }
      if (left) left.addEventListener("click", function () { prev(); restart(); });
      if (right) right.addEventListener("click", function () { next(); restart(); });
      if (!noSwipe) {
        var sx = null, sy = 0;
        mask.addEventListener("pointerdown", function (e) { sx = e.clientX; sy = e.clientY; });
        mask.addEventListener("pointerup", function (e) {
          if (sx == null) return;
          var dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { dx < 0 ? next() : prev(); restart(); }
        });
      }
      sl.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") { next(); restart(); } if (e.key === "ArrowLeft") { prev(); restart(); } });
      var rt; window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(measure, 150); });
      measure(); restart();
      window.addEventListener("load", measure);
    });
  }

  /* ---------------- TABS ---------------- */
  function initTabs() {
    $$(".w-tabs").forEach(function (tabs) {
      var links = $$(".w-tab-link", tabs), panes = $$(".w-tab-pane", tabs);
      var dIn = +(tabs.getAttribute("data-duration-in") || 300);
      links.forEach(function (link) {
        link.addEventListener("click", function (e) {
          e.preventDefault();
          if (link.classList.contains("w--current")) return;
          var name = link.getAttribute("data-w-tab");
          links.forEach(function (l) {
            var on = l === link;
            l.classList.toggle("w--current", on); l.setAttribute("aria-selected", on ? "true" : "false");
            emit(l, "wf:tab", { link: l, active: on });
          });
          panes.forEach(function (p) {
            var on = p.getAttribute("data-w-tab") === name;
            p.classList.toggle("w--tab-active", on);
            if (on && dIn) { p.style.opacity = "0"; p.style.transition = "opacity " + dIn + "ms ease"; requestAnimationFrame(function () { requestAnimationFrame(function () { p.style.opacity = "1"; }); }); }
          });
        });
      });
    });
  }

  /* ---------------- LIGHTBOX ---------------- */
  function initLightbox() {
    $$(".w-lightbox").forEach(function (a) {
      var json = a.querySelector("script.w-json"), data;
      try { data = JSON.parse(json ? json.textContent : "{}"); } catch (e) { data = {}; }
      var item = (data.items || [])[0];
      if (!item) return;
      a.addEventListener("click", function (e) {
        e.preventDefault();
        var ov = doc.createElement("div");
        ov.className = "wfl-lightbox";
        ov.innerHTML = '<div class="wfl-lightbox-inner"></div><button class="wfl-lightbox-close" aria-label="Close">&times;</button>';
        var inner = ov.firstChild;
        if (item.type === "video" && item.html) {
          inner.innerHTML = item.html.replace(/autoplay=0/, "autoplay=1");
          var f = inner.querySelector("iframe");
          if (f) { f.removeAttribute("width"); f.removeAttribute("height"); f.style.cssText = "width:100%;height:100%;border:0"; f.setAttribute("allow", "autoplay; fullscreen"); }
        } else {
          var img = doc.createElement("img"); img.src = item.url; img.alt = item.caption || ""; inner.appendChild(img);
        }
        var close = function () { ov.remove(); doc.removeEventListener("keydown", esc); };
        var esc = function (ev) { if (ev.key === "Escape") close(); };
        ov.addEventListener("click", function (ev) { if (ev.target === ov || ev.target.classList.contains("wfl-lightbox-close")) close(); });
        doc.addEventListener("keydown", esc);
        doc.body.appendChild(ov);
      });
    });
    if ($$(".w-lightbox").length && !doc.getElementById("wfl-lightbox-css")) {
      var st = doc.createElement("style"); st.id = "wfl-lightbox-css";
      st.textContent = ".wfl-lightbox{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;background:rgba(0,0,0,.9)}" +
        ".wfl-lightbox-inner{width:min(90vw,160vh);aspect-ratio:16/9}.wfl-lightbox-inner img{width:100%;height:100%;object-fit:contain}" +
        ".wfl-lightbox-close{position:absolute;top:16px;right:20px;font-size:40px;line-height:1;color:#fff;background:none;border:0;cursor:pointer}";
      doc.head.appendChild(st);
    }
  }

  /* ---------------- FORMS (demo: no backend) ---------------- */
  function initForms() {
    $$(".w-form form").forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var wrap = form.closest(".w-form"), done = wrap.querySelector(".w-form-done"), fail = wrap.querySelector(".w-form-fail");
        form.style.display = "none";
        if (fail) fail.style.display = "none";
        if (done) { done.style.display = "block"; done.setAttribute("tabindex", "-1"); done.focus && done.focus(); }
      });
    });
  }

  /* ---------------- BACKGROUND VIDEO + ANCHORS ---------------- */
  function initMisc() {
    $$(".w-background-video video").forEach(function (v) { v.muted = true; var p = v.play && v.play(); if (p && p.catch) p.catch(function () {}); });
    doc.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a || a.getAttribute("href").length < 2 || a.classList.contains("w-lightbox")) return;
      var t = doc.getElementById(decodeURIComponent(a.getAttribute("href").slice(1)));
      if (!t) return;
      e.preventDefault();
      if (window.lenis && window.lenis.scrollTo) window.lenis.scrollTo(t); else t.scrollIntoView({ behavior: "smooth" });
    });
  }

  /* ---------------- LOTTIE ---------------- */
  var lotties = new Map();
  function initLottie(controlled) {
    if (!window.lottie) return;
    $$('[data-animation-type="lottie"]').forEach(function (el) {
      if (lotties.has(el)) return;
      var A = function (n, d) { var v = el.getAttribute("data-" + n); return v == null ? d : v; };
      var src = A("src", ""), L = window.__LOTTIE || {}, data = L[src];
      if (!data) {                                   // sections live deeper than their page: match by file name
        var base = src.split("/").pop();
        for (var k in L) if (k.split("/").pop() === base) { data = L[k]; break; }
      }
      var anim = lottie.loadAnimation({
        container: el, renderer: A("renderer", "svg"), path: data ? undefined : src, animationData: data ? JSON.parse(JSON.stringify(data)) : undefined,
        loop: A("loop", "0") === "1", autoplay: A("autoplay", "0") === "1" && !controlled.has(el)
      });
      if (A("direction", "1") === "-1") anim.setDirection(-1);
      lotties.set(el, anim);
    });
  }

  /* ================= IX3 PLAYER ================= */
  var EASES = ["none", "power1.in", "power1.out", "power1.inOut", "power2.in", "power2.out", "power2.inOut", "power3.in", "power3.out", "power3.inOut",
    "power4.in", "power4.out", "power4.inOut", "back.in", "back.out", "back.inOut", "bounce.in", "bounce.out", "bounce.inOut", "circ.in", "circ.out",
    "circ.inOut", "elastic.in", "elastic.out", "elastic.inOut", "expo.in", "expo.out", "expo.inOut", "sine.in", "sine.out", "sine.inOut"];

  function sel(t) {
    var kind = t[0], v = t[1];
    if (kind === "wf:class") return v && v.length ? v.map(function (c) { return "." + c; }).join("") : null;
    if (kind === "wf:selector" || kind === "wf:attribute") return v || null;
    if (kind === "wf:inst") return "[data-wf-target*='" + JSON.stringify(v) + "']";
    if (kind === "wf:id") return "#" + v;
    if (kind === "wf:body") return "body";
    if (kind === "wf:any-element") return "*";
    return null;
  }
  function instKey(el) {
    try { var d = JSON.parse(el.getAttribute("data-wf-target") || "null"); return d && d[0] && d[0][1] ? JSON.stringify(d[0][1]) : null; } catch (e) { return null; }
  }
  function resolve(t, trig, componentScope) {
    var kind = t[0], o = t[2] || {};
    if (kind === "wf:trigger-only") return trig ? [trig] : [];
    var s = sel(t);
    if (!s) return [];
    var rel = o.relationship || "none", out;
    if (rel === "none" || !o.filterBy) out = $$(s);
    else {
      var refs;
      if (o.filterBy[0] === "wf:trigger-only") refs = trig ? [trig] : [];
      else {
        var fs = sel(o.filterBy);
        if (!fs) refs = [];
        else if (trig) { var r = trig.matches(fs) ? trig : trig.closest(fs); refs = r ? [r] : []; }
        else refs = $$(fs);
      }
      out = [];
      refs.forEach(function (r) {
        var p = r.parentElement;
        if (rel === "within") out = out.concat($$(s, r));
        else if (rel === "direct-child-of") out = out.concat(Array.prototype.filter.call(r.children, function (c) { return c.matches(s); }));
        else if (rel === "direct-parent-of") { if (p && p.matches(s)) out.push(p); }
        else if (rel === "contains") { var c = p && p.closest(s); if (c) out.push(c); }
        else if (rel === "next-sibling-of") { var n = r.nextElementSibling; if (n && n.matches(s)) out.push(n); }
        else if (rel === "prev-sibling-of") { var pv = r.previousElementSibling; if (pv && pv.matches(s)) out.push(pv); }
        else if (rel === "next-to") { if (p) out = out.concat(Array.prototype.filter.call(p.children, function (c) { return c !== r && c.matches(s); })); }
      });
    }
    if (componentScope && kind === "wf:inst" && trig) {
      var k = instKey(trig);
      if (k) out = out.filter(function (el) { return instKey(el) === k; });
    }
    if (o.firstMatchOnly) out = out.slice(0, 1);
    return out.filter(function (el, i, a) { return a.indexOf(el) === i; });
  }

  function conv(p, v) {
    if (v == null) return v;
    if (typeof v === "string" && v.indexOf("var(") === 0) {
      var name = v.slice(4, -1).split(",")[0].trim();
      return getComputedStyle(root).getPropertyValue(name).trim() || v;
    }
    if (p === "opacity" || p === "autoAlpha") {
      if (typeof v === "string" && /%$/.test(v)) return parseFloat(v) / 100;
      if (typeof v === "number" && v > 1) return v / 100;
    }
    if ((p === "scale" || p === "scaleX" || p === "scaleY") && typeof v === "string" && /%$/.test(v)) return parseFloat(v) / 100;
    if ((p === "xPercent" || p === "yPercent") && typeof v === "string") return parseFloat(v);
    return v;
  }

  var splitCache = new Map();
  function splitTargets(els, cfg) {
    if (!window.SplitText) return els;
    var type = cfg.type || "chars", out = [];
    els.forEach(function (el) {
      var key = type + "|" + (cfg.mask || "");
      var m = splitCache.get(el) || {};
      if (!m[key]) {
        var opts = { type: type === "chars" ? "words,chars" : type === "lines" ? "lines" : "words" };
        if (cfg.mask) opts.mask = cfg.mask;
        m[key] = new SplitText(el, opts); splitCache.set(el, m);
      }
      out = out.concat(m[key][type] || []);
    });
    return out;
  }

  function addAction(tl, a, trig, componentScope) {
    var els = [];
    (a.targets || []).forEach(function (t) { els = els.concat(resolve(t, trig, componentScope)); });
    if (!els.length) return;
    if (a.splitText) els = splitTargets(els, a.splitText);
    var tm = a.timing || {}, pos = tm.position != null ? tm.position : 0;
    var base = { duration: tm.duration != null ? tm.duration : 0.5 };
    if (tm.ease != null) base.ease = EASES[tm.ease] || "none";
    if (tm.stagger != null) base.stagger = tm.stagger;
    if (tm.repeat != null) base.repeat = tm.repeat;
    if (tm.yoyo != null) base.yoyo = tm.yoyo;
    var from = {}, to = {}, P = a.properties || {}, hasFrom = false, hasTo = false;
    ["wf:transform", "wf:style", "wf:variable", "wf:custom-property"].forEach(function (group) {
      var g = P[group]; if (!g) return;
      if (group === "wf:variable" && g.variable) g = g.variable;
      Object.keys(g).forEach(function (k) {
        var v = g[k];
        if (Array.isArray(v)) {
          if (v[0] != null) { from[k] = conv(k, v[0]); hasFrom = true; }
          if (v[1] != null) { to[k] = conv(k, v[1]); hasTo = true; }
        } else if (v != null) { to[k] = conv(k, v); hasTo = true; }
      });
    });
    var tt = a.tt == null ? 0 : a.tt;
    if (P["wf:class"] && P["wf:class"].class) {
      var c = P["wf:class"].class, list = c.selectors || [], op = c.operation;
      var apply = function (rev) {
        els.forEach(function (el) {
          list.forEach(function (cl) {
            var o2 = op;
            if (rev) o2 = op === "addClass" ? "removeClass" : op === "removeClass" ? "addClass" : op;
            if (o2 === "addClass") el.classList.add(cl); else if (o2 === "removeClass") el.classList.remove(cl); else el.classList.toggle(cl);
          });
        });
      };
      tl.to({}, { duration: 0.001, onComplete: function () { apply(false); }, onReverseComplete: function () { apply(true); } }, pos || 0.001);
    }
    if (P["wf:lottie"] && P["wf:lottie"].lottie) {
      var lv = P["wf:lottie"].lottie;
      els.forEach(function (el) {
        var proxy = { p: lv.from || 0 };
        var draw = function () {
          var an = lotties.get(el);
          if (an && an.totalFrames) an.goToAndStop(Math.max(0, Math.min(1, proxy.p)) * (an.totalFrames - 1), true);
        };
        var an0 = lotties.get(el);
        if (an0) an0.addEventListener("DOMLoaded", draw);
        tl.fromTo(proxy, { p: lv.from || 0 }, Object.assign({}, base, { p: lv.to == null ? 1 : lv.to, onUpdate: draw }), pos);
      });
    }
    if (!hasFrom && !hasTo) return;
    if (tt === 3) tl.set(els, Object.assign({}, to, from.display ? {} : {}), pos);
    else if (tt === 1) tl.from(els, Object.assign({}, base, hasFrom ? from : to), pos);
    else if (tt === 2 && hasFrom) tl.fromTo(els, from, Object.assign({}, base, to), pos);
    else tl.to(els, Object.assign({}, base, to), pos);
  }

  function usesTrigger(tlDef) {
    return (tlDef.actions || []).some(function (a) {
      return (a.targets || []).some(function (t) { var o = t[2] || {}; return t[0] === "wf:trigger-only" || (o.filterBy && o.relationship !== "none"); });
    });
  }

  // Same semantics as Webflow's IX3 coordinator: no control = restart
  function control(tl, c) {
    switch (c) {
      case "play": tl.play(); break;
      case "pause": case "stop": tl.pause(); break;
      case "resume": tl.resume(); break;
      case "reverse": case "reverseFlipEase": tl.reverse(); break;
      case "togglePlayReverse": case "togglePlayReverseFlipEase":
        if (tl.reversed() || tl.progress() === 0) tl.play(); else tl.reverse(); break;
      case "none": break;
      default: tl.restart();
    }
  }

  function initIX3() {
    var D = window.__IX3;
    if (window.__IX3S && window.__IX3S.length) {          // library sections each push their own interaction data
      D = { interactions: (D && D.interactions || []).slice(), timelines: (D && D.timelines || []).slice() };
      window.__IX3S.forEach(function (x) { D.interactions = D.interactions.concat(x.interactions || []); D.timelines = D.timelines.concat(x.timelines || []); });
      window.__IX3 = D;
    }
    if (!D || !window.gsap) { initLottie(new Set()); root.classList.add("w-mod-ix3"); return; }
    if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
    if (window.SplitText) gsap.registerPlugin(SplitText);
    var TL = {}; (D.timelines || []).forEach(function (t) { if (!t.deleted) TL[t.id] = t; });
    var controlled = new Set();
    (D.timelines || []).forEach(function (t) {
      (t.actions || []).forEach(function (a) {
        if (a.properties && a.properties["wf:lottie"]) (a.targets || []).forEach(function (tg) { resolve(tg, null, false).forEach(function (el) { controlled.add(el); }); });
      });
    });
    initLottie(controlled);
    var instances = new Map();
    var inView = [];   // play-on-enter triggers: fire at load if already on screen (short pages, above the fold)
    function getTL(tlDef, trig, comp) {
      var key = tlDef.id + "|" + (usesTrigger(tlDef) || comp ? (trig ? trig.__ixid || (trig.__ixid = Math.random().toString(36).slice(2)) : "g") : "g");
      if (instances.has(key)) return instances.get(key);
      var s = tlDef.settings || {};
      var tl = gsap.timeline({ paused: true, repeat: s.repeat || 0, yoyo: !!s.yoyo });
      (tlDef.actions || []).forEach(function (a) { try { addAction(tl, a, trig, comp); } catch (e) { console.warn("ix3 action", a.id, e); } });
      instances.set(key, tl);
      return tl;
    }
    (D.interactions || []).forEach(function (ix) {
      if (ix.deleted) return;
      var comp = ix.scope && ix.scope.type === "component";
      var tls = (ix.timelineIds || []).map(function (id) { return TL[id]; }).filter(Boolean);
      if (!tls.length) return;
      (ix.triggers || []).forEach(function (tr) {
        var type = tr[0], cfg = tr[1] || {}, tgt = tr[2];
        var trigEls = tgt ? resolve(tgt, null, false) : [null];
        if (tgt && !sel(tgt) && tgt[0] !== "wf:trigger-only") return;
        var pc = cfg.pluginConfig || {};
        trigEls.forEach(function (el) {
          var forRole = function (role) {
            if (tls.length < 2) return [getTL(tls[0], el, comp)];
            return tls.filter(function (t) { return !t.triggerMetadata || !role || t.triggerMetadata.role === role; }).map(function (t) { return getTL(t, el, comp); });
          };
          try {
            if (type === "wf:load") {
              var all = forRole(null), d = (cfg.delay || 0) * 1000;
              setTimeout(function () { all.forEach(function (t) { control(t, cfg.control || "play"); }); }, d);
            } else if (type === "wf:scroll" && window.ScrollTrigger) {
              var st = cfg.scrollTriggerConfig || {}, tl = forRole(null)[0];
              var clamp = function (v) { return st.clamp && v ? "clamp(" + v + ")" : v; };
              var o = { trigger: el || root, start: clamp(st.start || "top bottom"), end: clamp(st.end || "bottom top"), animation: tl };
              if (st.pin) { o.pin = true; o.pinSpacing = st.pinSpacing !== false; }
              if (st.scrub != null && st.scrub !== false) o.scrub = st.scrub === true ? true : +st.scrub;
              else o.toggleActions = [st.enter || "play", st.leave || "none", st.enterBack || "none", st.leaveBack || "none"].join(" ");
              var stObj = ScrollTrigger.create(o);
              if (!o.scrub) inView.push({ st: stObj, tl: tl, act: st.enter || "play", el: el || root });
            } else if (type === "wf:hover" && el) {
              var on = function (ev, list, ctrl) { el.addEventListener(ev, function () { list.forEach(function (t) { control(t.tl, ctrl || t.ctrl); }); }); };
              var withCtl = function (role) {
                return forRole(role).map(function (t, i) {
                  var def = tls.length > 1 ? (tls.filter(function (d) { return !d.triggerMetadata || d.triggerMetadata.role === role; })[i] || {}) : {};
                  return { tl: t, ctrl: (def.settings && def.settings.control) || "restart" };
                });
              };
              if (pc.multiTimeline === true) {
                on("mouseenter", withCtl("mouseEnter")); on("mouseleave", withCtl("mouseLeave"));
              } else if (pc.multiTimeline === false) {
                var em = pc.eventMode, onEnter = em !== "leave", onLeave = em !== "enter", single = forRole(null).map(function (t) { return { tl: t }; });
                if (cfg.control === undefined || cfg.control === "togglePlayReverse" || cfg.control === "togglePlayReverseFlipEase") {
                  if (onEnter) on("mouseenter", single, "play");
                  if (onLeave) on("mouseleave", single, onEnter ? "reverse" : "play");
                } else {
                  if (onEnter) on("mouseenter", single, cfg.control);
                  if (onLeave) on("mouseleave", single, cfg.control);
                }
              } else {
                var leave = pc.type === "mouseleave";
                on(leave ? "mouseleave" : "mouseenter", forRole(null).map(function (t) { return { tl: t }; }), cfg.control || (leave ? "reverse" : "play"));
              }
            } else if (type === "wf:click" && el) {
              var lc = forRole(null);
              el.addEventListener("click", function () { lc.forEach(function (t) { control(t, cfg.control); }); });
            }
          } catch (e) { console.warn("ix3 trigger", ix.id, e); }
        });
      });
    });
    root.classList.add("w-mod-ix3");
    if (window.ScrollTrigger) {
      ScrollTrigger.refresh();
      var kick = function () {
        inView.forEach(function (x) {
          if (x.done || x.act === "none") return;
          var r = x.el.getBoundingClientRect();
          var stuck = x.st.end <= x.st.start || window.scrollY <= x.st.start;
          if (stuck && r.top < window.innerHeight && r.bottom > 0 && x.tl.progress() === 0) {
            x.done = true; control(x.tl, x.act === "restart" ? "restart" : "play");
          }
        });
      };
      kick();
      window.addEventListener("load", function () { ScrollTrigger.refresh(); kick(); });
    }
  }

  // Several library sections may each start Lenis smooth scroll: keep a single instance per page.
  if (window.Lenis && !window.Lenis.__single) {
    var RealLenis = window.Lenis;
    window.Lenis = function (o) { return window.__lenis || (window.__lenis = new RealLenis(o)); };
    window.Lenis.prototype = RealLenis.prototype; window.Lenis.__single = true;
  }

  function boot() {
    [initNav, initDropdown, initSlider, initTabs, initLightbox, initForms, initMisc].forEach(function (f) { try { f(); } catch (e) { console.warn(f.name, e); } });
    var fontsReady = doc.fonts && doc.fonts.ready ? Promise.race([doc.fonts.ready, new Promise(function (r) { setTimeout(r, 1500); })]) : Promise.resolve();
    fontsReady.then(function () { try { initIX3(); } catch (e) { console.warn("ix3", e); root.classList.add("w-mod-ix3"); } });
  }
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", boot); else boot();
})();

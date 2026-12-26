/* header-003 */
(function () {
  try {
/* ---- block 1 ---- */
(function (gsap) {
 if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
 var nav, shut;
 gsap.ticker.add(function aldmereHold() {
  if (!nav && (nav = document.querySelector('[data-motion="nav"] > *'))) gsap.set(nav, { autoAlpha: 0, y: 16 });
  if (!shut && (shut = document.querySelector('[data-hero="shutters"]'))) {
   var hero = shut.closest('[data-motion="hero"]');
   if (!hero || hero.getAttribute('data-intro') !== 'false') gsap.set(shut, { display: 'flex' });
  }
  if ((nav && shut) || document.readyState !== 'loading') gsap.ticker.remove(aldmereHold);
 });
})(gsap);
  } catch (e) { console.warn('[header-003]', e); }
  try {
/* ---- block 2 ---- */
gsap.registerPlugin(ScrollTrigger,SplitText);
  } catch (e) { console.warn('[header-003]', e); }
  try {
/* ---- block 3 ---- */
/*!
 * ALDMERE · site motion · v3.3 · 2026-12-09
 * Footer code. Needs GSAP with ScrollTrigger and SplitText (Site settings).
 * Effects use data-motion="…" attributes; see the Instructions page.
 */
(() => {
 'use strict';

 /* 1. CONFIG ================================================================ */
 const CONFIG = {
  ease: 'power3.out',
  easeInOut: 'power3.inOut',
  reveal:  { duration: 1.1, distance: 40, start: 'top 88%' },
  stagger: { each: 0.1, distance: 70, start: 'top 82%' },
  lines:   { duration: 1.2, start: 'top 80%' },
  smooth:  { lerp: 0.1, wheel: 1 },
  fontWait: 1.5 // seconds to wait for fonts before splitting text
 };

 /* 2. HELPERS =============================================================== */
 const $ = (s, r = document) => r.querySelector(s);
 const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

 if (!window.gsap || !window.ScrollTrigger) {
  return;
 }
 gsap.registerPlugin(ScrollTrigger);
 const hasSplit = typeof window.SplitText !== 'undefined';
 if (hasSplit) gsap.registerPlugin(SplitText);

 const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
 const motion = name => $$(`[data-motion~="${name}"]`);

 const num = (el, attr, def, min, max) => {
  const v = parseFloat(el.getAttribute(attr));
  return Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : def;
 };
 const bool = (el, attr, def) => {
  const v = (el.getAttribute(attr) || '').trim().toLowerCase();
  return v === '' ? def : !['false', '0', 'no', 'off'].includes(v);
 };
 const safe = (name, fn) => {
  try { fn(); } catch (e) { console.warn(`[Aldmere motion] ${name} skipped:`, e); }
 };
 const fontsReady = () => Promise.race([
  document.fonts ? document.fonts.ready : Promise.resolve(),
  new Promise(r => gsap.delayedCall(CONFIG.fontWait, r))
 ]);
 const pageColor = () => {
  for (const el of [document.body, document.documentElement]) {
   const c = getComputedStyle(el).backgroundColor;
   if (c && c !== 'transparent' && !/rgba\([^)]*,\s*0\)$/.test(c)) return c;
  }
  return '#ffffff';
 };
 const done = { clearProps: 'transform,opacity,visibility' };
 const LINE_OUT = 150;
 const padMasks = split => { if (split.masks && split.masks.length) gsap.set(split.masks, { overflow: 'visible', clipPath: 'inset(-0.1em -0.15em -0.22em -0.15em)' }); };
 // Lines inside masks, cut by GSAP SplitText. Returns null without SplitText.
 const splitLines = (el, extra = {}) => {
  if (!hasSplit) return null;
  const s = SplitText.create(el, { type: 'lines', mask: 'lines', ...extra });
  padMasks(s);
  return s;
 };

 /* 3. MODULES =============================================================== */

 /* === NAV === */
 function navModule() {
  const nav = $('[data-motion="nav"]');
  if (!nav) return;
  const root = nav.parentElement;
  // On image variant: the navbar sits over the hero; it hides only after the hero.
  // The solid look after the hero is the native Interaction "Navbar solid after hero".
  const onImage = [...nav.classList, ...root.classList].some(c => c.indexOf('w-variant-') === 0);
  const first = root.nextElementSibling;
  const after = first && first.nextElementSibling;
  const overlay = onImage && !!after;

  if (RM || !bool(nav, 'data-hide-on-scroll', true)) return;
  let limit = 0, hidden = false;
  const measure = () => { limit = overlay ? after.getBoundingClientRect().top + scrollY + nav.offsetHeight : nav.offsetHeight * 2; };
  const setHidden = h => {
   if (h === hidden) return;
   hidden = h;
   gsap.to(nav, { yPercent: h ? -100 : 0, duration: h ? 0.45 : 0.6, ease: h ? 'power2.in' : CONFIG.ease, overwrite: true,
    onComplete: () => { if (!hidden) gsap.set(nav, { clearProps: 'transform' }); } });
  };
  measure();
  ScrollTrigger.addEventListener('refresh', measure);
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: self => {
   if (self.scroll() < limit) return setHidden(false);
   if (self.direction === 1) setHidden(true); else if (self.direction === -1) setHidden(false);
  } });
  nav.addEventListener('focusin', () => setHidden(false));
 }

 /* === HERO ===
  Shutters ([data-hero="shutters"], four strips) and the scroll shade
  ([data-hero="shade"]) are built in the Designer inside the hero. */
 function heroModule() {
  motion('hero').forEach(hero => {
   const media = $('.hero-media', hero);
   const title = $('.hero-title', hero) || $('h1', hero);
   const intro = $('.hero-intro', hero);
   const shade = $('[data-hero="shade"]', hero);
   const shutters = $('[data-hero="shutters"]', hero);
   const strips = shutters ? Array.from(shutters.children) : [];
   const nav = $('[data-motion="nav"]');
   const navInner = nav && nav.firstElementChild;
   const wrap = hero.parentElement;
   const stacked = wrap && wrap.offsetHeight > hero.offsetHeight * 1.2;

   if (!RM && stacked) {
    if (shade) gsap.to(shade, { opacity: 0.6, ease: 'none', scrollTrigger: { trigger: wrap, start: 'top top', end: 'bottom bottom', scrub: true } });
    if (media) gsap.to(media, { y: () => -innerHeight * 0.54, ease: 'none',
     scrollTrigger: { trigger: wrap, start: 'top top', end: 'bottom top', scrub: true, invalidateOnRefresh: true } });
   }

   if (RM || !bool(hero, 'data-intro', true) || !strips.length) { if (shutters) gsap.set(shutters, { display: 'none' }); if (navInner) gsap.set(navInner, done); return; }

   gsap.set(strips, { backgroundColor: pageColor() });
   const split = title ? splitLines(title) : null;
   const lines = split ? split.lines : (title ? [title] : []);
   const late = [navInner, intro].filter(Boolean);
   gsap.set(lines, split ? { yPercent: LINE_OUT } : { autoAlpha: 0, y: 30 });
   gsap.set(late, { autoAlpha: 0, y: 16 });

   const tl = gsap.timeline({
    defaults: { ease: 'expo.inOut' },
    onComplete: () => {
     if (split) split.revert(); else gsap.set(lines, done);
     gsap.set(late, done);
     gsap.set(shutters, { display: 'none' });
    }
   });
   tl.to(strips, { scaleY: 0, duration: 1.5, stagger: 0.12 }, 0.1);
   if (media) tl.from(media, { scale: 1.3, duration: 2.4, ease: 'expo.out' }, 0.1);
   tl.to(lines, { yPercent: 0, autoAlpha: 1, y: 0, duration: 1.3, ease: 'expo.out', stagger: 0.06 }, 1.15)
    .to(late, { autoAlpha: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.05 }, 1.25);
  });
 }

 /* === STATEMENT ===
  Pictures open from the left; every digit of .statement-number rolls through
  0–9 before it lands (SplitText chars). */
 function statementModule() {
  motion('statement').forEach(p => {
   const pics = $$('.statement-picture', p);
   if (RM) return;
   const REEL = '0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n0\n1\n2\n3\n4\n5\n6\n7\n8\n9';
   const reels = [];
   if (hasSplit) $$('.statement-number', p).forEach(n => {
    gsap.set(n, { whiteSpace: 'nowrap' });
    const s = SplitText.create(n, { type: 'chars', mask: 'chars' });
    s.chars.forEach((c, k) => {
     const m = s.masks[k];
     if (!/^\d$/.test(c.textContent)) { gsap.set(m, { overflow: 'visible' }); return; }
     const end = -(10 + +c.textContent) * 5;
     gsap.set(m, { position: 'relative', display: 'inline-block', verticalAlign: 'header-003-top', width: c.offsetWidth, height: c.offsetHeight,
      overflow: 'visible', clipPath: 'inset(0 -40% 0 -40%)' });
     gsap.set(c, { position: 'absolute', left: 0, top: 0, width: '100%', textAlign: 'center', whiteSpace: 'pre', lineHeight: 1, textContent: REEL });
     reels.push({ reel: c, end });
    });
   });
   gsap.set(pics, { clipPath: 'inset(0% 100% 0% 0% round 0.15em)' });
   ScrollTrigger.create({
    trigger: p, start: 'top 72%', once: true,
    onEnter: () => {
     gsap.to(pics, { clipPath: 'inset(0% 0% 0% 0% round 0.15em)', duration: 1.4, stagger: 0.15, ease: 'expo.inOut', clearProps: 'clipPath' });
     const imgs = pics.map(el => $('img', el)).filter(Boolean);
     if (imgs.length) gsap.fromTo(imgs, { scale: 1.4, transformOrigin: '0% 50%' }, { scale: 1, duration: 1.6, ease: 'expo.out', stagger: 0.15 });
     reels.forEach((r, i) => gsap.to(r.reel, { yPercent: r.end, duration: 0.9 + i * 0.1, ease: CONFIG.easeInOut }));
    }
   });
  });
 }

 /* === PARALLAX === */
 function parallaxModule() {
  if (RM) return;
  const skip = '[data-motion="hero"], [data-motion="nav"], footer, [data-motion="none"]';
  const pairs = motion('parallax').map(frame => [frame, frame.firstElementChild]).filter(([, pic]) => pic);
  const taken = new Set(pairs.map(([frame]) => frame));
  $$('img').forEach(img => {
   const frame = img.parentElement;
   if (!frame || taken.has(frame) || img.closest(skip) || pairs.some(([f]) => f.contains(img))) return;
   if (getComputedStyle(img).objectFit !== 'cover') return;
   if (!/hidden|clip/.test(getComputedStyle(frame).overflowY) || frame.offsetHeight < 160) return;
   taken.add(frame);
   pairs.push([frame, img]);
  });
  pairs.forEach(([frame, pic]) => {
   gsap.matchMedia().add({ desk: '(min-width: 768px)' }, ctx => {
    const d = num(frame, 'data-parallax', 7, 0, 15) * (ctx.conditions.desk ? 1 : 0.5);
    if (!d) return;
    gsap.set(pic, { scale: 1 + (d * 2.2) / 100 });
    gsap.fromTo(pic, { yPercent: -d }, { yPercent: d, ease: 'none', scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true } });
   });
  });
 }

 /* === RISE · FADE ===
  rise-mobile: rises only below 768px (Who we help items on Home). */
 function revealModule() {
  if (RM) return;
  ['rise', 'fade'].forEach(kind => motion(kind).forEach(el => {
   gsap.from(el, { autoAlpha: 0, y: kind === 'rise' ? CONFIG.reveal.distance : 0, duration: CONFIG.reveal.duration, ease: CONFIG.ease,
    delay: num(el, 'data-delay', 0, 0, 2), scrollTrigger: { trigger: el, start: CONFIG.reveal.start, once: true }, ...done });
  }));
  gsap.matchMedia().add('(max-width: 767px)', () => {
   motion('rise-mobile').forEach(el => gsap.from(el, { autoAlpha: 0, y: 60, duration: CONFIG.reveal.duration, ease: CONFIG.ease,
    scrollTrigger: { trigger: el, start: 'top 85%', once: true }, ...done }));
  });
 }

 /* === STAGGER === */
 function staggerModule() {
  if (RM) return;
  motion('stagger').forEach(el => {
   const kids = Array.from(el.children);
   if (!kids.length) return;
   gsap.from(kids, { autoAlpha: 0, y: CONFIG.stagger.distance, duration: CONFIG.reveal.duration, ease: CONFIG.ease,
    stagger: num(el, 'data-stagger', CONFIG.stagger.each, 0, 0.5), delay: num(el, 'data-delay', 0, 0, 2),
    scrollTrigger: { trigger: el, start: CONFIG.stagger.start, once: true }, ...done });
  });
 }

 /* === SLIDE === */
 function slideModule() {
  if (RM || !hasSplit) return;
  const els = motion('slide');
  if (!els.length) return;
  const splits = new Map(els.map(el => [el, SplitText.create(el, { type: 'lines', mask: 'lines' })]));
  splits.forEach(s => gsap.set(s.lines, { yPercent: 110 }));
  ScrollTrigger.batch(els, {
   start: 'top 92%', once: true,
   onEnter: batch => gsap.to(batch.flatMap(el => splits.get(el).lines), { yPercent: 0, duration: 1.2, ease: 'expo.out', stagger: 0.1, delay: 0.35,
    onComplete: () => batch.forEach(el => splits.get(el).revert()) })
  });
 }

 /* === LINES === */
 function linesModule() {
  if (RM) return;
  motion('lines').forEach(el => {
   const delay = num(el, 'data-delay', 0, 0, 2);
   if (!hasSplit) {
    gsap.from(el, { autoAlpha: 0, y: CONFIG.reveal.distance, duration: CONFIG.lines.duration, ease: CONFIG.ease, delay,
     scrollTrigger: { trigger: el, start: CONFIG.lines.start, once: true }, ...done });
    return;
   }
   let played = false;
   const split = SplitText.create(el, { type: 'lines', mask: 'lines', autoSplit: true,
    onSplit: self => { padMasks(self); if (!played) gsap.set(self.lines, { yPercent: LINE_OUT }); } });
   ScrollTrigger.create({
    trigger: el, start: CONFIG.lines.start, once: true,
    onEnter: () => {
     played = true;
     gsap.fromTo(split.lines, { yPercent: LINE_OUT }, { yPercent: 0, duration: CONFIG.lines.duration, ease: 'expo.out', stagger: 0.08, delay,
      onComplete: () => split.revert() });
    }
   });
  });
 }

 /* === QUOTES ===
  Testimonials: the label and footer fade in on scroll. The quotes change with
  the native Interaction "Testimonials quote loop" (Interactions panel). */
 function quotesModule() {
  if (RM) return;
  motion('quotes').forEach(box => {
   const frame = Array.from(box.children).filter(c => !c.matches('.quotes-track, [data-quotes-video], .quotes-scrim, .w-background-video'));
   gsap.from(frame, { autoAlpha: 0, y: CONFIG.reveal.distance, duration: CONFIG.reveal.duration, ease: CONFIG.ease, stagger: 0.08,
    scrollTrigger: { trigger: box, start: 'top 75%', once: true } });
  });
 }

 /* === WORDMARK === */
 function wordmarkModule() {
  if (RM || !hasSplit) return;
  motion('wordmark').forEach(el => {
   const bg = getComputedStyle(el).backgroundImage;
   const split = SplitText.create(el, { type: 'chars' });
   const letters = split.chars;
   if (getComputedStyle(el).position === 'static') gsap.set(el, { position: 'relative' });
   gsap.set(el, { overflow: 'hidden' });
   if (bg && bg !== 'none') {
    gsap.set(el, { backgroundImage: 'none' });
    const paint = () => letters.forEach(s => gsap.set(s, {
     backgroundImage: bg, backgroundRepeat: 'no-repeat',
     backgroundSize: `${el.clientWidth}px ${el.clientHeight}px`,
     backgroundPosition: `${-s.offsetLeft}px ${-s.offsetTop}px`,
     webkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent'
    }));
    paint();
    ScrollTrigger.addEventListener('refresh', paint);
   }
   gsap.from(letters, { yPercent: 115, duration: 1.3, ease: 'expo.out', stagger: 0.05, scrollTrigger: { trigger: el, start: 'top 95%', once: true } });
  });
 }

 /* === BUTTON HOVER === */
 function buttonModule() {
  if (RM || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  $$('.header-003__button').forEach(b => {
   const labels = $$('.header-003__button-label-text', b);
   const arrows = $$('.header-003__button-arrow', b);
   if (!labels.length && !arrows.length) return;
   const out = arrows.find(a => !a.classList.contains('header-003__is-next'));
   const inn = arrows.find(a => a.classList.contains('header-003__is-next'));
   const tl = gsap.timeline({ paused: true, defaults: { duration: 0.45, ease: CONFIG.easeInOut } });
   if (labels.length) tl.to(labels, { yPercent: -100 }, 0);
   if (out) tl.to(out, { xPercent: 160, yPercent: -160 }, 0);
   if (inn) tl.to(inn, { x: 0, y: 0, xPercent: 0, yPercent: 0 }, 0);
   b.addEventListener('mouseenter', () => tl.play());
   b.addEventListener('mouseleave', () => tl.reverse());
   b.addEventListener('focus', () => { if (b.matches(':focus-visible')) tl.play(); });
   b.addEventListener('blur', () => tl.reverse());
  });
 }

 /* === SMOOTH SCROLL ===
  Lenis (loaded just above this script). Off: CONFIG.smooth.lerp = 0, or
  data-smooth="false" on the Body. Boxes with data-scroll-native scroll on their own. */
 function smoothModule() {
  if (RM || !window.Lenis || !(CONFIG.smooth.lerp > 0) || !bool(document.body, 'data-smooth', true)) return;
  const lenis = new Lenis({ lerp: CONFIG.smooth.lerp, wheelMultiplier: CONFIG.smooth.wheel, prevent: node => node.hasAttribute('data-scroll-native') });
  window.aldmereLenis = lenis;
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(time => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
 }

 /* The navbar content waits with the hero intro, hidden from the first frame. */
 const heroHold = () => safe('hero hold', () => {
  const hero = motion('hero')[0];
  const nav = $('[data-motion="nav"]');
  if (RM || !hero || !nav || !nav.firstElementChild || !bool(hero, 'data-intro', true) || !$('[data-hero="shutters"]', hero)) return;
  gsap.set(nav.firstElementChild, { autoAlpha: 0, y: 16 });
 });

 /* 4. BOOT ================================================================== */
 heroHold();
 fontsReady().then(() => {
  safe('hero', heroModule); // first: it reveals the page
  safe('smooth scroll', smoothModule);
  safe('nav', navModule);
  safe('statement', statementModule);
  safe('parallax', parallaxModule);
  safe('rise and fade', revealModule);
  safe('stagger', staggerModule);
  safe('slide', slideModule);
  safe('lines', linesModule);
  safe('quotes', quotesModule);
  safe('wordmark', wordmarkModule);
  safe('button hover', buttonModule);
  ScrollTrigger.refresh();
 });
 window.addEventListener('load', () => ScrollTrigger.refresh());
})();
  } catch (e) { console.warn('[header-003]', e); }
  try {
/* ---- block 4 ---- */
/* The open photo covers 60.17% of the desktop section and starts at 1.3x zoom. */
gsap.set('[data-how="root"] [data-how-media] img[srcset]', { attr: { sizes: '(min-width: 992px) 79vw, 100vw' } });
  } catch (e) { console.warn('[header-003]', e); }
})();

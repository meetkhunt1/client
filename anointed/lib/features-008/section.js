/* features-008 */
(function () {
  if (window.jQuery) jQuery.readyException = function (e) { console.warn('[features-008]', e); };
  try {
/* ---- block 1 ---- */
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-W5DXZZX2');
  } catch (e) { console.warn('[features-008]', e); }
  try {
/* ---- block 2 ---- */
$(document).ready(function() {
    // Check if the screen width is above a certain threshold (e.g., 768px)
    if (window.innerWidth >= 992) {
        $(".features-008__proof-card").hover(function() {
            // When a card is hovered over
            $(".features-008__proof-card-content").not($(this).find(".features-008__proof-card-content")).addClass("inactive");
        }, function() {
            // When the mouse leaves a card
            $(".features-008__proof-card-content").removeClass("inactive");
        });
    }
});
  } catch (e) { console.warn('[features-008]', e); }
  try {
/* ---- block 3 ---- */
"use strict"; // fix lenis in safari

if (Webflow.env("editor") === undefined) {
  const lenis = new Lenis({
    lerp: 0.1,
    wheelMultiplier: 1,
    infinite: false,
    gestureOrientation: "vertical",
    normalizeWheel: false,
    smoothTouch: false
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  $("[data-lenis-start]").on("click", function () {
    lenis.start();
  });
  $("[data-lenis-stop]").on("click", function () {
    lenis.stop();
  });
  $("[data-lenis-toggle]").on("click", function () {
    $(this).toggleClass("stop-scroll");
    if ($(this).hasClass("stop-scroll")) {
      lenis.stop();
    } else {
      lenis.start();
    }
  });

  function connectToScrollTrigger() {
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
  }
  // Uncomment this if using GSAP ScrollTrigger
  // connectToScrollTrigger();
}
  } catch (e) { console.warn('[features-008]', e); }
})();

/**
 * device-router.js
 * Lightweight mobile/desktop detection for HTML-based eLearning modules.
 *
 * Drop this script into <head> with no defer or async attribute.
 * It runs synchronously so that data-device is set on <html> before
 * any CSS is applied — preventing layout flash.
 *
 * What it sets:
 *   document.documentElement.dataset.device  →  'mobile' | 'desktop'
 *   window.DEVICE                            →  'mobile' | 'desktop'
 *
 * Detection rules (either condition → mobile):
 *   1. Primary pointer device is coarse  (pointer: coarse)  — touch screens
 *   2. Viewport width ≤ 767px                               — narrow viewports
 *
 * Re-evaluated on resize and orientationchange so the attribute stays
 * accurate if the learner rotates their device or resizes the window.
 *
 * Usage in CSS:
 *   [data-device="mobile"]  .my-component { ... }
 *   [data-device="desktop"] .my-component { ... }
 *
 * Usage in JS:
 *   if (window.DEVICE === 'mobile') { ... }
 */

(function () {
  'use strict';

  function detect() {
    var coarse = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    var narrow = window.innerWidth <= 767;
    return (coarse || narrow) ? 'mobile' : 'desktop';
  }

  function apply(device) {
    document.documentElement.setAttribute('data-device', device);
    window.DEVICE = device;
  }

  // Run immediately — before CSS paints
  apply(detect());

  // Re-detect on viewport changes (device rotation, DevTools, LMS iframe resize)
  var resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () { apply(detect()); }, 200);
  });

  window.addEventListener('orientationchange', function () {
    setTimeout(function () { apply(detect()); }, 150);
  });

})();

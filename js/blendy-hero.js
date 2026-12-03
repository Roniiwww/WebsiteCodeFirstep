// Blendy-style 4-cause volunteering showcase controller for the GiveBack Homepage hero
(function (global) {
  'use strict';

  var ASSETS = global.GIVEBACK_HERO_ASSETS || {};
  var WIPE_MS = 1050;
  var WIPE_EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
  var AUTOPLAY_MS = 3800;
  var INTERACTION_PAUSE_MS = 6500;

  var SLIDES = [
    {
      id: 'food',
      name: 'Food',
      exploreCause: 'Hunger & Food Relief',
      bg: '#C2B0DC',
      person: ASSETS.vol_food,
      personAlt: 'Volunteer smiling while packing a community food parcel',
      sharp: [
        { src: ASSETS.obj_bread, alt: 'Artisan loaf of bread', slot: 'gb-slot-1', rot: '-14deg', flip: 1, bobY: '13px', bobR: '3deg', dur: '4.1s', delay: '-0.6s' },
        { src: ASSETS.obj_beans, alt: 'Tin of baked beans', slot: 'gb-slot-2', rot: '11deg', flip: 1, bobY: '11px', bobR: '-2.6deg', dur: '3.7s', delay: '-1.8s' },
        { src: ASSETS.obj_apple, alt: 'Fresh red apple', slot: 'gb-slot-3', rot: '-8deg', flip: 1, bobY: '14px', bobR: '3.2deg', dur: '4.5s', delay: '-2.4s' },
        { src: ASSETS.obj_apple, alt: 'Glossy red apple', slot: 'gb-slot-4', rot: '16deg', flip: -1, bobY: '12px', bobR: '-2.8deg', dur: '3.9s', delay: '-1.1s' },
        { src: ASSETS.obj_bread, alt: 'Crusty sourdough loaf', slot: 'gb-slot-5', rot: '18deg', flip: -1, bobY: '10px', bobR: '2.4deg', dur: '4.7s', delay: '-3.0s' }
      ],
      blurred: [
        { src: ASSETS.obj_apple, corner: 'bl', rot: '18deg', flip: 1, bobY: '16px', bobR: '2.4deg', dur: '5.2s', delay: '-1.3s' },
        { src: ASSETS.obj_bread, corner: 'tr', rot: '-22deg', flip: 1, bobY: '15px', bobR: '-2.2deg', dur: '5.6s', delay: '-2.7s' }
      ]
    },
    {
      id: 'nature',
      name: 'Nature',
      exploreCause: 'Environment & Nature',
      bg: '#B4D58A',
      person: ASSETS.vol_nature,
      personAlt: 'Volunteer holding a leafy young tree sapling ready to plant',
      sharp: [
        { src: ASSETS.obj_gloves, alt: 'Canvas and leather gardening gloves', slot: 'gb-slot-1', rot: '-15deg', flip: 1, bobY: '12px', bobR: '2.8deg', dur: '4.3s', delay: '-0.9s' },
        { src: ASSETS.obj_trowel, alt: 'Steel and wood garden trowel', slot: 'gb-slot-2', rot: '14deg', flip: 1, bobY: '14px', bobR: '-3deg', dur: '3.8s', delay: '-2.1s' },
        { src: ASSETS.obj_leaves1, alt: 'Fresh green tree leaves', slot: 'gb-slot-3', rot: '-12deg', flip: 1, bobY: '15px', bobR: '3.4deg', dur: '4.6s', delay: '-1.5s' },
        { src: ASSETS.obj_leaves2, alt: 'Botanical green leaf cluster', slot: 'gb-slot-4', rot: '16deg', flip: 1, bobY: '11px', bobR: '-2.5deg', dur: '4.0s', delay: '-2.9s' },
        { src: ASSETS.obj_leaves2, alt: 'Fresh garden leaves', slot: 'gb-slot-5', rot: '-24deg', flip: -1, bobY: '13px', bobR: '2.9deg', dur: '4.8s', delay: '-0.4s' }
      ],
      blurred: [
        { src: ASSETS.obj_leaves1, corner: 'bl', rot: '22deg', flip: 1, bobY: '16px', bobR: '2.6deg', dur: '5.3s', delay: '-1.7s' },
        { src: ASSETS.obj_gloves, corner: 'tr', rot: '-18deg', flip: -1, bobY: '15px', bobR: '-2.4deg', dur: '5.5s', delay: '-2.4s' }
      ]
    },
    {
      id: 'learning',
      name: 'Learning',
      exploreCause: 'Education & Tutoring',
      bg: '#F3DA8A',
      person: ASSETS.vol_learning,
      personAlt: 'Volunteer tutor smiling while opening a notebook with a pencil',
      sharp: [
        { src: ASSETS.obj_books, alt: 'Stack of hardcover books', slot: 'gb-slot-1', rot: '-11deg', flip: 1, bobY: '12px', bobR: '2.4deg', dur: '4.4s', delay: '-0.5s' },
        { src: ASSETS.obj_pencils, alt: 'Sharpened yellow wooden pencils', slot: 'gb-slot-2', rot: '12deg', flip: 1, bobY: '14px', bobR: '-3.1deg', dur: '3.9s', delay: '-1.9s' },
        { src: ASSETS.obj_eraser, alt: 'Two-tone rubber eraser', slot: 'gb-slot-3', rot: '-16deg', flip: 1, bobY: '13px', bobR: '3.3deg', dur: '4.2s', delay: '-2.6s' },
        { src: ASSETS.obj_pencils, alt: 'Wooden pencils', slot: 'gb-slot-4', rot: '-26deg', flip: -1, bobY: '11px', bobR: '-2.7deg', dur: '4.6s', delay: '-1.0s' },
        { src: ASSETS.obj_eraser, alt: 'School eraser', slot: 'gb-slot-5', rot: '20deg', flip: -1, bobY: '12px', bobR: '2.6deg', dur: '3.8s', delay: '-3.1s' }
      ],
      blurred: [
        { src: ASSETS.obj_books, corner: 'bl', rot: '14deg', flip: 1, bobY: '15px', bobR: '2.1deg', dur: '5.4s', delay: '-1.2s' },
        { src: ASSETS.obj_pencils, corner: 'tr', rot: '-16deg', flip: 1, bobY: '16px', bobR: '-2.5deg', dur: '5.1s', delay: '-2.9s' }
      ]
    },
    {
      id: 'care',
      name: 'Care',
      exploreCause: 'Elderly & Senior Care',
      bg: '#F2AFC0',
      person: ASSETS.vol_care,
      personAlt: 'Volunteer smiling while carrying a brown paper bag of groceries for an older neighbour',
      sharp: [
        { src: ASSETS.obj_paperbag, alt: 'Brown kraft paper grocery bag', slot: 'gb-slot-1', rot: '-12deg', flip: 1, bobY: '13px', bobR: '2.7deg', dur: '4.2s', delay: '-0.8s' },
        { src: ASSETS.obj_eggs, alt: 'Cardboard carton of farm eggs', slot: 'gb-slot-2', rot: '13deg', flip: 1, bobY: '12px', bobR: '-2.5deg', dur: '4.0s', delay: '-2.2s' },
        { src: ASSETS.obj_list, alt: 'Handwritten grocery shopping list', slot: 'gb-slot-3', rot: '-10deg', flip: 1, bobY: '15px', bobR: '3.2deg', dur: '4.6s', delay: '-1.4s' },
        { src: ASSETS.obj_paperbag, alt: 'Paper grocery bag', slot: 'gb-slot-4', rot: '14deg', flip: -1, bobY: '11px', bobR: '-2.6deg', dur: '3.8s', delay: '-2.8s' },
        { src: ASSETS.obj_eggs, alt: 'Carton of eggs', slot: 'gb-slot-5', rot: '-15deg', flip: -1, bobY: '12px', bobR: '2.4deg', dur: '4.5s', delay: '-0.3s' }
      ],
      blurred: [
        { src: ASSETS.obj_paperbag, corner: 'bl', rot: '15deg', flip: 1, bobY: '15px', bobR: '2.2deg', dur: '5.5s', delay: '-1.5s' },
        { src: ASSETS.obj_eggs, corner: 'tr', rot: '-18deg', flip: 1, bobY: '16px', bobR: '-2.4deg', dur: '5.2s', delay: '-2.6s' }
      ]
    }
  ];

  function initBlendyHero() {
    var heroEl = document.getElementById('gb-blendy-hero');
    var slidesRoot = document.getElementById('gb-blendy-slides');
    var tabsNav = document.getElementById('gb-blendy-tabs');
    var underlineEl = document.getElementById('gb-blendy-underline');
    var findLink = document.getElementById('gb-blendy-find');
    var prevBtn = document.getElementById('gb-blendy-prev');
    var nextBtn = document.getElementById('gb-blendy-next');
    var liveStatus = document.getElementById('gb-blendy-status');

    if (!heroEl || !slidesRoot || !tabsNav) return;

    var tabButtons = Array.prototype.slice.call(tabsNav.querySelectorAll('.gb-blendy-tab'));
    var reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    var prefersReduced = reducedQuery.matches;
    if (reducedQuery.addEventListener) {
      reducedQuery.addEventListener('change', function (e) { prefersReduced = e.matches; });
    }

    var slideEls = [];
    SLIDES.forEach(function (slide, idx) {
      var sec = document.createElement('div');
      sec.className = 'gb-blendy-slide' + (idx === 0 ? ' is-active' : '');
      sec.id = 'gb-slide-' + idx;
      sec.setAttribute('role', 'tabpanel');
      sec.setAttribute('aria-labelledby', 'gb-tab-' + idx);
      sec.setAttribute('aria-hidden', idx === 0 ? 'false' : 'true');
      sec.style.setProperty('--bg', slide.bg);

      var sharpHtml = slide.sharp
        .map(function (obj) {
          return (
            '<div class="gb-obj-slot ' + obj.slot + '">' +
            '<span class="gb-obj-bob" style="--bob-y:' + obj.bobY + ';--bob-r:' + obj.bobR + ';--bob-dur:' + obj.dur + ';--bob-delay:' + obj.delay + ';">' +
            '<img class="gb-obj-img" src="' + (obj.src || '') + '" alt="' + obj.alt + '" style="--rot:' + obj.rot + ';--flip:' + obj.flip + ';" draggable="false" />' +
            '</span></div>'
          );
        })
        .join('');

      var blurHtml = slide.blurred
        .map(function (obj) {
          return (
            '<div class="gb-obj-slot gb-obj-slot--blur gb-obj-slot--blur-' + obj.corner + '" aria-hidden="true">' +
            '<span class="gb-obj-bob" style="--bob-y:' + obj.bobY + ';--bob-r:' + obj.bobR + ';--bob-dur:' + obj.dur + ';--bob-delay:' + obj.delay + ';">' +
            '<img class="gb-obj-img" src="' + (obj.src || '') + '" alt="" style="--rot:' + obj.rot + ';--flip:' + obj.flip + ';" draggable="false" />' +
            '</span></div>'
          );
        })
        .join('');

      sec.innerHTML =
        '<div class="gb-blendy-scene">' +
          '<div class="gb-headline-layer" data-layer="headline">' +
            '<div class="gb-cause-title">' + slide.name + '</div>' +
          '</div>' +
          '<div class="gb-person-layer" data-layer="person">' +
            '<div class="gb-person-rig">' +
              '<div class="gb-floor-shadow" aria-hidden="true"></div>' +
              '<img class="gb-person-img" src="' + (slide.person || '') + '" alt="' + slide.personAlt + '" draggable="false" />' +
            '</div>' +
          '</div>' +
          '<div class="gb-objects-sharp-layer" data-layer="sharp">' + sharpHtml + '</div>' +
          '<div class="gb-objects-blur-layer" data-layer="blur">' + blurHtml + '</div>' +
        '</div>';

      slidesRoot.appendChild(sec);
      slideEls.push(sec);
    });

    var activeIndex = 0;
    var isAnimating = false;
    var activeAnimations = [];
    var autoplayTimer = null;

    function updateUnderline(index, instant) {
      var btn = tabButtons[index];
      if (!btn || !underlineEl) return;
      var navRect = tabsNav.getBoundingClientRect();
      var btnRect = btn.getBoundingClientRect();
      var left = btnRect.left - navRect.left;
      var width = btnRect.width;

      if (instant || prefersReduced) {
        underlineEl.style.transition = 'none';
        underlineEl.style.width = width + 'px';
        underlineEl.style.transform = 'translate3d(' + left + 'px, 0, 0)';
        void underlineEl.offsetWidth;
        underlineEl.style.transition = '';
      } else {
        underlineEl.style.width = width + 'px';
        underlineEl.style.transform = 'translate3d(' + left + 'px, 0, 0)';
      }
    }

    function fitTitlesToScene() {
      slideEls.forEach(function (el) {
        var scene = el.querySelector('.gb-blendy-scene');
        var titleEl = el.querySelector('.gb-cause-title');
        if (!scene || !titleEl) return;
        var sceneW = scene.getBoundingClientRect().width;
        if (!sceneW) return;
        var targetW = sceneW * 0.9;
        titleEl.style.fontSize = '';
        var rectW = titleEl.getBoundingClientRect().width;
        if (rectW > targetW && rectW > 0) {
          var px = parseFloat(window.getComputedStyle(titleEl).fontSize);
          px = Math.floor(px * (targetW / rectW) * 10) / 10;
          titleEl.style.fontSize = px + 'px';
        }
      });
    }

    function updateChrome(index, instantUnderline) {
      var slide = SLIDES[index];
      heroEl.style.setProperty('--active-bg', slide.bg);

      tabButtons.forEach(function (btn, i) {
        btn.setAttribute('aria-selected', i === index ? 'true' : 'false');
      });
      updateUnderline(index, instantUnderline);

      if (findLink) {
        findLink.href = '/opportunities.html?cause=' + encodeURIComponent(slide.exploreCause);
        findLink.setAttribute('aria-label', 'Find ' + slide.name + ' volunteer opportunities');
      }
      if (liveStatus) {
        liveStatus.textContent = slide.name + ' volunteering slide active';
      }
    }

    function cancelRunningAnimations() {
      activeAnimations.forEach(function (anim) {
        try { anim.cancel(); } catch (_) {}
      });
      activeAnimations = [];
    }

    function resetSlideStyles(el) {
      el.style.clipPath = '';
      el.style.opacity = '';
      var layers = el.querySelectorAll('[data-layer]');
      for (var i = 0; i < layers.length; i++) {
        layers[i].style.transform = '';
        layers[i].style.opacity = '';
      }
    }

    function goToSlide(targetIndex, dir, fromUser) {
      var count = SLIDES.length;
      var nextIndex = ((targetIndex % count) + count) % count;
      if (fromUser) scheduleAutoplay(INTERACTION_PAUSE_MS);
      if (nextIndex === activeIndex) return;

      if (isAnimating) {
        cancelRunningAnimations();
        slideEls.forEach(function (el, i) {
          el.classList.remove('is-incoming', 'is-outgoing', 'is-active');
          resetSlideStyles(el);
          if (i === activeIndex) {
            el.classList.add('is-active');
            el.setAttribute('aria-hidden', 'false');
          } else {
            el.setAttribute('aria-hidden', 'true');
          }
        });
        isAnimating = false;
      }

      var outEl = slideEls[activeIndex];
      var inEl = slideEls[nextIndex];
      activeIndex = nextIndex;
      updateChrome(nextIndex, false);

      if (prefersReduced || !inEl.animate) {
        outEl.classList.remove('is-active', 'is-outgoing', 'is-incoming');
        outEl.setAttribute('aria-hidden', 'true');
        resetSlideStyles(outEl);
        inEl.classList.remove('is-outgoing', 'is-incoming');
        inEl.classList.add('is-active');
        inEl.setAttribute('aria-hidden', 'false');
        resetSlideStyles(inEl);
        return;
      }

      isAnimating = true;
      var direction = dir >= 0 ? 1 : -1;

      outEl.classList.remove('is-active', 'is-incoming');
      outEl.classList.add('is-outgoing');
      outEl.setAttribute('aria-hidden', 'true');

      inEl.classList.remove('is-active', 'is-outgoing');
      inEl.classList.add('is-incoming');
      inEl.setAttribute('aria-hidden', 'false');

      var animOpts = { duration: WIPE_MS, easing: WIPE_EASE, fill: 'both' };
      var clipStart = direction === 1 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)';
      var wipeAnim = inEl.animate(
        [
          { clipPath: clipStart, opacity: 0.9 },
          { clipPath: 'inset(0 0 0 0%)', opacity: 1 }
        ],
        animOpts
      );
      var outFadeAnim = outEl.animate(
        [{ opacity: 1 }, { opacity: 0.86 }],
        animOpts
      );

      var travel = { headline: 7, person: 12, sharp: 24, blur: 40 };
      var anims = [wipeAnim, outFadeAnim];

      Object.keys(travel).forEach(function (key) {
        var dist = travel[key];
        var outLayer = outEl.querySelector('[data-layer="' + key + '"]');
        var inLayer = inEl.querySelector('[data-layer="' + key + '"]');
        var isPerson = key === 'person';
        if (outLayer) {
          anims.push(
            outLayer.animate(
              [
                { transform: 'translate3d(0vw, 0, 0) scale(1)', opacity: 1 },
                { transform: 'translate3d(' + (-direction * dist) + 'vw, 0, 0) scale(' + (isPerson ? '0.985' : '1') + ')', opacity: 0.88 }
              ],
              animOpts
            )
          );
        }
        if (inLayer) {
          anims.push(
            inLayer.animate(
              [
                { transform: 'translate3d(' + (direction * dist) + 'vw, 0, 0) scale(' + (isPerson ? '0.97' : '1') + ')', opacity: 0.9 },
                { transform: 'translate3d(0vw, 0, 0) scale(1)', opacity: 1 }
              ],
              animOpts
            )
          );
        }
      });

      activeAnimations = anims;

      wipeAnim.onfinish = function () {
        if (activeIndex !== nextIndex) return;
        inEl.classList.add('is-active');
        inEl.classList.remove('is-incoming', 'is-outgoing');
        outEl.classList.remove('is-outgoing', 'is-active', 'is-incoming');
        cancelRunningAnimations();
        resetSlideStyles(outEl);
        resetSlideStyles(inEl);
        isAnimating = false;
      };
    }

    function scheduleAutoplay(delayMs) {
      if (autoplayTimer !== null) window.clearTimeout(autoplayTimer);
      autoplayTimer = window.setTimeout(function () {
        if (document.hidden) {
          scheduleAutoplay(AUTOPLAY_MS);
          return;
        }
        goToSlide(activeIndex + 1, 1, false);
        scheduleAutoplay(AUTOPLAY_MS);
      }, delayMs);
    }

    tabButtons.forEach(function (btn, idx) {
      btn.addEventListener('click', function () {
        var raw = btn.getAttribute('data-index');
        var target = raw !== null ? Number(raw) : idx;
        if (Number.isNaN(target)) target = idx;
        var dir = target > activeIndex ? 1 : -1;
        goToSlide(target, dir, true);
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener('click', function () { goToSlide(activeIndex - 1, -1, true); });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () { goToSlide(activeIndex + 1, 1, true); });
    }

    // Unified Pointer Events drag/swipe with live peeking & release momentum
    var drag = null;

    function finishDragCommit(fromIdx, toIdx, dir, velocityPxPerMs, stageW, currentRatio) {
      var outEl = slideEls[fromIdx];
      var inEl = slideEls[toIdx];
      activeIndex = toIdx;
      updateChrome(toIdx, false);

      if (prefersReduced || !inEl.animate) {
        outEl.classList.remove('is-active', 'is-outgoing', 'is-incoming');
        outEl.setAttribute('aria-hidden', 'true');
        resetSlideStyles(outEl);
        inEl.classList.remove('is-outgoing', 'is-incoming');
        inEl.classList.add('is-active');
        inEl.setAttribute('aria-hidden', 'false');
        resetSlideStyles(inEl);
        return;
      }

      isAnimating = true;
      var remRatio = Math.max(0.1, 1 - currentRatio);
      var baseMs = Math.max(460, Math.min(920, Math.round((860 * remRatio) / (1 + Math.min(1.5, Math.abs(velocityPxPerMs) * 0.7)))));
      var opts = { duration: baseMs, easing: WIPE_EASE, fill: 'both' };

      var curStartEdge = dir === 1 ? (100 * (1 - currentRatio)) : 0;
      var curEndEdge = dir === -1 ? (100 * (1 - currentRatio)) : 0;
      var startClip = 'inset(0 ' + curEndEdge.toFixed(2) + '% 0 ' + curStartEdge.toFixed(2) + '%)';

      var wipeAnim = inEl.animate([{ clipPath: startClip, opacity: 0.94 }, { clipPath: 'inset(0 0 0 0%)', opacity: 1 }], opts);
      var travel = { headline: 7, person: 12, sharp: 24, blur: 40 };
      var anims = [wipeAnim];

      Object.keys(travel).forEach(function (key) {
        var dist = travel[key];
        var outLayer = outEl.querySelector('[data-layer="' + key + '"]');
        var inLayer = inEl.querySelector('[data-layer="' + key + '"]');
        var pxShift = dir === 1 ? -currentRatio : currentRatio;
        if (outLayer) {
          var startOutVw = (pxShift * dist * 0.45).toFixed(2);
          anims.push(outLayer.animate([
            { transform: 'translate3d(' + startOutVw + 'vw, 0, 0)', opacity: 1 },
            { transform: 'translate3d(' + (-dir * dist) + 'vw, 0, 0)', opacity: 0.86 }
          ], opts));
        }
        if (inLayer) {
          var startInVw = ((dir * dist) * (1 - currentRatio)).toFixed(2);
          anims.push(inLayer.animate([
            { transform: 'translate3d(' + startInVw + 'vw, 0, 0)', opacity: 0.94 },
            { transform: 'translate3d(0vw, 0, 0)', opacity: 1 }
          ], opts));
        }
      });

      activeAnimations = anims;
      wipeAnim.onfinish = function () {
        if (activeIndex !== toIdx) return;
        inEl.classList.add('is-active');
        inEl.classList.remove('is-incoming', 'is-outgoing');
        outEl.classList.remove('is-outgoing', 'is-active', 'is-incoming');
        cancelRunningAnimations();
        resetSlideStyles(outEl);
        resetSlideStyles(inEl);
        isAnimating = false;
      };
    }

    function cancelDragSnapBack(curIdx, peekIdx, dir, currentRatio) {
      var curEl = slideEls[curIdx];
      var peekEl = slideEls[peekIdx];
      if (prefersReduced || !peekEl || !peekEl.animate) {
        curEl.classList.add('is-active');
        curEl.classList.remove('is-outgoing', 'is-incoming');
        if (peekEl) {
          peekEl.classList.remove('is-incoming', 'is-outgoing', 'is-active');
          peekEl.setAttribute('aria-hidden', 'true');
          resetSlideStyles(peekEl);
        }
        resetSlideStyles(curEl);
        return;
      }

      isAnimating = true;
      var snapOpts = { duration: 380, easing: 'cubic-bezier(0.22, 1.12, 0.36, 1)', fill: 'both' };
      var sLeft = dir === 1 ? (100 * (1 - currentRatio)) : 0;
      var sRight = dir === -1 ? (100 * (1 - currentRatio)) : 0;
      var backStart = 'inset(0 ' + sRight.toFixed(2) + '% 0 ' + sLeft.toFixed(2) + '%)';
      var backEnd = dir === 1 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)';
      var snapAnim = peekEl.animate([{ clipPath: backStart }, { clipPath: backEnd }], snapOpts);
      var anims = [snapAnim];

      var depthMap = { headline: 7, person: 12, sharp: 24, blur: 40 };
      Object.keys(depthMap).forEach(function (key) {
        var curLayer = curEl.querySelector('[data-layer="' + key + '"]');
        if (curLayer && curLayer.style.transform) {
          anims.push(curLayer.animate([{ transform: curLayer.style.transform }, { transform: 'translate3d(0, 0, 0)' }], snapOpts));
        }
      });

      activeAnimations = anims;
      snapAnim.onfinish = function () {
        curEl.classList.add('is-active');
        curEl.classList.remove('is-outgoing', 'is-incoming');
        curEl.setAttribute('aria-hidden', 'false');
        peekEl.classList.remove('is-incoming', 'is-outgoing', 'is-active');
        peekEl.setAttribute('aria-hidden', 'true');
        cancelRunningAnimations();
        resetSlideStyles(curEl);
        resetSlideStyles(peekEl);
        isAnimating = false;
      };
    }

    heroEl.addEventListener('pointerdown', function (e) {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      if (e.target && e.target.closest('button, a, input, select, textarea, .hero-card, .bg-slate-950\\/80')) return;
      if (isAnimating) return;

      drag = {
        id: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        lastX: e.clientX,
        lastT: performance.now(),
        vx: 0,
        active: false,
        peekIdx: -1,
        dir: 0,
        ratio: 0
      };
      if (heroEl.setPointerCapture) {
        try { heroEl.setPointerCapture(e.pointerId); } catch (_) {}
      }
    });

    heroEl.addEventListener('pointermove', function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      var dx = e.clientX - drag.startX;
      var dy = e.clientY - drag.startY;
      var now = performance.now();
      var dt = Math.max(1, now - drag.lastT);
      drag.vx = (e.clientX - drag.lastX) / dt;
      drag.lastX = e.clientX;
      drag.lastT = now;

      if (!drag.active) {
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
        if (Math.abs(dy) > Math.abs(dx) * 1.1) {
          drag = null;
          return;
        }
        drag.active = true;
        heroEl.classList.add('is-dragging');
        scheduleAutoplay(INTERACTION_PAUSE_MS);
      }

      var dir = dx < 0 ? 1 : -1;
      var nextIdx = ((activeIndex + dir) % SLIDES.length + SLIDES.length) % SLIDES.length;
      if (drag.peekIdx !== nextIdx) {
        if (drag.peekIdx !== -1 && slideEls[drag.peekIdx]) {
          slideEls[drag.peekIdx].classList.remove('is-incoming', 'is-outgoing', 'is-active');
          slideEls[drag.peekIdx].setAttribute('aria-hidden', 'true');
          resetSlideStyles(slideEls[drag.peekIdx]);
        }
        drag.peekIdx = nextIdx;
        drag.dir = dir;
        slideEls[activeIndex].classList.add('is-outgoing');
        slideEls[nextIdx].classList.add('is-incoming');
        slideEls[nextIdx].setAttribute('aria-hidden', 'false');
      }

      var stageW = Math.max(320, heroEl.getBoundingClientRect().width);
      var ratio = Math.min(0.85, Math.max(0.01, Math.abs(dx) / (stageW * 0.65)));
      drag.ratio = ratio;

      var curEl = slideEls[activeIndex];
      var peekEl = slideEls[nextIdx];
      var leftPct = dir === 1 ? (100 * (1 - ratio)) : 0;
      var rightPct = dir === -1 ? (100 * (1 - ratio)) : 0;
      peekEl.style.clipPath = 'inset(0 ' + rightPct.toFixed(2) + '% 0 ' + leftPct.toFixed(2) + '%)';

      var layerRatios = { headline: 0.08, person: 0.14, sharp: 0.24, blur: 0.36 };
      Object.keys(layerRatios).forEach(function (k) {
        var r = layerRatios[k];
        var cl = curEl.querySelector('[data-layer="' + k + '"]');
        var pl = peekEl.querySelector('[data-layer="' + k + '"]');
        if (cl) cl.style.transform = 'translate3d(' + (dx * r * 0.45).toFixed(1) + 'px, 0, 0)';
        if (pl) pl.style.transform = 'translate3d(' + ((dir * 120 * (1 - ratio)) * r).toFixed(1) + 'px, 0, 0)';
      });
    });

    function endDrag(e) {
      if (!drag || (e.pointerId !== undefined && e.pointerId !== drag.id)) return;
      heroEl.classList.remove('is-dragging');
      var wasActive = drag.active;
      var peekIdx = drag.peekIdx;
      var dir = drag.dir;
      var ratio = drag.ratio;
      var vx = drag.vx;
      var dx = (e.clientX !== undefined ? e.clientX : drag.lastX) - drag.startX;
      drag = null;

      if (!wasActive || peekIdx === -1) return;
      scheduleAutoplay(INTERACTION_PAUSE_MS);
      var stageW = Math.max(320, heroEl.getBoundingClientRect().width);
      var shouldCommit = Math.abs(dx) > stageW * 0.22 || Math.abs(vx) > 0.35;
      if (shouldCommit) {
        finishDragCommit(activeIndex, peekIdx, dir, vx, stageW, ratio);
      } else {
        cancelDragSnapBack(activeIndex, peekIdx, dir, ratio);
      }
    }

    heroEl.addEventListener('pointerup', endDrag);
    heroEl.addEventListener('pointercancel', endDrag);

    window.addEventListener('keydown', function (e) {
      if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      if (document.querySelector('[data-modal-open="true"]')) return;
      if (e.key === 'ArrowRight') {
        goToSlide(activeIndex + 1, 1, true);
      } else if (e.key === 'ArrowLeft') {
        goToSlide(activeIndex - 1, -1, true);
      }
    });

    function syncLayout() {
      fitTitlesToScene();
      updateUnderline(activeIndex, true);
    }

    window.addEventListener('resize', syncLayout, { passive: true });
    window.addEventListener('giveback:lang-changed', function () {
      window.setTimeout(syncLayout, 40);
    });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(syncLayout);
    }

    updateChrome(0, true);
    fitTitlesToScene();
    scheduleAutoplay(AUTOPLAY_MS);
  }

  global.GiveBackBlendyHero = { init: initBlendyHero };
})(window);

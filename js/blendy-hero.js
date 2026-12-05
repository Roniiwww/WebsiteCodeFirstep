// Blendy-style 4-cause Volunteering Showcase Hero with Apple WWDC Spring Physics
(function (global) {
  'use strict';

  var ASSETS = global.GIVEBACK_HERO_ASSETS || {};
  var Spring = global.GiveBackSpring || {
    prefersReducedMotion: function () {
      return Boolean(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches);
    },
    project: function (v, d) {
      var dec = d === undefined ? 0.994 : d;
      return ((v / 1000) * dec) / (1 - dec);
    },
    rubberband: function (o, dim, c) {
      var k = c === undefined ? 0.55 : c;
      return (o * dim * k) / (dim + k * Math.abs(o));
    },
    createVelocityTracker: function () {
      return { add: function () {}, getVelocity: function () { return 0; }, reset: function () {} };
    },
    createSpring: function (opts) {
      var val = opts && typeof opts.value === 'number' ? opts.value : 0;
      return {
        setTarget: function (t, o) {
          val = t;
          if (opts && opts.onUpdate) opts.onUpdate(val, 0);
          var done = (o && o.onComplete) || (opts && opts.onComplete);
          if (done) done(val);
        },
        jumpTo: function (v) { val = v; if (opts && opts.onUpdate) opts.onUpdate(val, 0); },
        stop: function () { return { value: val, velocity: 0 }; },
        getValue: function () { return val; },
        getVelocity: function () { return 0; },
        getTarget: function () { return val; },
        isRunning: function () { return false; }
      };
    },
    haptic: function () {}
  };

  var AUTOPLAY_MS = 3800;
  var INTERACTION_PAUSE_MS = 6500;
  var LAYER_TRAVEL = { headline: 7, person: 12, sharp: 24, blur: 40 };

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

  function clamp(v, min, max) {
    return v < min ? min : v > max ? max : v;
  }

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
    var transition = null;
    var autoplayTimer = null;
    var reducedFadeTimer = null;

    if (underlineEl) {
      underlineEl.style.transition = 'none';
    }

    function applyUnderline() {
      if (!underlineEl) return;
      underlineEl.style.width = Math.max(0, underlineW.getValue()).toFixed(2) + 'px';
      underlineEl.style.transform = 'translate3d(' + underlineX.getValue().toFixed(2) + 'px, 0, 0)';
    }

    var underlineX = Spring.createSpring({
      value: 0,
      damping: 1.0,
      response: 0.30,
      precision: 0.2,
      velocityPrecision: 1,
      onUpdate: applyUnderline
    });

    var underlineW = Spring.createSpring({
      value: 40,
      damping: 1.0,
      response: 0.30,
      precision: 0.2,
      velocityPrecision: 1,
      onUpdate: applyUnderline
    });

    function getTabMetrics(index) {
      var btn = tabButtons[index];
      if (!btn || !tabsNav) return { left: 0, width: 40 };
      var navRect = tabsNav.getBoundingClientRect();
      var btnRect = btn.getBoundingClientRect();
      return {
        left: btnRect.left - navRect.left,
        width: btnRect.width
      };
    }

    function animateUnderlineTo(index, instant) {
      if (!underlineEl) return;
      var m = getTabMetrics(index);
      if (instant || prefersReduced) {
        underlineX.jumpTo(m.left);
        underlineW.jumpTo(m.width);
      } else {
        underlineX.setTarget(m.left, { damping: 1.0, response: 0.30 });
        underlineW.setTarget(m.width, { damping: 1.0, response: 0.30 });
      }
    }

    function hintUnderline(fromIdx, toIdx, ratio) {
      if (!underlineEl) return;
      var t = clamp(ratio, 0, 1);
      var a = getTabMetrics(fromIdx);
      var b = getTabMetrics(toIdx);
      underlineX.jumpTo(a.left + (b.left - a.left) * t);
      underlineW.jumpTo(a.width + (b.width - a.width) * t);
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
      animateUnderlineTo(index, instantUnderline);

      if (findLink) {
        findLink.href = '/opportunities.html?cause=' + encodeURIComponent(slide.exploreCause);
        findLink.setAttribute('aria-label', 'Find ' + slide.name + ' volunteer opportunities');
      }
      if (liveStatus) {
        liveStatus.textContent = slide.name + ' volunteering slide active';
      }
    }

    function resetSlideStyles(el) {
      el.style.clipPath = '';
      el.style.opacity = '';
      el.style.transition = '';
      var layers = el.querySelectorAll('[data-layer]');
      for (var i = 0; i < layers.length; i++) {
        layers[i].style.transform = '';
        layers[i].style.opacity = '';
      }
    }

    function prepareSlidePair(fromIdx, toIdx) {
      slideEls.forEach(function (el, i) {
        el.classList.remove('is-active', 'is-incoming', 'is-outgoing');
        if (i === fromIdx) {
          el.classList.add('is-outgoing');
          el.setAttribute('aria-hidden', 'true');
        } else if (i === toIdx) {
          el.classList.add('is-incoming');
          el.setAttribute('aria-hidden', 'false');
        } else {
          el.setAttribute('aria-hidden', 'true');
          resetSlideStyles(el);
        }
      });
    }

    function applyTransitionFrame(fromIdx, toIdx, dir, rawProgress) {
      var outEl = slideEls[fromIdx];
      var inEl = slideEls[toIdx];
      if (!outEl || !inEl) return;

      var clipP = clamp(rawProgress, 0, 1);
      var leftPct = dir === 1 ? 100 * (1 - clipP) : 0;
      var rightPct = dir === -1 ? 100 * (1 - clipP) : 0;
      inEl.style.clipPath = 'inset(0 ' + rightPct.toFixed(2) + '% 0 ' + leftPct.toFixed(2) + '%)';
      inEl.style.opacity = (0.90 + 0.10 * clipP).toFixed(3);
      outEl.style.opacity = (1 - 0.14 * clipP).toFixed(3);

      var keys = Object.keys(LAYER_TRAVEL);
      for (var i = 0; i < keys.length; i++) {
        var key = keys[i];
        var dist = LAYER_TRAVEL[key];
        var outLayer = outEl.querySelector('[data-layer="' + key + '"]');
        var inLayer = inEl.querySelector('[data-layer="' + key + '"]');
        var isPerson = key === 'person';

        if (outLayer) {
          var outX = (-dir * dist * rawProgress).toFixed(3);
          var outScale = isPerson ? ' scale(' + (1 - 0.015 * clipP).toFixed(4) + ')' : '';
          outLayer.style.transform = 'translate3d(' + outX + 'vw, 0, 0)' + outScale;
          outLayer.style.opacity = (1 - 0.12 * clipP).toFixed(3);
        }
        if (inLayer) {
          var inX = (dir * dist * (1 - rawProgress)).toFixed(3);
          var inScale = isPerson ? ' scale(' + (0.97 + 0.03 * clipP).toFixed(4) + ')' : '';
          inLayer.style.transform = 'translate3d(' + inX + 'vw, 0, 0)' + inScale;
          inLayer.style.opacity = (0.90 + 0.10 * clipP).toFixed(3);
        }
      }
    }

    function settleTransition(finalIdx) {
      if (transition && transition.spring) {
        transition.spring.stop();
      }
      transition = null;
      activeIndex = finalIdx;
      slideEls.forEach(function (el, i) {
        el.classList.remove('is-incoming', 'is-outgoing', 'is-active');
        resetSlideStyles(el);
        if (i === finalIdx) {
          el.classList.add('is-active');
          el.setAttribute('aria-hidden', 'false');
        } else {
          el.setAttribute('aria-hidden', 'true');
        }
      });
    }

    function startSlideSpring(fromIdx, toIdx, dir, startProgress, targetProgress, options) {
      var opts = options || {};
      prepareSlidePair(fromIdx, toIdx);

      var state = {
        fromIdx: fromIdx,
        toIdx: toIdx,
        dir: dir,
        progress: startProgress,
        spring: null
      };

      var spring = Spring.createSpring({
        value: startProgress,
        damping: opts.damping !== undefined ? opts.damping : 1.0,
        response: opts.response !== undefined ? opts.response : 0.44,
        precision: 0.001,
        velocityPrecision: 0.005,
        onUpdate: function (val) {
          state.progress = val;
          applyTransitionFrame(state.fromIdx, state.toIdx, state.dir, val);
        },
        onComplete: function (val) {
          var settledIdx = val >= 0.5 ? state.toIdx : state.fromIdx;
          settleTransition(settledIdx);
        }
      });

      state.spring = spring;
      transition = state;
      applyTransitionFrame(fromIdx, toIdx, dir, startProgress);
      spring.setTarget(targetProgress, {
        velocity: opts.velocity,
        damping: opts.damping !== undefined ? opts.damping : 1.0,
        response: opts.response !== undefined ? opts.response : 0.44
      });
    }

    function goToSlide(targetIndex, dir, fromUser) {
      var count = SLIDES.length;
      var nextIndex = ((targetIndex % count) + count) % count;
      if (fromUser) scheduleAutoplay(INTERACTION_PAUSE_MS);

      if (prefersReduced) {
        if (nextIndex === activeIndex && !transition) return;
        if (reducedFadeTimer) {
          window.clearTimeout(reducedFadeTimer);
          reducedFadeTimer = null;
        }
        if (transition) {
          settleTransition(activeIndex);
        }
        var outEl = slideEls[activeIndex];
        var inEl = slideEls[nextIndex];
        activeIndex = nextIndex;
        updateChrome(nextIndex, true);

        slideEls.forEach(function (el, i) {
          if (i !== activeIndex && el !== outEl) {
            el.classList.remove('is-active', 'is-incoming', 'is-outgoing');
            el.setAttribute('aria-hidden', 'true');
            resetSlideStyles(el);
          }
        });

        outEl.classList.remove('is-active', 'is-incoming');
        outEl.classList.add('is-outgoing');
        outEl.setAttribute('aria-hidden', 'true');
        inEl.classList.remove('is-outgoing', 'is-active');
        inEl.classList.add('is-incoming');
        inEl.setAttribute('aria-hidden', 'false');
        inEl.style.clipPath = 'none';
        inEl.style.opacity = '0';
        inEl.style.transition = 'opacity 180ms ease';
        outEl.style.transition = 'opacity 180ms ease';
        void inEl.offsetWidth;
        inEl.style.opacity = '1';
        outEl.style.opacity = '0';

        reducedFadeTimer = window.setTimeout(function () {
          reducedFadeTimer = null;
          settleTransition(nextIndex);
        }, 190);
        return;
      }

      if (transition) {
        // Already heading to this target
        if (nextIndex === transition.toIdx && transition.spring.getTarget() === 1) {
          return;
        }
        // Mid-flight reversal back to origin slide: blend velocity seamlessly
        if (nextIndex === transition.fromIdx) {
          activeIndex = nextIndex;
          updateChrome(nextIndex, false);
          transition.spring.setTarget(0, {
            damping: 1.0,
            response: 0.36,
            onComplete: function () {
              settleTransition(transition ? transition.fromIdx : nextIndex);
            }
          });
          return;
        }
        // Jumping to a 3rd slide: promote whichever is visibly dominant
        var dominant = transition.progress >= 0.5 ? transition.toIdx : transition.fromIdx;
        settleTransition(dominant);
      }

      if (nextIndex === activeIndex) return;
      var direction = dir >= 0 ? 1 : -1;
      var fromIdx = activeIndex;
      activeIndex = nextIndex;
      updateChrome(nextIndex, false);
      startSlideSpring(fromIdx, nextIndex, direction, 0, 1, {
        damping: 1.0,
        response: 0.44
      });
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
        var dir = target >= activeIndex ? 1 : -1;
        goToSlide(target, dir, true);
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener('click', function () { goToSlide(activeIndex - 1, -1, true); });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () { goToSlide(activeIndex + 1, 1, true); });
    }

    // Interruptible 1:1 Pointer Events drag/swipe with rolling velocity & momentum projection
    var drag = null;

    heroEl.addEventListener('pointerdown', function (e) {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      if (e.target && e.target.closest('button, a, input, select, textarea, .hero-card, .bg-slate-950\\/80')) return;

      var capturedTransition = null;
      if (transition) {
        transition.spring.stop();
        capturedTransition = {
          fromIdx: transition.fromIdx,
          toIdx: transition.toIdx,
          dir: transition.dir,
          progress: transition.progress
        };
        transition = null;
      }

      var tracker = Spring.createVelocityTracker(100);
      tracker.add(e.clientX, performance.now());

      drag = {
        id: e.pointerId,
        pointerType: e.pointerType,
        startX: e.clientX,
        startY: e.clientY,
        tracker: tracker,
        active: false,
        baseIdx: capturedTransition ? capturedTransition.fromIdx : activeIndex,
        fromIdx: capturedTransition ? capturedTransition.fromIdx : activeIndex,
        toIdx: capturedTransition ? capturedTransition.toIdx : -1,
        dir: capturedTransition ? capturedTransition.dir : 0,
        startProgress: capturedTransition ? capturedTransition.progress : 0,
        progress: capturedTransition ? capturedTransition.progress : 0,
        capturedTransition: capturedTransition
      };

      if (heroEl.setPointerCapture) {
        try { heroEl.setPointerCapture(e.pointerId); } catch (_) {}
      }
    });

    heroEl.addEventListener('pointermove', function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      var dx = e.clientX - drag.startX;
      var dy = e.clientY - drag.startY;
      drag.tracker.add(e.clientX, performance.now());

      if (!drag.active) {
        if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
        if (Math.abs(dy) > Math.abs(dx) * 1.1) {
          var aborted = drag.capturedTransition;
          drag = null;
          if (aborted) {
            var resumeTo = aborted.progress >= 0.5 ? 1 : 0;
            updateChrome(resumeTo === 1 ? aborted.toIdx : aborted.fromIdx, false);
            startSlideSpring(aborted.fromIdx, aborted.toIdx, aborted.dir, aborted.progress, resumeTo, {
              damping: 1.0,
              response: 0.38
            });
          }
          return;
        }
        drag.active = true;
        heroEl.classList.add('is-dragging');
        scheduleAutoplay(INTERACTION_PAUSE_MS);
      }

      var count = SLIDES.length;
      var dragSpan = Math.max(240, heroEl.getBoundingClientRect().width * 0.65);
      var effectiveDx = drag.capturedTransition
        ? (-drag.capturedTransition.dir * drag.startProgress * dragSpan) + dx
        : dx;

      var dir = effectiveDx < 0 ? 1 : -1;
      var nextIdx = ((drag.baseIdx + dir) % count + count) % count;

      if (drag.toIdx !== nextIdx || drag.dir !== dir) {
        drag.fromIdx = drag.baseIdx;
        drag.toIdx = nextIdx;
        drag.dir = dir;
        prepareSlidePair(drag.fromIdx, drag.toIdx);
      }

      var rawProgress = Math.abs(effectiveDx) / dragSpan;
      var progress = rawProgress > 1
        ? 1 + Spring.rubberband(rawProgress - 1, 0.35, 0.55)
        : rawProgress;
      drag.progress = progress;

      applyTransitionFrame(drag.fromIdx, drag.toIdx, drag.dir, progress);
      hintUnderline(drag.fromIdx, drag.toIdx, clamp(progress, 0, 1));
    });

    function endDrag(e) {
      if (!drag || (e.pointerId !== undefined && e.pointerId !== drag.id)) return;
      heroEl.classList.remove('is-dragging');
      var curDrag = drag;
      drag = null;

      if (!curDrag.active) {
        if (curDrag.capturedTransition) {
          var ct = curDrag.capturedTransition;
          var targetVal = ct.progress >= 0.5 ? 1 : 0;
          var targetIdx = targetVal === 1 ? ct.toIdx : ct.fromIdx;
          activeIndex = targetIdx;
          updateChrome(targetIdx, false);
          startSlideSpring(ct.fromIdx, ct.toIdx, ct.dir, ct.progress, targetVal, {
            damping: 1.0,
            response: 0.36
          });
        }
        return;
      }

      if (curDrag.toIdx === -1) return;
      scheduleAutoplay(INTERACTION_PAUSE_MS);

      var dragSpan = Math.max(240, heroEl.getBoundingClientRect().width * 0.65);
      var vx = curDrag.tracker.getVelocity();
      var signedV = -curDrag.dir * vx; // positive = moving toward toIdx
      var curPx = curDrag.progress * dragSpan;
      var projectedPx = curPx + Spring.project(signedV, 0.994);
      var shouldCommit = projectedPx >= dragSpan * 0.42 || (signedV > 450 && curDrag.progress > 0.04);

      var target = shouldCommit ? 1 : 0;
      var destIdx = shouldCommit ? curDrag.toIdx : curDrag.fromIdx;
      var normVelocity = signedV / dragSpan;
      var isFlick = Math.abs(signedV) > 220;

      activeIndex = destIdx;
      updateChrome(destIdx, false);
      if (shouldCommit && curDrag.pointerType === 'touch') {
        Spring.haptic(8);
      }

      startSlideSpring(curDrag.fromIdx, curDrag.toIdx, curDrag.dir, curDrag.progress, target, {
        velocity: normVelocity,
        damping: isFlick ? 0.86 : 1.0,
        response: 0.38
      });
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
      animateUnderlineTo(activeIndex, true);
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

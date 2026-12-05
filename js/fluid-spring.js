// Apple WWDC Designing Fluid Interfaces physics & accessibility helpers for GiveBack
(function (global) {
  'use strict';

  function nowMs() {
    if (typeof performance !== 'undefined' && typeof performance.now === 'function') {
      return performance.now();
    }
    return Date.now();
  }

  function prefersReducedMotion() {
    try {
      return Boolean(
        global.matchMedia &&
        global.matchMedia('(prefers-reduced-motion: reduce)').matches
      );
    } catch (_) {
      return false;
    }
  }

  /**
   * Apple exponential-decay momentum projection (Designing Fluid Interfaces, WWDC 2018).
   * @param {number} initialVelocityPxPerSec Release velocity in px/s (or units/s).
   * @param {number} [decelerationRate=0.998] Decay factor per ms (0.998 normal, 0.994 snappy).
   * @returns {number} Projected travel distance from release point.
   */
  function project(initialVelocityPxPerSec, decelerationRate) {
    var d = decelerationRate === undefined ? 0.998 : decelerationRate;
    if (d <= 0 || d >= 1 || !Number.isFinite(initialVelocityPxPerSec)) return 0;
    return ((initialVelocityPxPerSec / 1000) * d) / (1 - d);
  }

  /**
   * Apple progressive boundary resistance (rubber-banding).
   * @param {number} overshoot Signed distance past the boundary.
   * @param {number} dimension Reference dimension along the axis.
   * @param {number} [constant=0.55] Resistance constant.
   * @returns {number} Damped offset past the boundary.
   */
  function rubberband(overshoot, dimension, constant) {
    var c = constant === undefined ? 0.55 : constant;
    var dim = Math.max(1, Math.abs(dimension || 0));
    if (!Number.isFinite(overshoot) || overshoot === 0) return 0;
    return (overshoot * dim * c) / (dim + c * Math.abs(overshoot));
  }

  /**
   * Rolling-window velocity tracker returning units/sec.
   * @param {number} [windowMs=100] Rolling sample window in milliseconds.
   */
  function createVelocityTracker(windowMs) {
    var maxWindow = windowMs === undefined ? 100 : Math.max(16, windowMs);
    var samples = [];

    function prune(t) {
      var cutoff = t - maxWindow;
      while (samples.length > 2 && samples[0].time < cutoff) {
        samples.shift();
      }
    }

    function add(value, time) {
      var t = time === undefined ? nowMs() : time;
      samples.push({ value: value, time: t });
      prune(t);
    }

    function getVelocity(currentTime) {
      var t = currentTime === undefined ? nowMs() : currentTime;
      prune(t);
      if (samples.length < 2) return 0;
      var latest = samples[samples.length - 1];
      if (t - latest.time > 90) return 0;
      var oldest = samples[0];
      var dtMs = latest.time - oldest.time;
      if (dtMs < 4) return 0;
      return ((latest.value - oldest.value) / dtMs) * 1000;
    }

    function reset() {
      samples.length = 0;
    }

    return {
      add: add,
      getVelocity: getVelocity,
      reset: reset
    };
  }

  /**
   * Interruptible, velocity-preserving 1D spring parameterized by Apple's (damping, response).
   * @param {Object} [opts]
   */
  function createSpring(opts) {
    var options = opts || {};
    var value = typeof options.value === 'number' ? options.value : 0;
    var target = typeof options.target === 'number' ? options.target : value;
    var velocity = typeof options.velocity === 'number' ? options.velocity : 0;
    var damping = typeof options.damping === 'number' ? options.damping : 1.0;
    var response = typeof options.response === 'number' ? options.response : 0.35;
    var precision = typeof options.precision === 'number' ? options.precision : 0.001;
    var velocityPrecision = typeof options.velocityPrecision === 'number' ? options.velocityPrecision : 0.005;
    var onUpdate = typeof options.onUpdate === 'function' ? options.onUpdate : null;
    var onComplete = typeof options.onComplete === 'function' ? options.onComplete : null;

    var rafId = null;
    var lastTime = 0;
    var running = false;
    var SUB_STEP = 1 / 240;

    function computeConstants() {
      var r = Math.max(0.05, response);
      var omega = (2 * Math.PI) / r;
      return {
        stiffness: omega * omega,
        dampingCoeff: 2 * Math.max(0.05, damping) * omega
      };
    }

    function cancelLoop() {
      if (rafId !== null && typeof cancelAnimationFrame === 'function') {
        cancelAnimationFrame(rafId);
      }
      rafId = null;
      running = false;
    }

    function stepPhysics(dtSec) {
      var clampedDt = Math.min(0.05, Math.max(0, dtSec));
      if (clampedDt <= 0) return false;

      var c = computeConstants();
      var remaining = clampedDt;

      while (remaining > 0) {
        var h = remaining > SUB_STEP ? SUB_STEP : remaining;
        var disp = value - target;
        var accel = -c.stiffness * disp - c.dampingCoeff * velocity;
        velocity += accel * h;
        value += velocity * h;
        remaining -= h;
      }

      var settled =
        Math.abs(value - target) <= precision &&
        Math.abs(velocity) <= velocityPrecision;

      if (settled) {
        value = target;
        velocity = 0;
      }

      return settled;
    }

    function tick(timestamp) {
      if (!running) return;
      var dtSec = lastTime ? (timestamp - lastTime) / 1000 : SUB_STEP;
      lastTime = timestamp;

      var settled = stepPhysics(dtSec);
      if (onUpdate) onUpdate(value, velocity);

      if (settled) {
        cancelLoop();
        var doneCb = onComplete;
        if (doneCb) doneCb(value);
        return;
      }

      if (typeof requestAnimationFrame === 'function') {
        rafId = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    }

    function startLoop() {
      if (running) return;
      if (typeof requestAnimationFrame !== 'function') return;
      running = true;
      lastTime = nowMs();
      rafId = requestAnimationFrame(tick);
    }

    function setTarget(nextTarget, overrideOpts) {
      target = nextTarget;
      if (overrideOpts) {
        if (typeof overrideOpts.velocity === 'number' && Number.isFinite(overrideOpts.velocity)) {
          velocity = overrideOpts.velocity;
        }
        if (typeof overrideOpts.damping === 'number') {
          damping = overrideOpts.damping;
        }
        if (typeof overrideOpts.response === 'number') {
          response = overrideOpts.response;
        }
        if (overrideOpts.onComplete !== undefined) {
          onComplete = typeof overrideOpts.onComplete === 'function' ? overrideOpts.onComplete : null;
        }
      }

      if (
        Math.abs(value - target) <= precision &&
        Math.abs(velocity) <= velocityPrecision
      ) {
        cancelLoop();
        value = target;
        velocity = 0;
        if (onUpdate) onUpdate(value, velocity);
        if (onComplete) onComplete(value);
        return;
      }

      startLoop();
    }

    function jumpTo(nextValue) {
      cancelLoop();
      value = nextValue;
      target = nextValue;
      velocity = 0;
      if (onUpdate) onUpdate(value, velocity);
    }

    function stop() {
      cancelLoop();
      return { value: value, velocity: velocity };
    }

    function step(dtSec) {
      var settled = stepPhysics(dtSec);
      if (onUpdate) onUpdate(value, velocity);
      if (settled && onComplete) onComplete(value);
      return settled;
    }

    return {
      setTarget: setTarget,
      jumpTo: jumpTo,
      stop: stop,
      step: step,
      getValue: function () { return value; },
      getVelocity: function () { return velocity; },
      getTarget: function () { return target; },
      isRunning: function () { return running; }
    };
  }

  /**
   * Subtle harmonized tactile feedback on meaningful commits when supported.
   * @param {number|number[]} [ms=10]
   */
  function haptic(ms) {
    if (prefersReducedMotion()) return;
    try {
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        navigator.vibrate(ms === undefined ? 10 : ms);
      }
    } catch (_) {}
  }

  global.GiveBackSpring = {
    prefersReducedMotion: prefersReducedMotion,
    project: project,
    rubberband: rubberband,
    createVelocityTracker: createVelocityTracker,
    createSpring: createSpring,
    haptic: haptic
  };
})(typeof window !== 'undefined' ? window : globalThis);

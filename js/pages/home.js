// Home page controller (Blendy hero showcase, 10 Causes, Urgent needs, Google Map explorer)
(function (global) {
  'use strict';

  var Data = global.GiveBackData;
  var Store = global.GiveBackStore;
  var UI = global.GiveBackUI;
  var Icons = global.GiveBackIcons;
  var esc = Store.escHtml;

  function hydrateInlineIcons() {
    document.querySelectorAll('[data-icon]').forEach(function (el) {
      if (el.getAttribute('data-icon-done') === '1') return;
      var name = el.getAttribute('data-icon');
      var cls = el.getAttribute('data-icon-class') || 'w-4 h-4';
      el.outerHTML = Icons.icon(name, cls);
    });
  }

  function renderCauses() {
    var root = document.getElementById('gb-home-causes');
    if (!root) return;
    var opps = Store.getOpportunities();
    root.innerHTML = Data.CAUSE_CATEGORIES.map(function (cat) {
      var count = opps.filter(function (o) { return o.cause === cat.name; }).length;
      return (
        '<a href="' + UI.pageUrl('explore', { cause: cat.name }) + '" class="group bg-white p-5 rounded-2xl border border-slate-200 hover:border-blue-300 shadow-xs hover:shadow-md transition flex flex-col justify-between gap-3">' +
          '<div class="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center transition">' +
            Icons.icon(cat.icon || 'heart-handshake', 'w-5 h-5') +
          '</div>' +
          '<div>' +
            '<h3 class="font-bold text-xs sm:text-sm text-slate-900 group-hover:text-blue-700 transition leading-snug">' + esc(cat.name) + '</h3>' +
            '<p class="text-[11px] text-slate-500 mt-1">' + count + ' active listings</p>' +
          '</div>' +
        '</a>'
      );
    }).join('');
  }

  function renderUrgent() {
    var root = document.getElementById('gb-home-urgent');
    if (!root) return;
    var opps = Store.getOpportunities();
    var urgent = opps.filter(function (o) { return o.isUrgent; });
    var pick = (urgent.length >= 3 ? urgent : opps).slice(0, 6);
    root.innerHTML = pick.map(UI.renderOpportunityCard).join('');
  }

  function syncAccountCta() {
    var cta = document.getElementById('gb-home-cta-account');
    if (!cta) return;
    var user = Store.getUser();
    if (user) {
      cta.href = '/dashboard.html';
      var span = cta.querySelector('span');
      if (span) span.textContent = 'Open My Dashboard';
    } else {
      cta.href = '/signup.html';
      var span2 = cta.querySelector('span');
      if (span2) span2.textContent = 'Create Free Account';
    }
  }

  function initHome() {
    hydrateInlineIcons();
    if (global.GiveBackBlendyHero && typeof global.GiveBackBlendyHero.init === 'function') {
      global.GiveBackBlendyHero.init();
    }

    var searchForm = document.getElementById('gb-hero-search-form');
    var searchInput = document.getElementById('gb-hero-search-input');
    if (searchForm) {
      searchForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var q = searchInput ? searchInput.value.trim() : '';
        window.location.href = UI.pageUrl('explore', q ? { q: q } : null);
      });
    }

    renderCauses();
    renderUrgent();
    syncAccountCta();

    if (global.GiveBackMap && typeof global.GiveBackMap.mount === 'function') {
      global.GiveBackMap.mount('gb-home-map', {
        initialCity: 'Worldwide',
        onSelect: function (opp) {
          window.location.href = UI.pageUrl('detail', { id: opp.id });
        },
        onApply: function (opp) {
          UI.openApplyModal(opp);
        }
      });
    }

    window.addEventListener('giveback:opportunities-changed', function () {
      renderCauses();
      renderUrgent();
    });
    window.addEventListener('giveback:saved-changed', renderUrgent);
    window.addEventListener('giveback:auth-changed', syncAccountCta);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHome);
  } else {
    initHome();
  }
})(window);

// Home page controller (Blendy hero showcase, 10 Causes counts, Urgent needs, Google Map explorer)
(function (global) {
  'use strict';

  var Store = global.GiveBackStore;
  var UI = global.GiveBackUI;

  function updateCauseCounts() {
    var opps = Store.getOpportunities();
    var countElements = document.querySelectorAll('[data-cause-count]');
    countElements.forEach(function (el) {
      var causeName = el.getAttribute('data-cause-count');
      var count = opps.filter(function (o) {
        return o.cause === causeName;
      }).length;
      el.textContent = count + ' active listings';
    });
  }

  function renderUrgent() {
    var root = document.getElementById('gb-home-urgent');
    if (!root) return;
    var opps = Store.getOpportunities();
    var urgent = opps.filter(function (o) {
      return o.isUrgent;
    });
    var pick = (urgent.length >= 3 ? urgent : opps).slice(0, 6);
    root.innerHTML = pick.map(UI.renderOpportunityCard).join('');
  }

  function syncAccountCta() {
    var cta = document.getElementById('gb-home-cta-account');
    if (!cta) return;
    var user = Store.getUser();
    var label = cta.querySelector('span');
    if (user) {
      cta.href = '/dashboard.html';
      if (label) label.textContent = 'Open My Dashboard';
    } else {
      cta.href = '/signup.html';
      if (label) label.textContent = 'Create Free Account';
    }
  }

  function initHome() {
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

    updateCauseCounts();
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
      updateCauseCounts();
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

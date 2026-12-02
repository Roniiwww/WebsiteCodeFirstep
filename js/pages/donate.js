// Donate page controller — Select Charity Partner only (International Red Cross, FEBA, UNICEF Europe)
(function (global) {
  'use strict';

  var Store = global.GiveBackStore;
  var Icons = global.GiveBackIcons;
  var esc = Store.escHtml;

  var CHARITY_PARTNERS = [
    {
      id: 'international-red-cross',
      name: 'International Red Cross',
      subtitle: 'ICRC Global Humanitarian Relief',
      logo: '/logos/international-red-cross.svg',
      donateUrl: 'https://www.icrc.org/en/donate',
      badge: 'Emergency & Conflict Aid'
    },
    {
      id: 'feba',
      name: 'FEBA',
      subtitle: 'European Food Banks Federation',
      logo: '/logos/feba.svg',
      donateUrl: 'https://donate.eurofoodbank.org/',
      badge: 'Food Security Across Europe'
    },
    {
      id: 'unicef-europe',
      name: 'UNICEF Europe',
      subtitle: 'Children Relief & Education Programs',
      logo: '/logos/unicef-europe.svg',
      donateUrl: 'https://www.unicef.ie/donate/',
      badge: 'Child Protection & Relief'
    }
  ];

  var selectedId = 'international-red-cross';

  function renderPartners() {
    var listEl = document.getElementById('gb-donate-partners');
    var selectedEl = document.getElementById('gb-donate-selected');
    var ctaBtn = document.getElementById('gb-donate-cta');
    if (!listEl || !selectedEl || !ctaBtn) return;

    listEl.innerHTML = CHARITY_PARTNERS.map(function (p) {
      var active = p.id === selectedId;
      return (
        '<button type="button" data-partner-id="' + esc(p.id) + '" class="text-left p-4 rounded-2xl border-2 transition flex flex-col justify-between gap-3 ' +
          (active ? 'border-rose-500 bg-rose-50/60 shadow-sm' : 'border-slate-200 bg-white hover:border-slate-300') + '">' +
          '<div class="flex items-start justify-between gap-2">' +
            '<img src="' + esc(p.logo) + '" alt="' + esc(p.name) + '" class="h-10 w-auto object-contain" />' +
            (active
              ? '<span class="w-5 h-5 rounded-full bg-rose-600 text-white flex items-center justify-center shrink-0">' + Icons.icon('check', 'w-3.5 h-3.5') + '</span>'
              : '<span class="w-5 h-5 rounded-full border-2 border-slate-200 shrink-0"></span>') +
          '</div>' +
          '<div>' +
            '<div class="font-extrabold text-sm text-slate-900">' + esc(p.name) + '</div>' +
            '<div class="text-[11px] text-slate-500 mt-0.5">' + esc(p.subtitle) + '</div>' +
          '</div>' +
        '</button>'
      );
    }).join('');

    var partner = CHARITY_PARTNERS.find(function (p) { return p.id === selectedId; }) || CHARITY_PARTNERS[0];
    selectedEl.innerHTML =
      '<div class="flex items-center gap-3">' +
        '<img src="' + esc(partner.logo) + '" alt="' + esc(partner.name) + '" class="h-10 w-auto object-contain shrink-0" />' +
        '<div>' +
          '<div class="text-xs text-slate-500 font-semibold">Selected Partner</div>' +
          '<div class="text-sm font-extrabold text-slate-900">' + esc(partner.name) + '</div>' +
          '<div class="text-[11px] text-slate-500">' + esc(partner.badge) + '</div>' +
        '</div>' +
      '</div>' +
      '<span class="text-[11px] font-bold text-rose-700 bg-rose-50 border border-rose-200 px-3 py-1 rounded-full self-start sm:self-center">External Official Site</span>';

    ctaBtn.innerHTML = '<span>Donate Now via ' + esc(partner.name) + '</span>' + Icons.icon('external-link', 'w-4 h-4');
    ctaBtn.onclick = function () {
      window.open(partner.donateUrl, '_blank', 'noopener,noreferrer');
    };
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.addEventListener('click', function (e) {
      var card = e.target && e.target.closest('[data-partner-id]');
      if (card) {
        selectedId = card.getAttribute('data-partner-id');
        renderPartners();
      }
    });
    renderPartners();
  });
})(window);

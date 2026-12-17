// Shared Navbar, Footer, Modals (Auth, Apply, Cookie Consent), and OpportunityCard renderer
(function (global) {
  'use strict';

  var Store = global.GiveBackStore;
  var I18n = global.GiveBackI18n;
  var Icons = global.GiveBackIcons;
  var esc = Store.escHtml;

  var COOKIE_KEY = 'giveback_cookie_consent_v1';

  var PAGE_TO_HREF = {
    home: '/index.html',
    about: '/about.html',
    explore: '/opportunities.html',
    detail: '/opportunity-detail.html',
    request: '/request-help.html',
    dashboard: '/dashboard.html',
    store: '/store.html',
    donate: '/donate.html',
    contact: '/contact.html',
    'how-it-works': '/how-it-works.html',
    stories: '/stories.html',
    signup: '/signup.html',
    legal: '/legal.html'
  };

  function getActivePageKey() {
    if (document.body && document.body.dataset && document.body.dataset.page) {
      return document.body.dataset.page;
    }
    var file = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    var map = {
      'index.html': 'home',
      '': 'home',
      'about.html': 'about',
      'opportunities.html': 'explore',
      'opportunity-detail.html': 'detail',
      'request-help.html': 'request',
      'dashboard.html': 'dashboard',
      'store.html': 'store',
      'donate.html': 'donate',
      'contact.html': 'contact',
      'how-it-works.html': 'how-it-works',
      'stories.html': 'stories',
      'signup.html': 'signup',
      'legal.html': 'legal'
    };
    return map[file] || 'home';
  }

  function pageUrl(pageKey, params) {
    var base = PAGE_TO_HREF[pageKey] || '/index.html';
    if (!params) return base;
    var qs = new URLSearchParams();
    Object.keys(params).forEach(function (k) {
      if (params[k] !== undefined && params[k] !== null && params[k] !== '') {
        qs.set(k, String(params[k]));
      }
    });
    var s = qs.toString();
    return s ? base + '?' + s : base;
  }

  // --- Shared OpportunityCard HTML ---
  function renderOpportunityCard(opp) {
    var savedIds = Store.getSavedIds();
    var isSaved = savedIds.indexOf(opp.id) !== -1;
    var fillPct = Math.min(100, Math.round((opp.spotsFilled / Math.max(1, opp.spotsNeeded)) * 100));
    var detailHref = pageUrl('detail', { id: opp.id });

    var badgesHtml = '';
    if (opp.isUrgent) {
      badgesHtml +=
        '<span class="flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-coral-500 text-white shadow-md animate-pulse">' +
        Icons.icon('flame', 'w-3.5 h-3.5') +
        '<span>Urgent Need</span></span>';
    }
    if (opp.isDirectRequest || opp.organizerType === 'Individual in Need') {
      badgesHtml +=
        '<span class="flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-500 text-white shadow-md">' +
        '<span>Citizen Request</span></span>';
    }
    badgesHtml +=
      '<span class="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/90 backdrop-blur-md text-slate-800 shadow">' +
      esc(opp.cause) +
      '</span>';

    var avatarHtml = opp.organizationLogo
      ? '<img src="' + esc(opp.organizationLogo) + '" alt="' + esc(opp.organization) + '" class="w-7 h-7 rounded-full border-2 border-white object-cover" />'
      : '<div class="w-7 h-7 rounded-full bg-brand-500 text-white text-xs font-bold flex items-center justify-center border-2 border-white">' +
        esc(opp.organization.charAt(0)) +
        '</div>';

    var locHtml =
      opp.locationType === 'remote'
        ? Icons.icon('globe', 'w-3.5 h-3.5 text-blue-500 shrink-0') + '<span class="font-medium text-blue-700">100% Remote</span>'
        : Icons.icon('map-pin', 'w-3.5 h-3.5 text-emerald-600 shrink-0') +
          '<span class="truncate">' + esc(opp.city + ', ' + opp.state) + '</span>';

    var skillsHtml = (opp.skillsNeeded || [])
      .slice(0, 3)
      .map(function (s) {
        return '<span class="text-[10px] font-medium bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md">' + esc(s) + '</span>';
      })
      .join('');
    if ((opp.skillsNeeded || []).length > 3) {
      skillsHtml += '<span class="text-[10px] text-slate-400 font-medium px-1">+' + (opp.skillsNeeded.length - 3) + ' more</span>';
    }

    return (
      '<article class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group hover:-translate-y-1">' +
        '<div class="relative h-44 overflow-hidden bg-slate-100">' +
          '<img src="' + esc(opp.bannerImage) + '" alt="' + esc(opp.title) + '" class="w-full h-full object-cover group-hover:scale-105 transition duration-500" loading="lazy" />' +
          '<div class="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-black/20"></div>' +
          '<div class="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">' +
            '<div class="flex items-center gap-1.5 flex-wrap">' + badgesHtml + '</div>' +
            '<button type="button" data-save-opp="' + esc(opp.id) + '" aria-label="Save opportunity" ' +
              'class="p-2 rounded-full backdrop-blur-md transition shadow ' + (isSaved ? 'bg-rose-500 text-white' : 'bg-white/80 hover:bg-white text-slate-700') + '">' +
              Icons.icon(isSaved ? 'bookmark-filled' : 'bookmark', 'w-4 h-4') +
            '</button>' +
          '</div>' +
          '<div class="absolute bottom-3 left-3 flex items-center gap-2">' +
            avatarHtml +
            '<span class="text-xs font-medium text-white drop-shadow flex items-center gap-1">' +
              esc(opp.organization) +
              Icons.icon('check-circle', 'w-3.5 h-3.5 text-emerald-400') +
            '</span>' +
          '</div>' +
        '</div>' +
        '<div class="p-5 flex-1 flex flex-col justify-between">' +
          '<div>' +
            '<a href="' + detailHref + '" class="block text-base font-bold text-slate-900 group-hover:text-blue-600 transition line-clamp-2 mb-2 leading-snug">' +
              esc(opp.title) +
            '</a>' +
            '<p class="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-4">' + esc(opp.description) + '</p>' +
            '<div class="grid grid-cols-2 gap-2 text-xs text-slate-600 mb-4 bg-slate-50 p-2.5 rounded-xl border border-slate-100">' +
              '<div class="flex items-center gap-1.5 truncate">' + locHtml + '</div>' +
              '<div class="flex items-center gap-1.5 truncate">' +
                Icons.icon('clock', 'w-3.5 h-3.5 text-slate-400 shrink-0') +
                '<span class="truncate">' + esc(opp.commitmentHours) + '</span>' +
              '</div>' +
            '</div>' +
            '<div class="flex flex-wrap gap-1.5 mb-4">' + skillsHtml + '</div>' +
          '</div>' +
          '<div>' +
            '<div class="mb-4">' +
              '<div class="flex justify-between text-xs text-slate-500 mb-1">' +
                '<span class="flex items-center gap-1 font-medium">' +
                  Icons.icon('users', 'w-3.5 h-3.5 text-slate-400') +
                  '<span>' + opp.spotsFilled + ' of ' + opp.spotsNeeded + ' spots filled</span>' +
                '</span>' +
                '<span class="font-bold text-slate-700">' + fillPct + '%</span>' +
              '</div>' +
              '<div class="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">' +
                '<div class="h-full rounded-full transition-all duration-500 ' + (fillPct >= 90 ? 'bg-blue-600' : 'bg-emerald-500') + '" style="width:' + fillPct + '%"></div>' +
              '</div>' +
            '</div>' +
            '<div class="flex items-center gap-2 pt-2 border-t border-slate-100">' +
              '<a href="' + detailHref + '" class="flex-1 h-8 px-3 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition inline-flex items-center justify-center">Details</a>' +
              '<button type="button" data-apply-opp="' + esc(opp.id) + '" class="flex-1 h-8 px-3 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-2xs transition inline-flex items-center justify-center gap-1.5">' +
                '<span>Apply Now</span>' +
                Icons.icon('arrow-right', 'w-3 h-3') +
              '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  // --- Global Navbar ---
  function renderNavbar() {
    var root = document.getElementById('gb-navbar');
    if (!root) return;
    var user = Store.getUser();
    var lang = I18n.getLang();
    var currentPage = getActivePageKey();

    var navLinks = [
      { id: 'home', label: 'Home', href: '/index.html' },
      { id: 'about', label: 'About Us', href: '/about.html' },
      { id: 'explore', label: 'Opportunities', href: '/opportunities.html' }
    ];
    if (user) {
      navLinks.push({ id: 'store', label: 'Store', href: '/store.html' });
    }
    navLinks.push(
      { id: 'donate', label: 'Donate', href: '/donate.html' },
      { id: 'contact', label: 'Contact', href: '/contact.html' },
      { id: 'signup', label: 'Sign Up', href: '/signup.html' }
    );

    var desktopLinksHtml = navLinks
      .map(function (link) {
        var active = currentPage === link.id;
        return (
          '<a href="' + link.href + '" class="h-8 px-2 xl:px-2.5 rounded-lg text-xs font-semibold transition inline-flex items-center gap-1.5 whitespace-nowrap ' +
          (active
            ? 'text-blue-700 bg-blue-50/90 font-bold border border-blue-200/80 shadow-2xs'
            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70 border border-transparent') +
          '">' +
          (active ? '<span class="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0"></span>' : '') +
          '<span>' + link.label + '</span></a>'
        );
      })
      .join('');

    var langMenuItemsHtml = I18n.VALID_LANGS.map(function (code) {
      var active = lang === code;
      return (
        '<button type="button" role="option" data-set-lang="' + code + '" aria-selected="' + active + '" ' +
        'class="w-full px-3 py-2 text-xs flex items-center justify-between gap-2 transition ' +
        (active ? 'bg-blue-50/90 text-blue-700 font-bold' : 'text-slate-700 hover:bg-slate-50 font-medium') +
        '">' +
          '<span class="flex items-center gap-2">' +
            '<span class="w-7 text-center py-0.5 rounded-md text-[10px] font-extrabold tracking-wide ' +
            (active ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600') +
            '">' + I18n.LANGUAGE_LABELS[code] + '</span>' +
            '<span>' + I18n.LANGUAGE_NAMES[code] + '</span>' +
          '</span>' +
          (active ? Icons.icon('check', 'w-3.5 h-3.5 text-blue-600 shrink-0') : '') +
        '</button>'
      );
    }).join('');

    var desktopLangDropdownHtml =
      '<div class="relative hidden sm:block shrink-0" data-no-translate="true">' +
        '<button type="button" id="gb-lang-menu-btn" aria-haspopup="listbox" aria-expanded="false" aria-controls="gb-lang-dropdown" title="' + I18n.LANGUAGE_NAMES[lang] + '" ' +
        'class="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg bg-slate-100/90 hover:bg-slate-200/70 border border-slate-200 text-xs font-bold text-slate-700 transition shadow-2xs">' +
          Icons.icon('globe', 'w-3.5 h-3.5 text-blue-600 shrink-0') +
          '<span>' + I18n.LANGUAGE_LABELS[lang] + '</span>' +
          Icons.icon('chevron-down', 'w-3 h-3 text-slate-400 shrink-0') +
        '</button>' +
        '<div id="gb-lang-dropdown" role="listbox" aria-label="Language" class="gb-dropdown-panel hidden absolute right-0 mt-2 w-48 max-h-80 overflow-y-auto bg-white rounded-2xl shadow-xl border border-slate-200 py-1.5 z-50">' +
          langMenuItemsHtml +
        '</div>' +
      '</div>';

    var mobileLangButtonsHtml = I18n.VALID_LANGS.map(function (code) {
      var active = lang === code;
      return (
        '<button type="button" data-set-lang="' + code + '" aria-pressed="' + active + '" ' +
        'class="px-2.5 py-2 rounded-lg text-xs font-semibold transition flex items-center justify-between gap-1.5 ' +
        (active ? 'bg-white text-blue-700 font-bold shadow-2xs border border-blue-200' : 'text-slate-600 hover:bg-white/70 border border-transparent') +
        '">' +
          '<span class="truncate">' + I18n.LANGUAGE_NAMES[code] + '</span>' +
          '<span class="text-[10px] font-extrabold opacity-75 shrink-0">' + I18n.LANGUAGE_LABELS[code] + '</span>' +
        '</button>'
      );
    }).join('');

    var userAreaHtml = user
      ? '<div class="relative">' +
          '<button type="button" id="gb-user-menu-btn" aria-expanded="false" aria-controls="gb-user-dropdown" class="flex items-center gap-1.5 px-2 py-1 rounded-xl border border-slate-200 hover:bg-slate-50 transition shadow-2xs">' +
            '<img src="' + esc(user.avatar) + '" alt="' + esc(user.name) + '" class="w-6 h-6 rounded-full border border-slate-200 object-cover" />' +
            '<div class="hidden xl:block text-left leading-tight">' +
              '<div class="text-[11px] font-bold text-slate-800 max-w-[78px] truncate">' + esc(user.name) + '</div>' +
              '<div class="text-[9px] font-bold text-emerald-700">' + (user.credits || 0) + ' cr</div>' +
            '</div>' +
            Icons.icon('chevron-down', 'w-3.5 h-3.5 text-slate-400') +
          '</button>' +
          '<div id="gb-user-dropdown" class="gb-dropdown-panel hidden absolute right-0 mt-2 w-60 bg-white rounded-2xl shadow-xl border border-slate-200 py-2 z-50">' +
            '<div class="px-4 py-2.5 border-b border-slate-100">' +
              '<p class="text-[11px] text-slate-500">Signed in as</p>' +
              '<p class="text-xs font-bold text-slate-900 truncate">' + esc(user.email) + '</p>' +
              '<span class="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md mt-1">' +
                Icons.icon('shield-check', 'w-3 h-3') + '<span>Verified Member</span>' +
              '</span>' +
            '</div>' +
            '<a href="/dashboard.html?tab=volunteer" class="w-full px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2 font-medium">' +
              Icons.icon('layout-dashboard', 'w-4 h-4 text-blue-600') + '<span>My Dashboard & Hours</span></a>' +
            '<a href="/dashboard.html?tab=requests" class="w-full px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2 font-medium">' +
              Icons.icon('plus-circle', 'w-4 h-4 text-emerald-600') + '<span>Manage Posted Requests</span></a>' +
            '<a href="/store.html" class="w-full px-4 py-2 text-xs text-emerald-700 hover:bg-emerald-50 flex items-center justify-between font-bold">' +
              '<span class="flex items-center gap-2">' + Icons.icon('gift', 'w-4 h-4 text-emerald-600') + '<span>Gift Card Store</span></span>' +
              '<span class="text-[10px] px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800">' + (user.credits || 0) + ' cr</span></a>' +
            '<a href="/legal.html" class="w-full px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2">' +
              Icons.icon('file-text', 'w-4 h-4 text-slate-400') + '<span>Copyright & Legal Policy</span></a>' +
            '<div class="border-t border-slate-100 my-1"></div>' +
            '<button type="button" data-logout class="w-full text-left px-4 py-2 text-xs text-red-600 hover:bg-red-50 flex items-center gap-2 font-bold">' +
              Icons.icon('log-out', 'w-4 h-4') + '<span>Sign Out</span></button>' +
          '</div>' +
        '</div>'
      : '<div class="hidden sm:flex items-center gap-1.5">' +
          '<button type="button" data-open-auth="signin" class="h-8 px-3 rounded-lg text-xs font-bold text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-50 border border-slate-200 transition whitespace-nowrap">Sign In</button>' +
          '<a href="/signup.html" class="h-8 px-3.5 rounded-lg text-xs font-bold bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 text-white shadow-sm transition inline-flex items-center gap-1.5 whitespace-nowrap">' +
            Icons.icon('sparkles', 'w-3.5 h-3.5') + '<span>Sign Up</span></a>' +
        '</div>';

    var mobileLinksHtml = navLinks
      .map(function (link) {
        var active = currentPage === link.id;
        return (
          '<a href="' + link.href + '" class="block w-full text-left px-3 py-2.5 rounded-xl text-sm font-bold transition ' +
          (active ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50') +
          '">' + link.label + '</a>'
        );
      })
      .join('');

    root.innerHTML =
      '<header class="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-2xs">' +
        '<div class="max-w-6xl mx-auto px-4 sm:px-6">' +
          '<div class="flex items-center justify-between h-14 sm:h-16 gap-2 sm:gap-4">' +
            '<a href="/index.html" class="flex items-center gap-2.5 cursor-pointer group shrink-0">' +
              '<div class="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-tr from-blue-600 via-blue-700 to-emerald-500 flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition duration-300">' +
                Icons.icon('heart-handshake', 'w-5 h-5') +
              '</div>' +
              '<div>' +
                '<div class="flex items-center gap-1" data-no-translate="true">' +
                  '<span class="font-extrabold text-lg sm:text-xl tracking-tight text-slate-900 group-hover:text-blue-600 transition">Give<span class="text-emerald-600">Back</span></span>' +
                  '<span class="text-[9px] uppercase font-bold tracking-wider px-1 py-0.2 rounded bg-blue-50 text-blue-700 border border-blue-200">TM</span>' +
                '</div>' +
                '<p class="hidden 2xl:block text-[9px] text-slate-400 font-medium tracking-wide -mt-0.5">Connecting Goodwill & Community Need</p>' +
              '</div>' +
            '</a>' +
            '<nav class="hidden lg:flex items-center gap-0.5 xl:gap-1" aria-label="Main navigation">' + desktopLinksHtml + '</nav>' +
            '<div class="flex items-center gap-1.5 sm:gap-2 shrink-0">' +
              desktopLangDropdownHtml +
              (user
                ? '<a href="/request-help.html" class="hidden sm:flex h-8 items-center gap-1.5 px-2.5 sm:px-3 rounded-lg text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100 transition shadow-2xs whitespace-nowrap shrink-0">' +
                    Icons.icon('plus-circle', 'w-3.5 h-3.5 text-emerald-600') + '<span class="hidden xl:inline">Request Help</span></a>'
                : '') +
              userAreaHtml +
              '<button type="button" id="gb-mobile-menu-btn" aria-expanded="false" aria-controls="gb-mobile-menu" aria-label="Toggle Menu" class="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition">' +
                Icons.icon('menu', 'w-5 h-5') +
              '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div id="gb-mobile-menu" class="hidden lg:hidden bg-white border-t border-slate-100 px-4 py-4 space-y-2 shadow-lg">' +
          mobileLinksHtml +
          '<div data-no-translate="true" class="px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">' +
            '<span class="text-xs font-bold text-slate-600 flex items-center gap-1.5">' + Icons.icon('globe', 'w-3.5 h-3.5 text-blue-600') + '<span>' + I18n.t('Language') + '</span></span>' +
            '<div class="grid grid-cols-2 gap-1.5 bg-slate-200/60 p-1 rounded-xl">' + mobileLangButtonsHtml + '</div>' +
          '</div>' +
          (user
            ? '<div class="pt-2 border-t border-slate-100 space-y-2">' +
                '<a href="/request-help.html" class="w-full py-2.5 px-3 rounded-xl text-sm font-bold bg-emerald-50 text-emerald-800 flex items-center justify-center gap-2">' + Icons.icon('plus-circle', 'w-4 h-4') + '<span>Request Volunteers (Post Need)</span></a>' +
                '<a href="/dashboard.html" class="w-full py-2.5 px-3 rounded-xl text-sm font-bold bg-slate-100 text-slate-800 flex items-center justify-center gap-2">' + Icons.icon('layout-dashboard', 'w-4 h-4') + '<span>My Dashboard & Hours</span></a>' +
                '<button type="button" data-logout class="w-full py-2.5 px-3 rounded-xl text-sm font-bold text-red-600 bg-red-50 flex items-center justify-center gap-2">' + Icons.icon('log-out', 'w-4 h-4') + '<span>Sign Out</span></button>' +
              '</div>'
            : '<div class="pt-2 border-t border-slate-100 flex gap-2">' +
                '<button type="button" data-open-auth="signin" class="flex-1 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700">Sign In</button>' +
                '<a href="/signup.html" class="flex-1 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold text-center">Sign Up</a>' +
              '</div>') +
        '</div>' +
      '</header>';

    // Attach Navbar interactions
    var langBtn = document.getElementById('gb-lang-menu-btn');
    var langDropdown = document.getElementById('gb-lang-dropdown');
    var userBtn = document.getElementById('gb-user-menu-btn');
    var dropdown = document.getElementById('gb-user-dropdown');

    if (langBtn && langDropdown) {
      langBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        if (dropdown && !dropdown.classList.contains('hidden')) {
          closePopoverPanel(dropdown, userBtn, false);
        }
        togglePopoverPanel(langDropdown, langBtn);
      });
    }

    if (userBtn && dropdown) {
      userBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        if (langDropdown && !langDropdown.classList.contains('hidden')) {
          closePopoverPanel(langDropdown, langBtn, false);
        }
        togglePopoverPanel(dropdown, userBtn);
      });
    }

    var mobileBtn = document.getElementById('gb-mobile-menu-btn');
    var mobileMenu = document.getElementById('gb-mobile-menu');
    if (mobileBtn && mobileMenu) {
      mobileBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var isOpen = togglePopoverPanel(mobileMenu, mobileBtn);
        mobileBtn.innerHTML = Icons.icon(isOpen ? 'x' : 'menu', 'w-5 h-5');
      });
    }

    root.querySelectorAll('[data-set-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        I18n.setLang(btn.getAttribute('data-set-lang'));
        renderNavbar();
      });
    });

    root.querySelectorAll('[data-open-auth]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openAuthModal(btn.getAttribute('data-open-auth') || 'signin', btn);
      });
    });

    root.querySelectorAll('[data-logout]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        Store.logout();
        if (getActivePageKey() === 'store') {
          window.location.href = '/index.html';
        } else {
          renderNavbar();
        }
      });
    });
  }

  // --- Global Footer ---
  function renderFooter() {
    var root = document.getElementById('gb-footer');
    if (!root) return;
    var user = Store.getUser();

    root.innerHTML =
      '<footer class="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">' +
        '<div class="max-w-5xl mx-auto px-4 sm:px-6">' +
          '<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">' +
            '<div class="lg:col-span-2 space-y-4">' +
              '<a href="/index.html" class="flex items-center gap-2.5 group w-fit">' +
                '<div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-blue-700 to-emerald-400 flex items-center justify-center text-white shadow-md">' +
                  Icons.icon('heart-handshake', 'w-5 h-5') +
                '</div>' +
                '<div class="flex items-center gap-1" data-no-translate="true">' +
                  '<span class="font-extrabold text-2xl tracking-tight text-white group-hover:text-blue-400 transition">Give<span class="text-emerald-400">Back</span></span>' +
                  '<span class="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-blue-950 text-blue-300 border border-blue-800">TM</span>' +
                '</div>' +
              '</a>' +
              '<p class="text-slate-400 text-sm leading-relaxed max-w-sm">' +
                'The world’s most trusted mutual aid and volunteer exchange platform. Bridging compassionate individuals with vetted organizations and neighbors facing urgent hardship.' +
              '</p>' +
              '<div class="flex items-center gap-4 text-xs text-slate-400 pt-1">' +
                '<span class="flex items-center gap-1.5">' + Icons.icon('shield-check', 'w-4 h-4 text-emerald-400') + 'Vetted 501(c)(3) Charities</span>' +
                '<span class="flex items-center gap-1.5">' + Icons.icon('lock', 'w-4 h-4 text-blue-400') + '256-Bit SSL Protection</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<h4 class="text-white text-sm font-semibold uppercase tracking-wider mb-4">Platform</h4>' +
              '<ul class="space-y-2.5 text-sm">' +
                '<li><a href="/opportunities.html" class="hover:text-white transition">Browse Volunteer Work</a></li>' +
                (user ? '<li><a href="/request-help.html" class="hover:text-white transition">Request Volunteer Help</a></li>' : '') +
                '<li><a href="/signup.html" class="hover:text-white transition">Sign Up & Register</a></li>' +
                '<li><a href="/dashboard.html" class="hover:text-white transition">Volunteer Hours Tracker</a></li>' +
                (user ? '<li><a href="/store.html" class="hover:text-white transition">Gift Card Rewards Store</a></li>' : '') +
                '<li><a href="/donate.html" class="hover:text-emerald-400 transition font-medium">Donate & Support Causes</a></li>' +
              '</ul>' +
            '</div>' +
            '<div>' +
              '<h4 class="text-white text-sm font-semibold uppercase tracking-wider mb-4">About & Legal</h4>' +
              '<ul class="space-y-2.5 text-sm">' +
                '<li><a href="/about.html" class="hover:text-white transition">Our Mission & Team</a></li>' +
                '<li><a href="/legal.html" class="hover:text-white transition font-medium">Copyright & Legal Notice</a></li>' +
                '<li><a href="/legal.html?tab=terms" class="hover:text-white transition">Terms of Service</a></li>' +
                '<li><a href="/legal.html?tab=privacy" class="hover:text-white transition">Privacy Policy & GDPR</a></li>' +
                '<li><button type="button" id="gb-footer-cookie-btn" class="text-left hover:text-white transition">Cookie Preferences</button></li>' +
                '<li><a href="/contact.html" class="hover:text-white transition">Contact & Support Center</a></li>' +
              '</ul>' +
            '</div>' +
            '<div>' +
              '<h4 class="text-white text-sm font-semibold uppercase tracking-wider mb-4">Stay Connected</h4>' +
              '<p class="text-xs text-slate-400 mb-3 leading-relaxed">Get notified of urgent volunteer calls and community breakthroughs in your region.</p>' +
              '<div id="gb-newsletter-wrap">' +
                '<form id="gb-newsletter-form" class="space-y-2">' +
                  '<div class="relative">' +
                    Icons.icon('mail', 'w-4 h-4 text-slate-500 absolute left-3 top-2.5') +
                    '<input type="email" required id="gb-newsletter-email" placeholder="Enter your email" class="w-full pl-9 pr-3 py-2 text-xs bg-slate-800/80 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500" />' +
                  '</div>' +
                  '<button type="submit" class="w-full h-9 px-4 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl transition flex items-center justify-center gap-1.5 shadow">' +
                    '<span>Subscribe</span>' + Icons.icon('arrow-right', 'w-3.5 h-3.5') +
                  '</button>' +
                '</form>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="py-5 border-b border-slate-800 flex flex-col lg:flex-row items-center justify-between gap-4 text-xs">' +
            '<div class="flex items-center gap-2 text-slate-300 font-semibold">' +
              Icons.icon('heart-handshake', 'w-4 h-4 text-emerald-400 shrink-0') +
              '<span>Official Humanitarian Partners</span>' +
            '</div>' +
            '<div class="flex flex-wrap items-center justify-center gap-3">' +
              '<div class="inline-flex items-center gap-2.5 pl-1.5 pr-3.5 py-1.5 rounded-xl bg-slate-800/90 border border-slate-700 text-slate-100">' +
                '<div class="w-8 h-8 rounded-lg bg-white p-0.5 flex items-center justify-center shrink-0"><img src="/logos/international-red-cross.svg" alt="International Red Cross logo" class="w-full h-full object-contain" /></div>' +
                '<div class="leading-tight"><div class="font-bold text-xs text-white">International Red Cross</div><div class="text-[10px] text-slate-400">ICRC — Global Humanitarian Relief</div></div>' +
              '</div>' +
              '<div class="inline-flex items-center gap-2.5 pl-1.5 pr-3.5 py-1.5 rounded-xl bg-slate-800/90 border border-slate-700 text-slate-100">' +
                '<div class="w-8 h-8 rounded-lg bg-white p-1 flex items-center justify-center shrink-0"><img src="/logos/feba.svg" alt="FEBA logo" class="w-full h-full object-contain" /></div>' +
                '<div class="leading-tight"><div class="font-bold text-xs text-white">FEBA</div><div class="text-[10px] text-slate-400">European Food Banks Federation</div></div>' +
              '</div>' +
              '<div class="inline-flex items-center gap-2.5 pl-1.5 pr-3.5 py-1.5 rounded-xl bg-slate-800/90 border border-slate-700 text-slate-100">' +
                '<div class="w-8 h-8 rounded-lg bg-white p-0.5 flex items-center justify-center shrink-0"><img src="/logos/unicef-europe.svg" alt="UNICEF Europe logo" class="w-full h-full object-contain" /></div>' +
                '<div class="leading-tight"><div class="font-bold text-xs text-white">UNICEF Europe</div><div class="text-[10px] text-slate-400">Children & Education Relief</div></div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="pt-8 space-y-4">' +
            '<div class="p-4 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-slate-400 leading-relaxed">' +
              '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-3 mb-3">' +
                '<span class="font-semibold text-slate-200">© 2026 GiveBack Global Foundation Inc. All Rights Reserved.</span>' +
                '<span class="text-[11px] text-slate-500">Registered Nonprofit Platform & Trademark</span>' +
              '</div>' +
              '<p class="text-[11px] text-slate-400">GiveBack™ and the GiveBack logo are protected trademarks of GiveBack Global Foundation Inc. All content, brand assets, software architecture, and interface designs on this website are protected under international copyright law and the EU Directive on Copyright in the Digital Single Market (Directive (EU) 2019/790).</p>' +
            '</div>' +
            '<div class="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">' +
              '<div class="flex items-center gap-1"><span>Crafted with compassion &</span>' + Icons.icon('heart', 'w-3.5 h-3.5 text-rose-500') + '<span>for communities worldwide.</span></div>' +
              '<div class="flex items-center gap-4 text-xs">' +
                '<a href="/legal.html" class="hover:text-slate-300 transition">Copyright Notice</a><span>•</span>' +
                '<a href="/legal.html?tab=terms" class="hover:text-slate-300 transition">Terms & Conditions</a><span>•</span>' +
                '<a href="/legal.html?tab=privacy" class="hover:text-slate-300 transition">Privacy Policy</a><span>•</span>' +
                '<a href="/contact.html" class="hover:text-slate-300 transition">Security & EU Copyright</a>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</footer>';

    var cookieBtn = document.getElementById('gb-footer-cookie-btn');
    if (cookieBtn) {
      cookieBtn.addEventListener('click', function () {
        window.dispatchEvent(new Event('giveback_open_cookie_modal'));
      });
    }

    var nlForm = document.getElementById('gb-newsletter-form');
    if (nlForm) {
      nlForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var wrap = document.getElementById('gb-newsletter-wrap');
        if (wrap) {
          wrap.innerHTML =
            '<div class="p-3 bg-emerald-950 border border-emerald-800 rounded-xl text-emerald-300 text-xs flex items-center gap-2">' +
            Icons.icon('check', 'w-4 h-4 text-emerald-400 shrink-0') +
            '<span>Thank you for subscribing to our community pulse!</span></div>';
        }
      });
    }
  }

  // --- Fluid Spring Sheets, Popovers & Accessibility Helpers ---
  var Spring = global.GiveBackSpring || {
    prefersReducedMotion: function () {
      return Boolean(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches);
    },
    project: function (v, d) {
      var dec = d === undefined ? 0.992 : d;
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

  function prefersReducedMotion() {
    return Spring.prefersReducedMotion();
  }

  function clampVal(v, min, max) {
    return v < min ? min : v > max ? max : v;
  }

  function syncModalBodyClass() {
    if (!document.body) return;
    if (document.querySelector('[data-modal-open="true"]')) {
      document.body.classList.add('gb-modal-open');
    } else {
      document.body.classList.remove('gb-modal-open');
    }
  }

  function openPopoverPanel(panel, triggerBtn) {
    if (!panel) return;
    if (panel._gbCloseTimer) {
      window.clearTimeout(panel._gbCloseTimer);
      panel._gbCloseTimer = null;
    }
    panel.classList.remove('hidden', 'gb-popover-closing');
    if (triggerBtn) triggerBtn.setAttribute('aria-expanded', 'true');
    if (prefersReducedMotion()) {
      panel.classList.add('gb-popover-open');
      return;
    }
    void panel.offsetWidth;
    panel.classList.add('gb-popover-open');
  }

  function closePopoverPanel(panel, triggerBtn, restoreFocus) {
    if (!panel || panel.classList.contains('hidden')) return;
    if (triggerBtn) triggerBtn.setAttribute('aria-expanded', 'false');
    if (panel._gbCloseTimer) {
      window.clearTimeout(panel._gbCloseTimer);
      panel._gbCloseTimer = null;
    }
    panel.classList.remove('gb-popover-open');
    if (prefersReducedMotion()) {
      panel.classList.add('hidden');
      panel.classList.remove('gb-popover-closing');
      if (restoreFocus && triggerBtn && typeof triggerBtn.focus === 'function') triggerBtn.focus();
      return;
    }
    panel.classList.add('gb-popover-closing');
    panel._gbCloseTimer = window.setTimeout(function () {
      panel._gbCloseTimer = null;
      panel.classList.add('hidden');
      panel.classList.remove('gb-popover-closing');
    }, 160);
    if (restoreFocus && triggerBtn && typeof triggerBtn.focus === 'function') triggerBtn.focus();
  }

  function togglePopoverPanel(panel, triggerBtn) {
    if (!panel) return false;
    var isHidden = panel.classList.contains('hidden') || panel.classList.contains('gb-popover-closing');
    if (isHidden) {
      openPopoverPanel(panel, triggerBtn);
      return true;
    }
    closePopoverPanel(panel, triggerBtn, false);
    return false;
  }

  var authState = { isOpen: false, mode: 'signin' };
  var activeAuthController = null;
  var activeApplyController = null;
  var activeCookieController = null;

  function createFluidSheetController(panel, backdrop, options) {
    var opts = options || {};
    var onDismissComplete = typeof opts.onDismissComplete === 'function' ? opts.onDismissComplete : function () {};
    var triggerEl = opts.triggerEl || document.activeElement;
    var instant = Boolean(opts.instant);

    if (!panel || !backdrop) {
      return { close: function () { onDismissComplete(); } };
    }

    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'true');
    if (!panel.hasAttribute('tabindex')) panel.setAttribute('tabindex', '-1');

    var isMobile = window.innerWidth < 640;
    var isDismissing = false;
    var closed = false;
    var drag = null;
    var reducedTimer = null;

    var originDx = 0;
    var originDy = 0;
    if (!isMobile && triggerEl && typeof triggerEl.getBoundingClientRect === 'function') {
      var tr = triggerEl.getBoundingClientRect();
      if (tr.width > 0 || tr.height > 0) {
        var vw = window.innerWidth || 1024;
        var vh = window.innerHeight || 768;
        originDx = clampVal((tr.left + tr.width / 2 - vw / 2) * 0.08, -20, 20);
        originDy = clampVal((tr.top + tr.height / 2 - vh / 2) * 0.08, -20, 20);
      }
    }

    function getPanelHeight() {
      return Math.max(240, panel.getBoundingClientRect().height || 420);
    }

    function applyMobileFrame(y) {
      var h = getPanelHeight();
      panel.style.transform = 'translate3d(0, ' + y.toFixed(1) + 'px, 0)';
      var opacity = clampVal(1 - Math.max(0, y) / h, 0, 1);
      backdrop.style.opacity = opacity.toFixed(3);
    }

    function applyDesktopFrame(p) {
      var cp = clampVal(p, 0, 1);
      var tx = (1 - cp) * originDx;
      var ty = (1 - cp) * (originDy + 14);
      var sc = 0.95 + 0.05 * cp;
      panel.style.transform = 'translate3d(' + tx.toFixed(2) + 'px, ' + ty.toFixed(2) + 'px, 0) scale(' + sc.toFixed(4) + ')';
      panel.style.opacity = cp.toFixed(3);
      backdrop.style.opacity = cp.toFixed(3);
    }

    function finishDismiss() {
      if (closed) return;
      closed = true;
      backdrop.removeAttribute('data-modal-open');
      syncModalBodyClass();
      onDismissComplete();
      if (triggerEl && document.contains(triggerEl) && typeof triggerEl.focus === 'function') {
        try { triggerEl.focus(); } catch (_) {}
      }
    }

    var sheetSpring = Spring.createSpring(
      isMobile
        ? {
            value: instant || prefersReducedMotion() ? 0 : getPanelHeight(),
            damping: 1.0,
            response: 0.36,
            precision: 0.5,
            velocityPrecision: 4,
            onUpdate: applyMobileFrame,
            onComplete: function () {
              if (isDismissing) finishDismiss();
            }
          }
        : {
            value: instant || prefersReducedMotion() ? 1 : 0,
            damping: 1.0,
            response: 0.32,
            precision: 0.001,
            velocityPrecision: 0.005,
            onUpdate: applyDesktopFrame,
            onComplete: function () {
              if (isDismissing) finishDismiss();
            }
          }
    );

    panel.style.animation = 'none';
    backdrop.style.animation = 'none';
    backdrop.setAttribute('data-modal-open', 'true');
    syncModalBodyClass();

    if (prefersReducedMotion()) {
      panel.style.transform = 'none';
      panel.style.opacity = '1';
      if (instant) {
        backdrop.style.opacity = '1';
      } else {
        backdrop.style.opacity = '0';
        backdrop.style.transition = 'opacity 160ms ease';
        void backdrop.offsetWidth;
        backdrop.style.opacity = '1';
      }
    } else if (instant) {
      if (isMobile) applyMobileFrame(0);
      else applyDesktopFrame(1);
    } else if (isMobile) {
      var startH = getPanelHeight();
      sheetSpring.jumpTo(startH);
      sheetSpring.setTarget(0, { damping: 1.0, response: 0.36 });
    } else {
      sheetSpring.jumpTo(0);
      sheetSpring.setTarget(1, { damping: 1.0, response: 0.32 });
    }

    if (!instant) {
      window.requestAnimationFrame(function () {
        if (closed) return;
        var focusTarget = panel.querySelector('input:not([type="hidden"]), select, textarea, button:not(#gb-auth-close):not(#gb-apply-close):not(#gb-cookie-modal-close)') || panel;
        if (focusTarget && typeof focusTarget.focus === 'function') {
          try { focusTarget.focus({ preventScroll: true }); } catch (_) {}
        }
      });
    }

    // Mobile 1:1 interruptible swipe-to-dismiss with rubber-banding & velocity handoff
    panel.addEventListener('pointerdown', function (e) {
      if (window.innerWidth >= 640 || prefersReducedMotion()) return;
      if (e.target && e.target.closest('input, textarea, select, button, a')) return;
      if (panel.scrollTop > 2 && !isDismissing) return;

      if (isDismissing || sheetSpring.isRunning()) {
        sheetSpring.stop();
        isDismissing = false;
        backdrop.setAttribute('data-modal-open', 'true');
        syncModalBodyClass();
      }

      var tracker = Spring.createVelocityTracker(100);
      tracker.add(e.clientY, performance.now());

      drag = {
        id: e.pointerId,
        startY: e.clientY,
        startOffset: sheetSpring.getValue(),
        tracker: tracker,
        active: false
      };

      if (panel.setPointerCapture) {
        try { panel.setPointerCapture(e.pointerId); } catch (_) {}
      }
    });

    panel.addEventListener('pointermove', function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      var dy = e.clientY - drag.startY;
      drag.tracker.add(e.clientY, performance.now());

      if (!drag.active) {
        if (Math.abs(dy) < 6) return;
        if (dy < 0 && panel.scrollTop > 0) {
          drag = null;
          return;
        }
        drag.active = true;
      }

      var h = getPanelHeight();
      var rawY = drag.startOffset + dy;
      var offset = rawY >= 0 ? rawY : Spring.rubberband(rawY, h, 0.55);
      sheetSpring.jumpTo(offset);
    });

    function onPointerEnd(e) {
      if (!drag || (e.pointerId !== undefined && e.pointerId !== drag.id)) return;
      var curDrag = drag;
      drag = null;

      if (!curDrag.active) {
        if (sheetSpring.getValue() !== 0 && !isDismissing) {
          sheetSpring.setTarget(0, { damping: 1.0, response: 0.32 });
        }
        return;
      }

      var h = getPanelHeight();
      var currentY = sheetSpring.getValue();
      var vy = curDrag.tracker.getVelocity();
      var projectedY = currentY + Spring.project(vy, 0.992);
      var shouldDismiss = projectedY > Math.min(h * 0.38, 180) || (vy > 520 && currentY > 12);

      if (shouldDismiss) {
        isDismissing = true;
        backdrop.removeAttribute('data-modal-open');
        syncModalBodyClass();
        sheetSpring.setTarget(h, {
          velocity: vy,
          damping: 1.0,
          response: 0.26,
          onComplete: finishDismiss
        });
      } else {
        isDismissing = false;
        backdrop.setAttribute('data-modal-open', 'true');
        syncModalBodyClass();
        var isFlick = Math.abs(vy) > 220;
        sheetSpring.setTarget(0, {
          velocity: vy,
          damping: isFlick ? 0.84 : 1.0,
          response: 0.32
        });
      }
    }

    panel.addEventListener('pointerup', onPointerEnd);
    panel.addEventListener('pointercancel', onPointerEnd);

    function close() {
      if (closed || isDismissing) return;
      isDismissing = true;
      backdrop.removeAttribute('data-modal-open');
      syncModalBodyClass();

      if (prefersReducedMotion()) {
        if (reducedTimer) window.clearTimeout(reducedTimer);
        backdrop.style.transition = 'opacity 160ms ease';
        backdrop.style.opacity = '0';
        reducedTimer = window.setTimeout(finishDismiss, 165);
        return;
      }

      if (window.innerWidth < 640) {
        sheetSpring.setTarget(getPanelHeight(), {
          damping: 1.0,
          response: 0.26,
          onComplete: finishDismiss
        });
      } else {
        sheetSpring.setTarget(0, {
          damping: 1.0,
          response: 0.24,
          onComplete: finishDismiss
        });
      }
    }

    return { close: close };
  }

  function openAuthModal(mode, triggerEl) {
    var wasOpen = authState.isOpen;
    authState.mode = mode || 'signin';
    authState.isOpen = true;
    renderAuthModal({ instant: wasOpen, triggerEl: triggerEl });
  }

  function closeAuthModal() {
    if (!authState.isOpen) return;
    authState.isOpen = false;
    if (activeAuthController) {
      var ctrl = activeAuthController;
      activeAuthController = null;
      ctrl.close();
      return;
    }
    renderAuthModal();
  }

  function renderAuthModal(opts) {
    var host = ensureModalHost();
    var container = host.querySelector('#gb-auth-modal-slot');
    if (!container) return;
    if (!authState.isOpen) {
      activeAuthController = null;
      container.innerHTML = '';
      syncModalBodyClass();
      return;
    }

    var mode = authState.mode;
    var titleText =
      mode === 'signin'
        ? 'Welcome Back'
        : mode === 'signup'
        ? 'Create Your Unified Account'
        : 'Reset Your Password';

    var bodyHtml = '';
    if (mode === 'forgot') {
      bodyHtml =
        '<div id="gb-forgot-container" class="space-y-4">' +
          '<p class="text-xs text-slate-600 leading-relaxed">Enter your account email and we will dispatch a 6-digit verification code via <code>/api/send-code</code>.</p>' +
          '<form id="gb-forgot-send-form" class="space-y-3">' +
            '<input type="email" required id="gb-forgot-email" placeholder="you@example.com" class="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />' +
            '<button type="submit" class="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl transition">Send Verification Code</button>' +
          '</form>' +
          '<div id="gb-forgot-step2" class="hidden space-y-3 pt-2 border-t border-slate-100">' +
            '<div id="gb-forgot-notice" class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs"></div>' +
            '<form id="gb-forgot-verify-form" class="space-y-3">' +
              '<input type="text" required id="gb-forgot-code" placeholder="6-digit code" class="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl font-mono text-center tracking-widest" />' +
              '<input type="password" required minlength="6" id="gb-forgot-pass" placeholder="New password (min 6 chars)" class="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl" />' +
              '<button type="submit" class="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl transition">Verify & Update Password</button>' +
            '</form>' +
          '</div>' +
          '<div class="text-center"><button type="button" data-switch-auth="signin" class="text-xs font-bold text-blue-600 hover:underline">Back to Sign In</button></div>' +
        '</div>';
    } else {
      bodyHtml =
        '<form id="gb-auth-form" class="space-y-3.5">' +
          (mode === 'signup'
            ? '<div><label class="block text-xs font-semibold text-slate-700 mb-1">Full Name</label><input type="text" required id="gb-auth-name" placeholder="e.g. Jordan Taylor" class="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>'
            : '') +
          '<div><label class="block text-xs font-semibold text-slate-700 mb-1">Email Address</label><input type="email" required id="gb-auth-email" placeholder="you@example.com" class="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>' +
          '<div><label class="block text-xs font-semibold text-slate-700 mb-1">Password</label><input type="password" required minlength="6" id="gb-auth-pass" placeholder="••••••••" class="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>' +
          (mode === 'signup'
            ? '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
                '<div><label class="block text-xs font-semibold text-slate-700 mb-1">City / Location</label><input type="text" id="gb-auth-location" placeholder="e.g. Skopje" class="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl" /></div>' +
                '<div><label class="block text-xs font-semibold text-slate-700 mb-1">Organization Name (Optional)</label><input type="text" id="gb-auth-org" placeholder="Optional" class="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl" /></div>' +
              '</div>'
            : '<div class="text-right"><button type="button" data-switch-auth="forgot" class="text-xs font-semibold text-blue-600 hover:underline">Forgot password?</button></div>') +
          '<button type="submit" class="w-full h-11 bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 text-white font-bold text-sm rounded-xl shadow-md transition">' +
            (mode === 'signin' ? 'Sign In' : 'Create Account') +
          '</button>' +
          '<div class="text-center text-xs text-slate-500 pt-1">' +
            (mode === 'signin'
              ? '<span>Don’t have an account?</span> <button type="button" data-switch-auth="signup" class="font-bold text-blue-600 hover:underline">Sign Up</button>'
              : '<span>Already have an account?</span> <button type="button" data-switch-auth="signin" class="font-bold text-blue-600 hover:underline">Sign In</button>') +
          '</div>' +
        '</form>';
    }

    container.innerHTML =
      '<div id="gb-auth-backdrop" data-modal-open="true" class="gb-sheet-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/55">' +
        '<div id="gb-auth-panel" class="gb-sheet-panel w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] flex flex-col">' +
          '<div class="gb-sheet-grabber" aria-hidden="true"></div>' +
          '<div class="p-6 pb-4 border-b border-slate-100 flex items-center justify-between shrink-0">' +
            '<div class="flex items-center gap-2.5">' +
              '<div class="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-emerald-500 text-white flex items-center justify-center">' +
                Icons.icon('heart-handshake', 'w-5 h-5') +
              '</div>' +
              '<div><h3 class="text-lg font-extrabold text-slate-900">' + titleText + '</h3><p class="text-[11px] text-slate-500">Connecting Goodwill & Community Need</p></div>' +
            '</div>' +
            '<button type="button" id="gb-auth-close" aria-label="Close" class="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100">' + Icons.icon('x', 'w-5 h-5') + '</button>' +
          '</div>' +
          '<div class="p-6 space-y-4 overflow-y-auto">' +
            '<div id="gb-auth-error" class="hidden p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl"></div>' +
            bodyHtml +
          '</div>' +
        '</div>' +
      '</div>';

    var backdrop = document.getElementById('gb-auth-backdrop');
    var panel = document.getElementById('gb-auth-panel');
    var closeBtn = document.getElementById('gb-auth-close');
    activeAuthController = createFluidSheetController(panel, backdrop, {
      instant: Boolean(opts && opts.instant),
      triggerEl: opts && opts.triggerEl,
      onDismissComplete: function () {
        authState.isOpen = false;
        renderAuthModal();
      }
    });

    if (closeBtn) closeBtn.addEventListener('click', closeAuthModal);
    if (backdrop) {
      backdrop.addEventListener('click', function (e) {
        if (e.target === backdrop) closeAuthModal();
      });
    }
    container.querySelectorAll('[data-switch-auth]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openAuthModal(btn.getAttribute('data-switch-auth'), btn);
      });
    });

    var authForm = document.getElementById('gb-auth-form');
    var errBox = document.getElementById('gb-auth-error');
    if (authForm) {
      authForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        if (errBox) errBox.classList.add('hidden');
        try {
          var email = document.getElementById('gb-auth-email').value;
          var pass = document.getElementById('gb-auth-pass').value;
          if (mode === 'signin') {
            await Store.loginWithEmail(email, pass);
          } else {
            var name = document.getElementById('gb-auth-name').value;
            var loc = document.getElementById('gb-auth-location').value;
            var org = document.getElementById('gb-auth-org').value;
            await Store.registerWithEmail({ name: name, email: email, password: pass, location: loc, organizationName: org });
          }
          closeAuthModal();
          renderNavbar();
        } catch (err) {
          if (errBox) {
            errBox.textContent = (err && err.message) || 'Authentication failed.';
            errBox.classList.remove('hidden');
          }
        }
      });
    }

    var forgotSend = document.getElementById('gb-forgot-send-form');
    if (forgotSend) {
      forgotSend.addEventListener('submit', async function (e) {
        e.preventDefault();
        if (errBox) errBox.classList.add('hidden');
        try {
          var emailVal = document.getElementById('gb-forgot-email').value;
          var res = await Store.sendPasswordResetCode(emailVal);
          var step2 = document.getElementById('gb-forgot-step2');
          var notice = document.getElementById('gb-forgot-notice');
          if (step2 && notice) {
            step2.classList.remove('hidden');
            notice.textContent = res.emailSent
              ? 'Verification code emailed to ' + res.email + '.'
              : 'Verification code prepared (SMTP fallback): ' + res.code;
          }
        } catch (err) {
          if (errBox) {
            errBox.textContent = (err && err.message) || 'Failed to send code.';
            errBox.classList.remove('hidden');
          }
        }
      });
    }

    var forgotVerify = document.getElementById('gb-forgot-verify-form');
    if (forgotVerify) {
      forgotVerify.addEventListener('submit', async function (e) {
        e.preventDefault();
        if (errBox) errBox.classList.add('hidden');
        try {
          await Store.verifyAndResetPassword(
            document.getElementById('gb-forgot-email').value,
            document.getElementById('gb-forgot-code').value,
            document.getElementById('gb-forgot-pass').value
          );
          closeAuthModal();
          renderNavbar();
        } catch (err) {
          if (errBox) {
            errBox.textContent = (err && err.message) || 'Invalid verification code.';
            errBox.classList.remove('hidden');
          }
        }
      });
    }
  }

  // --- Apply Modal ---
  var applyTargetOpp = null;

  function openApplyModal(opp, triggerEl) {
    applyTargetOpp = opp;
    renderApplyModal({ triggerEl: triggerEl });
  }

  function closeApplyModal() {
    if (!applyTargetOpp) return;
    applyTargetOpp = null;
    if (activeApplyController) {
      var ctrl = activeApplyController;
      activeApplyController = null;
      ctrl.close();
      return;
    }
    renderApplyModal();
  }

  function renderApplyModal(opts) {
    var host = ensureModalHost();
    var container = host.querySelector('#gb-apply-modal-slot');
    if (!container) return;
    if (!applyTargetOpp) {
      activeApplyController = null;
      container.innerHTML = '';
      syncModalBodyClass();
      return;
    }

    var opp = applyTargetOpp;
    var user = Store.getUser();
    var daysOptions = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'Flexible / Remote'];
    var selectedDays = new Set(['Saturday', 'Sunday']);

    var authBlock = !user
      ? '<div class="p-4 bg-amber-50 border border-amber-200 rounded-xl space-y-3">' +
          '<div class="flex items-start gap-2.5">' + Icons.icon('alert-circle', 'w-5 h-5 text-amber-600 shrink-0 mt-0.5') +
            '<div><h5 class="text-sm font-semibold text-amber-900">Sign in to apply</h5>' +
            '<p class="text-xs text-amber-700 mt-0.5">To safeguard our organizers and community members, all volunteer applications require a verified GiveBack account.</p></div></div>' +
          '<div class="flex gap-2">' +
            '<button type="button" id="gb-apply-signin" class="flex-1 py-2 px-3 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-lg border border-slate-300">Sign In</button>' +
            '<button type="button" id="gb-apply-signup" class="flex-1 py-2 px-3 bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold rounded-lg">Sign Up</button>' +
          '</div>' +
        '</div>'
      : '<div class="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200">' +
          '<img src="' + esc(user.avatar) + '" alt="' + esc(user.name) + '" class="w-10 h-10 rounded-full border border-slate-200 object-cover" />' +
          '<div class="text-xs"><div class="font-semibold text-slate-800 flex items-center gap-1.5">Applying as ' + esc(user.name) +
            '<span class="text-[10px] bg-emerald-50 text-emerald-700 font-medium px-1.5 py-0.5 rounded border border-emerald-100">Verified Member</span></div>' +
            '<div class="text-slate-500">' + esc(user.email) + '</div></div>' +
        '</div>';

    var dayButtonsHtml = daysOptions
      .map(function (d) {
        var on = selectedDays.has(d);
        return (
          '<button type="button" data-day="' + esc(d) + '" class="text-xs py-1 px-2.5 rounded-lg border font-medium transition ' +
          (on ? 'border-brand-500 bg-brand-50 text-brand-700 font-semibold' : 'border-slate-200 text-slate-600 hover:bg-slate-50') +
          '">' + esc(d) + '</button>'
        );
      })
      .join('');

    container.innerHTML =
      '<div id="gb-apply-backdrop" data-modal-open="true" class="gb-sheet-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/55">' +
        '<div id="gb-apply-panel" class="gb-sheet-panel w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] flex flex-col">' +
          '<div class="gb-sheet-grabber" aria-hidden="true"></div>' +
          '<div class="p-5 sm:p-6 pb-4 border-b border-slate-100 flex items-start justify-between shrink-0">' +
            '<div><span class="text-xs font-semibold uppercase tracking-wider text-brand-600 bg-brand-50 px-2.5 py-1 rounded-full">Volunteer Application</span>' +
              '<h3 class="font-bold text-slate-900 text-lg mt-1 line-clamp-1">' + esc(opp.title) + '</h3>' +
              '<p class="text-xs text-slate-500 mt-0.5">Organized by <span class="font-medium text-slate-700">' + esc(opp.organization) + '</span> • ' +
                esc(opp.locationType === 'remote' ? 'Remote' : opp.city + ', ' + opp.state) + '</p></div>' +
            '<button type="button" id="gb-apply-close" aria-label="Close" class="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-100">' + Icons.icon('x', 'w-5 h-5') + '</button>' +
          '</div>' +
          '<div id="gb-apply-body" class="p-6 space-y-4 overflow-y-auto">' +
            authBlock +
            '<div id="gb-apply-error" class="hidden p-3 bg-red-50 text-red-700 text-xs rounded-lg border border-red-200"></div>' +
            '<form id="gb-apply-form" class="space-y-4">' +
              '<div><label class="block text-xs font-semibold text-slate-700 mb-1">Your Contact Phone Number</label>' +
                '<input type="tel" id="gb-apply-phone" placeholder="+389 70 000 000" value="' + esc((user && user.phone) || '') + '" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500" /></div>' +
              '<div><label class="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5">' + Icons.icon('calendar', 'w-3.5 h-3.5 text-slate-400') + '<span>When are you usually available?</span></label>' +
                '<div class="flex flex-wrap gap-1.5" id="gb-apply-days">' + dayButtonsHtml + '</div></div>' +
              '<div><label class="block text-xs font-semibold text-slate-700 mb-1 flex items-center justify-between"><span>Personal Message / Motivation Note</span><span class="text-slate-400 font-normal">Optional</span></label>' +
                '<textarea rows="3" id="gb-apply-note" placeholder="Share why you would like to support this cause..." class="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none"></textarea></div>' +
              '<div class="pt-2 flex items-center justify-end gap-3">' +
                '<button type="button" id="gb-apply-cancel" class="px-4 py-2 text-sm text-slate-600 hover:text-slate-800 font-medium">Cancel</button>' +
                '<button type="submit" class="px-5 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-medium text-sm rounded-xl shadow-sm transition inline-flex items-center gap-2">' + Icons.icon('send', 'w-4 h-4') + '<span>Send Application</span></button>' +
              '</div>' +
            '</form>' +
          '</div>' +
        '</div>' +
      '</div>';

    var closeEl = document.getElementById('gb-apply-close');
    var cancelEl = document.getElementById('gb-apply-cancel');
    var backdrop = document.getElementById('gb-apply-backdrop');
    var applyPanel = document.getElementById('gb-apply-panel');
    activeApplyController = createFluidSheetController(applyPanel, backdrop, {
      triggerEl: opts && opts.triggerEl,
      onDismissComplete: function () {
        applyTargetOpp = null;
        renderApplyModal();
      }
    });

    if (closeEl) closeEl.addEventListener('click', closeApplyModal);
    if (cancelEl) cancelEl.addEventListener('click', closeApplyModal);
    if (backdrop) {
      backdrop.addEventListener('click', function (e) {
        if (e.target === backdrop) closeApplyModal();
      });
    }

    var si = document.getElementById('gb-apply-signin');
    var su = document.getElementById('gb-apply-signup');
    if (si) si.addEventListener('click', function () { closeApplyModal(); openAuthModal('signin'); });
    if (su) su.addEventListener('click', function () { closeApplyModal(); openAuthModal('signup'); });

    container.querySelectorAll('[data-day]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var day = btn.getAttribute('data-day');
        if (selectedDays.has(day)) {
          selectedDays.delete(day);
          btn.className = 'text-xs py-1 px-2.5 rounded-lg border font-medium transition border-slate-200 text-slate-600 hover:bg-slate-50';
        } else {
          selectedDays.add(day);
          btn.className = 'text-xs py-1 px-2.5 rounded-lg border font-medium transition border-brand-500 bg-brand-50 text-brand-700 font-semibold';
        }
      });
    });

    var form = document.getElementById('gb-apply-form');
    if (form) {
      form.addEventListener('submit', async function (e) {
        e.preventDefault();
        var errEl = document.getElementById('gb-apply-error');
        if (!Store.isAuthenticated()) {
          if (errEl) {
            errEl.textContent = 'Please sign in to submit your application.';
            errEl.classList.remove('hidden');
          }
          return;
        }
        try {
          await Store.applyForOpportunity(
            opp,
            document.getElementById('gb-apply-note').value,
            document.getElementById('gb-apply-phone').value,
            Array.from(selectedDays),
            (Store.getUser() && Store.getUser().skills) || []
          );
          Spring.haptic(12);
          var bodyEl = document.getElementById('gb-apply-body');
          if (bodyEl) {
            bodyEl.innerHTML =
              '<div class="p-6 text-center space-y-4">' +
                '<div class="w-16 h-16 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center mx-auto">' + Icons.icon('check-circle', 'w-10 h-10') + '</div>' +
                '<h4 class="text-xl font-bold text-slate-900">Application Submitted!</h4>' +
                '<p class="text-sm text-slate-600 max-w-sm mx-auto leading-relaxed">Thank you for stepping up! <span class="font-semibold text-slate-800">' + esc(opp.organization) + '</span> has been notified of your interest.</p>' +
                '<div class="pt-2 flex justify-center gap-2">' +
                  '<a href="/dashboard.html" class="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-xl">My Applications</a>' +
                  '<button type="button" id="gb-apply-done" class="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs rounded-xl">Back to Opportunities</button>' +
                '</div>' +
              '</div>';
            var doneBtn = document.getElementById('gb-apply-done');
            if (doneBtn) doneBtn.addEventListener('click', closeApplyModal);
          }
        } catch (err) {
          if (errEl) {
            errEl.textContent = (err && err.message) || 'Failed to submit application.';
            errEl.classList.remove('hidden');
          }
        }
      });
    }
  }

  // --- Professional Cookie Notice & Preferences Modal ---
  function initCookieConsent() {
    var host = ensureModalHost();
    var slot = host.querySelector('#gb-cookie-slot');
    if (!slot) return;

    var state = { showBanner: false, showModal: false, functional: true, analytics: true };
    try {
      var saved = localStorage.getItem(COOKIE_KEY);
      if (saved) {
        var parsed = JSON.parse(saved);
        state.functional = parsed.functional !== undefined ? parsed.functional : true;
        state.analytics = parsed.analytics !== undefined ? parsed.analytics : true;
      } else {
        window.setTimeout(function () {
          state.showBanner = true;
          render();
        }, 450);
      }
    } catch (_) {
      state.showBanner = true;
    }

    window.addEventListener('giveback_open_cookie_modal', function () {
      state.showModal = true;
      render();
    });

    function closeCookieModal() {
      if (activeCookieController) {
        var ctrl = activeCookieController;
        activeCookieController = null;
        ctrl.close();
        return;
      }
      state.showModal = false;
      render();
    }

    function savePrefs(functional, analytics) {
      localStorage.setItem(
        COOKIE_KEY,
        JSON.stringify({ essential: true, functional: functional, analytics: analytics, savedAt: new Date().toISOString() })
      );
      state.functional = functional;
      state.analytics = analytics;
      state.showBanner = false;
      if (state.showModal && activeCookieController) {
        closeCookieModal();
      } else {
        state.showModal = false;
        render();
      }
    }

    function render() {
      var html = '';
      if (state.showBanner && !state.showModal) {
        html +=
          '<aside role="dialog" aria-label="Cookie & Privacy Notice" class="gb-cookie-bar fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 z-40 max-w-md w-auto bg-white/95 backdrop-blur-md border border-slate-200 rounded-2xl shadow-2xl p-4 sm:p-5">' +
            '<div class="flex items-start justify-between gap-3">' +
              '<div class="flex items-center gap-2">' + Icons.icon('shield-check', 'w-4 h-4 text-slate-700 shrink-0') +
                '<h3 class="text-xs font-bold uppercase tracking-wider text-slate-900">Cookie & Privacy Notice</h3></div>' +
              '<button type="button" id="gb-cookie-dismiss" aria-label="Close" class="p-1 text-slate-400 hover:text-slate-700 rounded-md">' + Icons.icon('x', 'w-4 h-4') + '</button>' +
            '</div>' +
            '<p class="text-xs text-slate-600 leading-relaxed mt-2">We use essential cookies to maintain secure sessions and optional cookies to remember your language and preferences.</p>' +
            '<div class="flex flex-wrap items-center gap-2 mt-3.5">' +
              '<button type="button" id="gb-cookie-accept" class="px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition">Accept all</button>' +
              '<button type="button" id="gb-cookie-essential" class="px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition">Essential only</button>' +
              '<button type="button" id="gb-cookie-prefs" class="px-3 py-2 rounded-lg text-slate-600 hover:text-slate-900 text-xs font-semibold inline-flex items-center gap-1 transition ml-auto">' + Icons.icon('sliders', 'w-3.5 h-3.5') + '<span>Preferences</span></button>' +
            '</div>' +
          '</aside>';
      }

      if (state.showModal) {
        html +=
          '<div id="gb-cookie-modal-backdrop" data-modal-open="true" class="gb-sheet-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50">' +
            '<div id="gb-cookie-panel" class="gb-sheet-panel w-full max-w-lg bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col">' +
              '<div class="gb-sheet-grabber" aria-hidden="true"></div>' +
              '<div class="p-5 border-b border-slate-100 flex items-center justify-between">' +
                '<div><h3 class="text-base font-bold text-slate-900">Cookie Preferences</h3><p class="text-xs text-slate-500 mt-0.5">Manage your privacy and cookie settings</p></div>' +
                '<button type="button" id="gb-cookie-modal-close" aria-label="Close" class="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100">' + Icons.icon('x', 'w-4 h-4') + '</button>' +
              '</div>' +
              '<div class="p-5 space-y-3 text-xs">' +
                '<div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start justify-between gap-3">' +
                  '<div><div class="font-bold text-slate-900">Strictly Necessary Cookies</div><p class="text-slate-500 mt-1">Required for core platform functionality such as authentication, security, and volunteer application state.</p></div>' +
                  '<span class="px-2 py-0.5 rounded bg-slate-200 text-slate-700 font-semibold text-[11px] shrink-0">Always Active</span>' +
                '</div>' +
                '<label class="p-3.5 rounded-xl bg-white border border-slate-200 flex items-start justify-between gap-3 cursor-pointer">' +
                  '<div><div class="font-bold text-slate-900">Functional & Language Preferences</div><p class="text-slate-500 mt-1">Remembers your selected language, filters, and saved opportunities.</p></div>' +
                  '<input type="checkbox" id="gb-pref-functional" ' + (state.functional ? 'checked' : '') + ' class="mt-1 rounded text-blue-600" />' +
                '</label>' +
                '<label class="p-3.5 rounded-xl bg-white border border-slate-200 flex items-start justify-between gap-3 cursor-pointer">' +
                  '<div><div class="font-bold text-slate-900">Performance & Analytics</div><p class="text-slate-500 mt-1">Provides aggregated, anonymous insights so we can improve responsiveness for urgent community needs.</p></div>' +
                  '<input type="checkbox" id="gb-pref-analytics" ' + (state.analytics ? 'checked' : '') + ' class="mt-1 rounded text-blue-600" />' +
                '</label>' +
              '</div>' +
              '<div class="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-2">' +
                '<button type="button" id="gb-cookie-modal-cancel" class="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:text-slate-900">Cancel</button>' +
                '<button type="button" id="gb-cookie-modal-save" class="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold">Save preferences</button>' +
              '</div>' +
            '</div>' +
          '</div>';
      }

      slot.innerHTML = html;

      var d = document.getElementById('gb-cookie-dismiss');
      var a = document.getElementById('gb-cookie-accept');
      var e = document.getElementById('gb-cookie-essential');
      var p = document.getElementById('gb-cookie-prefs');
      if (d) d.addEventListener('click', function () { savePrefs(false, false); });
      if (e) e.addEventListener('click', function () { savePrefs(false, false); });
      if (a) a.addEventListener('click', function () { savePrefs(true, true); });
      if (p) p.addEventListener('click', function () { state.showModal = true; render(); });

      var mc = document.getElementById('gb-cookie-modal-close');
      var mcan = document.getElementById('gb-cookie-modal-cancel');
      var msave = document.getElementById('gb-cookie-modal-save');
      var mb = document.getElementById('gb-cookie-modal-backdrop');
      var mp = document.getElementById('gb-cookie-panel');
      if (state.showModal && mb && mp) {
        activeCookieController = createFluidSheetController(mp, mb, {
          onDismissComplete: function () {
            activeCookieController = null;
            state.showModal = false;
            render();
          }
        });
      } else {
        activeCookieController = null;
      }
      if (mc) mc.addEventListener('click', closeCookieModal);
      if (mcan) mcan.addEventListener('click', closeCookieModal);
      if (mb) mb.addEventListener('click', function (ev) { if (ev.target === mb) closeCookieModal(); });
      if (msave) {
        msave.addEventListener('click', function () {
          var fn = Boolean(document.getElementById('gb-pref-functional').checked);
          var an = Boolean(document.getElementById('gb-pref-analytics').checked);
          savePrefs(fn, an);
        });
      }
      syncModalBodyClass();
    }

    render();
  }

  function ensureModalHost() {
    var host = document.getElementById('gb-modals');
    if (!host) {
      host = document.createElement('div');
      host.id = 'gb-modals';
      document.body.appendChild(host);
    }
    if (!host.querySelector('#gb-auth-modal-slot')) {
      host.innerHTML =
        '<div id="gb-auth-modal-slot"></div>' +
        '<div id="gb-apply-modal-slot"></div>' +
        '<div id="gb-cookie-slot"></div>';
    }
    return host;
  }

  // Global delegated handlers for Save Bookmark, Apply Now & outside popover close
  document.addEventListener('click', function (ev) {
    var saveBtn = ev.target && ev.target.closest('[data-save-opp]');
    if (saveBtn) {
      ev.preventDefault();
      ev.stopPropagation();
      saveBtn.classList.remove('gb-pop');
      void saveBtn.offsetWidth;
      saveBtn.classList.add('gb-pop');
      Spring.haptic(8);
      Store.toggleSaveOpportunity(saveBtn.getAttribute('data-save-opp'));
      return;
    }

    var applyBtn = ev.target && ev.target.closest('[data-apply-opp]');
    if (applyBtn) {
      ev.preventDefault();
      ev.stopPropagation();
      var opp = Store.getOpportunityById(applyBtn.getAttribute('data-apply-opp'));
      if (opp) openApplyModal(opp, applyBtn);
      return;
    }

    var dropdown = document.getElementById('gb-user-dropdown');
    var userBtn = document.getElementById('gb-user-menu-btn');
    if (dropdown && !dropdown.classList.contains('hidden')) {
      if (!ev.target.closest('#gb-user-dropdown') && !ev.target.closest('#gb-user-menu-btn')) {
        closePopoverPanel(dropdown, userBtn, false);
      }
    }

    var langDropdown = document.getElementById('gb-lang-dropdown');
    var langBtn = document.getElementById('gb-lang-menu-btn');
    if (langDropdown && !langDropdown.classList.contains('hidden')) {
      if (!ev.target.closest('#gb-lang-dropdown') && !ev.target.closest('#gb-lang-menu-btn')) {
        closePopoverPanel(langDropdown, langBtn, false);
      }
    }
  });

  // Escape key dismisses open fluid sheets and popovers cleanly
  window.addEventListener('keydown', function (ev) {
    if (ev.key !== 'Escape') return;
    if (activeCookieController) {
      activeCookieController.close();
      return;
    }
    if (authState.isOpen) {
      closeAuthModal();
      return;
    }
    if (applyTargetOpp) {
      closeApplyModal();
      return;
    }
    var langDropdown = document.getElementById('gb-lang-dropdown');
    var langBtn = document.getElementById('gb-lang-menu-btn');
    if (langDropdown && !langDropdown.classList.contains('hidden')) {
      closePopoverPanel(langDropdown, langBtn, true);
      return;
    }
    var dropdown = document.getElementById('gb-user-dropdown');
    var userBtn = document.getElementById('gb-user-menu-btn');
    if (dropdown && !dropdown.classList.contains('hidden')) {
      closePopoverPanel(dropdown, userBtn, true);
      return;
    }
    var mobileMenu = document.getElementById('gb-mobile-menu');
    var mobileBtn = document.getElementById('gb-mobile-menu-btn');
    if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
      closePopoverPanel(mobileMenu, mobileBtn, true);
      if (mobileBtn) mobileBtn.innerHTML = Icons.icon('menu', 'w-5 h-5');
    }
  });

  // Scroll-edge detection for translucent navbar depth
  function syncNavbarScroll() {
    var hdr = document.querySelector('#gb-navbar header');
    if (!hdr) return;
    if (window.scrollY > 8) hdr.classList.add('is-scrolled');
    else hdr.classList.remove('is-scrolled');
  }
  window.addEventListener('scroll', syncNavbarScroll, { passive: true });

  window.addEventListener('giveback:auth-changed', function () {
    renderNavbar();
    syncNavbarScroll();
    renderFooter();
    if (!Store.isAuthenticated() && getActivePageKey() === 'store') {
      window.location.href = '/index.html';
    }
  });

  function initLayout() {
    ensureModalHost();
    renderNavbar();
    syncNavbarScroll();
    renderFooter();
    initCookieConsent();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLayout);
  } else {
    initLayout();
  }

  global.GiveBackUI = {
    pageUrl: pageUrl,
    renderOpportunityCard: renderOpportunityCard,
    openAuthModal: openAuthModal,
    closeAuthModal: closeAuthModal,
    openApplyModal: openApplyModal,
    closeApplyModal: closeApplyModal,
    renderNavbar: renderNavbar,
    renderFooter: renderFooter
  };
})(window);

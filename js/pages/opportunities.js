// Explore Opportunities page controller (Search, Cause, LocationType, Urgent, Sort, Grid/Map)
(function (global) {
  'use strict';

  var Data = global.GiveBackData;
  var Store = global.GiveBackStore;
  var UI = global.GiveBackUI;
  var Icons = global.GiveBackIcons;
  var esc = Store.escHtml;

  var qs = new URLSearchParams(window.location.search);
  var state = {
    searchQuery: qs.get('q') || '',
    selectedCause: qs.get('cause') || 'All',
    locationFilter: 'all',
    urgentOnly: qs.get('urgent') === 'true',
    sortBy: 'newest',
    viewMode: 'grid',
    visibleCount: 24,
    mobileFilterOpen: false
  };

  function getFiltered() {
    var opps = Store.getOpportunities();
    var q = state.searchQuery.trim().toLowerCase();
    var res = opps.filter(function (o) {
      if (state.urgentOnly && !o.isUrgent) return false;
      if (state.locationFilter !== 'all' && o.locationType !== state.locationFilter) return false;
      if (state.selectedCause !== 'All' && o.cause !== state.selectedCause) return false;
      if (q) {
        var hay = [o.title, o.organization, o.city, o.state, o.country || '', o.cause, o.description, (o.skillsNeeded || []).join(' ')].join(' ').toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    if (state.sortBy === 'urgent') {
      res.sort(function (a, b) { return (b.isUrgent ? 1 : 0) - (a.isUrgent ? 1 : 0); });
    } else if (state.sortBy === 'spots') {
      res.sort(function (a, b) { return (b.spotsNeeded - b.spotsFilled) - (a.spotsNeeded - a.spotsFilled); });
    }
    return res;
  }

  function clearFilters() {
    state.searchQuery = '';
    state.selectedCause = 'All';
    state.locationFilter = 'all';
    state.urgentOnly = false;
    state.visibleCount = 24;
    render();
  }

  function renderResultsOnly() {
    var col = document.getElementById('gb-explore-results');
    if (!col) return;
    var filtered = getFiltered();
    var countEl = document.getElementById('gb-explore-count');
    if (countEl) countEl.textContent = String(filtered.length);

    if (state.viewMode === 'map') {
      col.innerHTML = '<div id="gb-explore-map-box"></div>';
      if (global.GiveBackMap) {
        global.GiveBackMap.mount('gb-explore-map-box', {
          opportunities: filtered,
          initialCity: 'Worldwide',
          onSelect: function (opp) { window.location.href = UI.pageUrl('detail', { id: opp.id }); },
          onApply: function (opp) { UI.openApplyModal(opp); }
        });
      }
      return;
    }

    if (filtered.length === 0) {
      col.innerHTML =
        '<div class="p-12 text-center bg-white rounded-2xl border border-slate-200 space-y-4">' +
          '<div class="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">' + Icons.icon('search', 'w-6 h-6') + '</div>' +
          '<h3 class="text-base font-bold text-slate-800">No matching opportunities found</h3>' +
          '<p class="text-xs text-slate-500 max-w-sm mx-auto">Try widening your search terms, changing the category, or unchecking the urgent filter.</p>' +
          '<button type="button" id="gb-empty-reset" class="px-4 py-2 bg-brand-600 text-white rounded-xl text-xs font-semibold shadow hover:bg-brand-700 transition">Clear All Filters</button>' +
        '</div>';
      var emptyReset = document.getElementById('gb-empty-reset');
      if (emptyReset) emptyReset.addEventListener('click', clearFilters);
      return;
    }

    var cards = filtered.slice(0, state.visibleCount).map(UI.renderOpportunityCard).join('');
    var moreBtn = filtered.length > state.visibleCount
      ? '<div class="text-center pt-2"><button type="button" id="gb-load-more" class="px-6 py-3 bg-white border border-slate-200 hover:bg-slate-50 text-slate-800 text-sm font-bold rounded-xl shadow-xs transition">Load More Opportunities (Showing ' + state.visibleCount + ' of ' + filtered.length + ')</button></div>'
      : '';

    col.innerHTML = '<div class="space-y-8"><div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">' + cards + '</div>' + moreBtn + '</div>';
    var loadMoreEl = document.getElementById('gb-load-more');
    if (loadMoreEl) {
      loadMoreEl.addEventListener('click', function () {
        state.visibleCount += 24;
        renderResultsOnly();
      });
    }
  }

  function render() {
    var root = document.getElementById('gb-explore-root');
    if (!root) return;
    var allOpps = Store.getOpportunities();
    var hasActive = Boolean(state.searchQuery || state.selectedCause !== 'All' || state.locationFilter !== 'all' || state.urgentOnly);

    var locBtns = [
      { id: 'all', label: 'All Locations' },
      { id: 'in-person', label: 'In-Person Only' },
      { id: 'remote', label: '100% Remote' },
      { id: 'hybrid', label: 'Hybrid' }
    ].map(function (loc) {
      var active = state.locationFilter === loc.id;
      return '<button type="button" data-loc-filter="' + loc.id + '" class="w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium transition flex items-center justify-between ' +
        (active ? 'bg-blue-50 text-blue-700 font-bold' : 'text-slate-600 hover:bg-slate-50') + '">' +
        '<span>' + loc.label + '</span>' + (active ? Icons.icon('check', 'w-3.5 h-3.5 text-blue-600') : '') + '</button>';
    }).join('');

    var causeBtns = '<button type="button" data-cause-filter="All" class="w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium transition flex items-center justify-between ' +
      (state.selectedCause === 'All' ? 'bg-blue-50 text-blue-700 font-bold' : 'text-slate-600 hover:bg-slate-50') + '">' +
      '<span>All Causes</span><span class="text-[10px] text-slate-400">(' + allOpps.length + ')</span></button>' +
      Data.CAUSE_CATEGORIES.map(function (c) {
        var cnt = allOpps.filter(function (o) { return o.cause === c.name; }).length;
        var act = state.selectedCause === c.name;
        return '<button type="button" data-cause-filter="' + esc(c.name) + '" class="w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium transition flex items-center justify-between ' +
          (act ? 'bg-blue-50 text-blue-700 font-bold' : 'text-slate-600 hover:bg-slate-50') + '">' +
          '<span class="truncate">' + esc(c.name) + '</span><span class="text-[10px] text-slate-400">(' + cnt + ')</span></button>';
      }).join('');

    root.innerHTML =
      '<div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">' +
        '<div>' +
          '<div class="flex items-center gap-1.5 text-xs text-slate-500 font-medium mb-1"><a href="/index.html" class="hover:text-blue-600">Home</a><span>/</span><span class="text-blue-700 font-bold">Opportunities</span></div>' +
          '<h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">' + (state.selectedCause === 'All' ? 'Explore Volunteer Opportunities' : esc(state.selectedCause)) + '</h1>' +
          '<p class="text-sm text-slate-500 mt-1">Discover ' + allOpps.length + ' ways to lend a hand in your city or anywhere in the world.</p>' +
        '</div>' +
        '<div class="relative w-full md:w-80">' +
          Icons.icon('search', 'w-4 h-4 text-slate-400 absolute left-3.5 top-3') +
          '<input id="gb-explore-search" type="text" placeholder="Search roles, causes, cities (e.g. Skopje)..." value="' + esc(state.searchQuery) + '" class="w-full pl-9 pr-9 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 shadow-sm" />' +
          (state.searchQuery ? '<button id="gb-explore-clear-q" type="button" class="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600">' + Icons.icon('x', 'w-4 h-4') + '</button>' : '') +
        '</div>' +
      '</div>' +
      '<div class="grid grid-cols-1 lg:grid-cols-4 gap-8">' +
        '<aside class="hidden lg:block space-y-6 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-fit">' +
          '<div class="flex items-center justify-between pb-3 border-b border-slate-100">' +
            '<span class="font-bold text-sm text-slate-800 flex items-center gap-2">' + Icons.icon('sliders-horizontal', 'w-4 h-4 text-blue-600') + '<span>Filter Listings</span></span>' +
            (hasActive ? '<button type="button" id="gb-sidebar-reset" class="text-xs text-blue-600 hover:underline font-semibold">Reset all</button>' : '') +
          '</div>' +
          '<label class="flex items-center gap-2.5 cursor-pointer"><input id="gb-urgent-check" type="checkbox" ' + (state.urgentOnly ? 'checked' : '') + ' class="w-4 h-4 text-blue-600 rounded border-slate-300" /><span class="text-xs font-semibold text-slate-700 flex items-center gap-1.5">' + Icons.icon('flame', 'w-3.5 h-3.5 text-blue-600') + '<span>Urgent Needs Only</span></span></label>' +
          '<div class="space-y-2 pt-3 border-t border-slate-100"><label class="text-xs font-bold text-slate-700 uppercase tracking-wider block">Location Type</label><div class="space-y-1.5">' + locBtns + '</div></div>' +
          '<div class="space-y-2 pt-3 border-t border-slate-100"><label class="text-xs font-bold text-slate-700 uppercase tracking-wider block">Cause &amp; Category</label><div class="space-y-1 max-h-64 overflow-y-auto pr-1">' + causeBtns + '</div></div>' +
        '</aside>' +
        '<div class="lg:col-span-3 space-y-6">' +
          '<div class="flex flex-wrap items-center justify-between gap-3 bg-white p-3.5 rounded-xl border border-slate-200">' +
            '<div class="flex items-center gap-3">' +
              '<div class="text-xs font-semibold text-slate-700">Showing <span id="gb-explore-count" class="text-brand-600 font-bold">0</span> opportunities</div>' +
              '<div class="flex items-center border border-slate-200 rounded-lg p-0.5 bg-slate-50">' +
                '<button type="button" data-view-mode="grid" class="h-7 px-2.5 rounded text-xs font-bold transition flex items-center gap-1.5 ' + (state.viewMode === 'grid' ? 'bg-white text-blue-700 shadow-2xs border border-slate-200/80' : 'text-slate-600') + '">' + Icons.icon('layout-grid', 'w-3.5 h-3.5') + '<span class="hidden sm:inline">Grid</span></button>' +
                '<button type="button" data-view-mode="map" class="h-7 px-2.5 rounded text-xs font-bold transition flex items-center gap-1.5 ' + (state.viewMode === 'map' ? 'bg-white text-blue-700 shadow-2xs border border-slate-200/80' : 'text-slate-600') + '">' + Icons.icon('map', 'w-3.5 h-3.5') + '<span>Map &amp; Closest</span></button>' +
              '</div>' +
            '</div>' +
            '<div class="flex items-center gap-2">' +
              '<span class="text-xs text-slate-500 font-medium">Sort by:</span>' +
              '<select id="gb-explore-sort" class="text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg py-1.5 px-2.5">' +
                '<option value="newest"' + (state.sortBy === 'newest' ? ' selected' : '') + '>Recently Added</option>' +
                '<option value="urgent"' + (state.sortBy === 'urgent' ? ' selected' : '') + '>Urgent Priority</option>' +
                '<option value="spots"' + (state.sortBy === 'spots' ? ' selected' : '') + '>Most Spots Remaining</option>' +
              '</select>' +
              '<button type="button" id="gb-mobile-filter-toggle" class="lg:hidden p-1.5 text-xs font-medium text-slate-700 bg-slate-100 rounded-lg flex items-center gap-1">' + Icons.icon('filter', 'w-3.5 h-3.5') + '<span>Filters</span></button>' +
            '</div>' +
          '</div>' +
          (state.mobileFilterOpen
            ? '<div class="lg:hidden p-4 bg-white rounded-xl border border-slate-200 space-y-3">' +
                '<div class="flex justify-between items-center pb-2 border-b"><span class="font-bold text-xs">Filter Options</span><button type="button" id="gb-mobile-reset" class="text-xs text-brand-600 font-semibold">Reset</button></div>' +
                '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">' +
                  '<div><label class="block text-slate-500 mb-1">Category</label><select id="gb-mobile-cause" class="w-full p-2 border rounded-lg text-xs"><option value="All">All Causes</option>' +
                    Data.CAUSE_CATEGORIES.map(function (c) { return '<option value="' + esc(c.name) + '"' + (state.selectedCause === c.name ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join('') +
                  '</select></div>' +
                  '<div><label class="block text-slate-500 mb-1">Location</label><select id="gb-mobile-loc" class="w-full p-2 border rounded-lg text-xs">' +
                    '<option value="all">All Locations</option><option value="in-person">In-Person</option><option value="remote">Remote</option><option value="hybrid">Hybrid</option>' +
                  '</select></div>' +
                '</div>' +
              '</div>'
            : '') +
          '<div id="gb-explore-results"></div>' +
        '</div>' +
      '</div>';

    var searchEl = document.getElementById('gb-explore-search');
    if (searchEl) {
      searchEl.addEventListener('input', function () {
        state.searchQuery = searchEl.value;
        renderResultsOnly();
      });
    }
    var clearQ = document.getElementById('gb-explore-clear-q');
    if (clearQ) clearQ.addEventListener('click', function () { state.searchQuery = ''; render(); });
    var sideReset = document.getElementById('gb-sidebar-reset');
    if (sideReset) sideReset.addEventListener('click', clearFilters);
    var mobReset = document.getElementById('gb-mobile-reset');
    if (mobReset) mobReset.addEventListener('click', clearFilters);

    var urgentEl = document.getElementById('gb-urgent-check');
    if (urgentEl) urgentEl.addEventListener('change', function () { state.urgentOnly = urgentEl.checked; renderResultsOnly(); });

    var sortEl = document.getElementById('gb-explore-sort');
    if (sortEl) sortEl.addEventListener('change', function () { state.sortBy = sortEl.value; renderResultsOnly(); });

    var mobToggle = document.getElementById('gb-mobile-filter-toggle');
    if (mobToggle) mobToggle.addEventListener('click', function () { state.mobileFilterOpen = !state.mobileFilterOpen; render(); });

    var mobCause = document.getElementById('gb-mobile-cause');
    if (mobCause) mobCause.addEventListener('change', function () { state.selectedCause = mobCause.value; render(); });

    var mobLoc = document.getElementById('gb-mobile-loc');
    if (mobLoc) {
      mobLoc.value = state.locationFilter;
      mobLoc.addEventListener('change', function () { state.locationFilter = mobLoc.value; render(); });
    }

    renderResultsOnly();
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.addEventListener('click', function (e) {
      var locBtn = e.target && e.target.closest('[data-loc-filter]');
      if (locBtn) { state.locationFilter = locBtn.getAttribute('data-loc-filter'); render(); return; }
      var causeBtn = e.target && e.target.closest('[data-cause-filter]');
      if (causeBtn) { state.selectedCause = causeBtn.getAttribute('data-cause-filter'); render(); return; }
      var modeBtn = e.target && e.target.closest('[data-view-mode]');
      if (modeBtn) { state.viewMode = modeBtn.getAttribute('data-view-mode'); render(); }
    });
    window.addEventListener('giveback:opportunities-changed', renderResultsOnly);
    window.addEventListener('giveback:saved-changed', renderResultsOnly);
    render();
  });
})(window);

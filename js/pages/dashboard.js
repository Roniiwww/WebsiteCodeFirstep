// User Dashboard page controller (My Applications, My Posts + Hours awarding, Badges & Certificate)
(function (global) {
  'use strict';

  var Store = global.GiveBackStore;
  var UI = global.GiveBackUI;
  var Icons = global.GiveBackIcons;
  var esc = Store.escHtml;

  var qs = new URLSearchParams(window.location.search);
  var rawTab = qs.get('tab');
  var activeTab = (rawTab === 'requests' || rawTab === 'organizer') ? 'organizer' : (rawTab === 'profile' ? 'profile' : 'volunteer');
  var confirmDeleteId = null;

  function render() {
    var root = document.getElementById('gb-dashboard-root');
    if (!root) return;
    var user = Store.getUser();

    if (!user) {
      root.innerHTML =
        '<div class="max-w-md mx-auto my-14 p-8 bg-white rounded-3xl border border-slate-200 shadow-xl text-center space-y-5">' +
          '<div class="w-16 h-16 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center mx-auto">' + Icons.icon('user-check', 'w-8 h-8') + '</div>' +
          '<h1 class="text-xl font-bold text-slate-900">Sign In to Access Dashboard</h1>' +
          '<p class="text-xs text-slate-500">Track applications, verify hours, manage your posted volunteer needs, and download service certificates.</p>' +
          '<div class="flex flex-col gap-2.5">' +
            '<button id="gb-dash-signin" type="button" class="w-full py-2.5 px-4 bg-brand-600 text-white font-bold text-xs rounded-xl hover:bg-brand-700 transition">Sign In</button>' +
            '<a href="/signup.html" class="w-full py-2.5 px-4 bg-white border border-slate-300 text-slate-700 font-bold text-xs rounded-xl hover:bg-slate-50 transition">Create Free Account</a>' +
          '</div>' +
        '</div>';
      document.getElementById('gb-dash-signin').addEventListener('click', function () { UI.openAuthModal('signin'); });
      return;
    }

    var allOpps = Store.getOpportunities();
    var allApps = Store.getApplications();
    var myApps = allApps.filter(function (a) { return a.applicantId === user.id || a.applicantEmail === user.email; });
    var myPosts = allOpps.filter(function (o) { return o.organizerId === user.id || o.organizerEmail === user.email; });
    var myPostIds = myPosts.map(function (o) { return o.id; });
    var incomingApps = allApps.filter(function (a) { return myPostIds.indexOf(a.opportunityId) !== -1; });
    var savedIds = Store.getSavedIds();
    var savedOpps = allOpps.filter(function (o) { return savedIds.indexOf(o.id) !== -1; });

    var headerHtml =
      '<div class="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6">' +
        '<div class="flex items-center gap-4">' +
          '<div class="relative">' +
            '<img src="' + esc(user.avatar) + '" alt="' + esc(user.name) + '" class="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 border-brand-500 shadow-md" />' +
            '<span class="absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-500 text-white rounded-full border-2 border-white flex items-center justify-center shadow">' + Icons.icon('shield-check', 'w-3.5 h-3.5') + '</span>' +
          '</div>' +
          '<div class="space-y-1 min-w-0">' +
            '<div class="flex flex-wrap items-center gap-2">' +
              '<h1 class="text-xl sm:text-2xl font-extrabold text-slate-900">' + esc(user.name) + '</h1>' +
              '<span class="text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded-full border border-emerald-200">Unified Account</span>' +
            '</div>' +
            '<p class="text-xs text-slate-500 break-all">' + esc(user.email) + ' • Member since ' + esc(user.joinedDate || 'Today') + '</p>' +
          '</div>' +
        '</div>' +
        '<div class="flex flex-wrap items-center gap-2.5">' +
          '<a href="/store.html" class="px-4 py-2 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-bold text-xs rounded-xl transition flex items-center gap-1.5">' +
            Icons.icon('gift', 'w-4 h-4 text-amber-600') + '<span>Store (' + (user.credits || 0) + ' Credits)</span></a>' +
          '<a href="/request-help.html" class="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl shadow-sm transition flex items-center gap-1.5">' +
            Icons.icon('plus-circle', 'w-4 h-4') + '<span>Post a Need</span></a>' +
          '<a href="/opportunities.html" class="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs rounded-xl transition">Browse Needs</a>' +
        '</div>' +
      '</div>';

    var tabsHtml =
      '<div class="flex overflow-x-auto whitespace-nowrap border-b border-slate-200 gap-4 text-xs sm:text-sm font-semibold">' +
        '<button type="button" data-dash-tab="volunteer" class="pb-3 px-2 border-b-2 transition flex items-center gap-2 shrink-0 ' + (activeTab === 'volunteer' ? 'border-brand-600 text-brand-600' : 'border-transparent text-slate-500 hover:text-slate-800') + '">' + Icons.icon('heart-handshake', 'w-4 h-4') + '<span>My Applications (' + myApps.length + ')</span></button>' +
        '<button type="button" data-dash-tab="organizer" class="pb-3 px-2 border-b-2 transition flex items-center gap-2 shrink-0 ' + (activeTab === 'organizer' ? 'border-brand-600 text-brand-600' : 'border-transparent text-slate-500 hover:text-slate-800') + '">' + Icons.icon('file-text', 'w-4 h-4') + '<span>My Posts (' + myPosts.length + ')</span></button>' +
        '<button type="button" data-dash-tab="profile" class="pb-3 px-2 border-b-2 transition flex items-center gap-2 shrink-0 ' + (activeTab === 'profile' ? 'border-brand-600 text-brand-600' : 'border-transparent text-slate-500 hover:text-slate-800') + '">' + Icons.icon('award', 'w-4 h-4') + '<span>Badges &amp; Hours</span></button>' +
      '</div>';

    var bodyHtml = '';

    if (activeTab === 'volunteer') {
      var appsCards = myApps.length
        ? myApps.map(function (app) {
            var parentOpp = allOpps.find(function (o) { return o.id === app.opportunityId; });
            var tgt = (parentOpp && parentOpp.targetHours != null) ? parentOpp.targetHours : Store.DEFAULT_TARGET_HOURS;
            var logged = app.loggedHours || 0;
            var pct = Math.min(100, Math.round((logged / tgt) * 100));
            var badgeCls = app.status === 'accepted' ? 'bg-emerald-100 text-emerald-800' : (app.status === 'declined' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800');
            return '<div class="p-5 bg-white rounded-2xl border border-slate-200 space-y-3">' +
              '<div class="flex flex-wrap items-center justify-between gap-2">' +
                '<div><a href="' + UI.pageUrl('detail', { id: app.opportunityId }) + '" class="font-bold text-sm text-slate-900 hover:text-blue-600">' + esc(app.opportunityTitle) + '</a><div class="text-xs text-slate-500">' + esc(app.organizationName) + ' • ' + esc(app.opportunityLocation) + '</div></div>' +
                '<span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ' + badgeCls + '">' + esc(app.status) + '</span>' +
              '</div>' +
              '<div class="space-y-1">' +
                '<div class="flex justify-between text-[11px] font-semibold text-slate-600"><span>Logged Hours: ' + logged + ' / ' + tgt + ' hrs</span><span class="text-emerald-700">' + (app.creditsAwarded || 0) + ' credits earned</span></div>' +
                '<div class="w-full h-2 bg-slate-100 rounded-full overflow-hidden"><div class="h-full bg-emerald-500 rounded-full" style="width:' + pct + '%"></div></div>' +
              '</div>' +
            '</div>';
          }).join('')
        : '<div class="p-8 bg-white rounded-2xl border border-dashed border-slate-200 text-center space-y-3"><p class="text-sm text-slate-500">You have not applied to any volunteer opportunities yet.</p><a href="/opportunities.html" class="inline-flex px-4 py-2 rounded-xl bg-brand-600 text-white text-xs font-bold">Browse Opportunities</a></div>';

      var savedGrid = savedOpps.length
        ? '<div class="space-y-3"><h2 class="text-lg font-extrabold text-slate-900">Saved Opportunities (' + savedOpps.length + ')</h2><div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">' + savedOpps.map(UI.renderOpportunityCard).join('') + '</div></div>'
        : '';

      bodyHtml =
        '<div class="grid grid-cols-2 lg:grid-cols-4 gap-4">' +
          '<div class="bg-white p-5 rounded-2xl border border-slate-200"><div class="text-xs text-slate-500">Total Hours Logged</div><div class="text-2xl font-extrabold text-slate-900 mt-1">' + (user.hoursLogged || 0) + ' hrs</div></div>' +
          '<div class="bg-white p-5 rounded-2xl border border-slate-200"><div class="text-xs text-slate-500">Available Credits</div><div class="text-2xl font-extrabold text-emerald-600 mt-1">' + (user.credits || 0) + '</div></div>' +
          '<div class="bg-white p-5 rounded-2xl border border-slate-200"><div class="text-xs text-slate-500">Applications</div><div class="text-2xl font-extrabold text-blue-600 mt-1">' + myApps.length + '</div></div>' +
          '<div class="bg-white p-5 rounded-2xl border border-slate-200"><div class="text-xs text-slate-500">Saved Needs</div><div class="text-2xl font-extrabold text-rose-600 mt-1">' + savedOpps.length + '</div></div>' +
        '</div>' +
        '<div class="space-y-3"><h2 class="text-lg font-extrabold text-slate-900">Your Applications</h2>' + appsCards + '</div>' +
        savedGrid;
    } else if (activeTab === 'organizer') {
      var postsHtml = myPosts.length
        ? myPosts.map(function (opp) {
            var tgt = opp.targetHours != null ? opp.targetHours : Store.DEFAULT_TARGET_HOURS;
            var delCtrl = confirmDeleteId === opp.id
              ? '<div class="flex gap-1.5"><button type="button" data-confirm-del="' + esc(opp.id) + '" class="px-2.5 py-1 rounded-lg bg-rose-600 text-white text-[11px] font-bold">Confirm</button><button type="button" id="gb-cancel-del" class="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs">Cancel</button></div>'
              : '<button type="button" data-ask-del="' + esc(opp.id) + '" class="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 border border-rose-200 text-[11px] font-bold">Remove Post</button>';
            return '<div class="p-5 bg-white rounded-2xl border border-slate-200 space-y-4">' +
              '<div class="flex items-start justify-between gap-2"><div><a href="' + UI.pageUrl('detail', { id: opp.id }) + '" class="font-bold text-sm text-slate-900 hover:text-blue-600">' + esc(opp.title) + '</a><p class="text-xs text-slate-500">' + esc(opp.city + ', ' + opp.state) + ' • ' + opp.spotsFilled + '/' + opp.spotsNeeded + ' spots</p></div>' + delCtrl + '</div>' +
              '<form data-target-form="' + esc(opp.id) + '" class="p-3 bg-slate-50 rounded-xl border border-slate-200 flex flex-wrap items-center gap-2 text-xs">' +
                '<span class="font-bold text-slate-700">Target Hours Goal:</span>' +
                '<input type="number" step="0.5" min="0.5" max="500" value="' + tgt + '" class="w-20 px-2 py-1 border border-slate-300 rounded-lg font-bold bg-white" />' +
                '<button type="submit" class="px-3 py-1 bg-emerald-600 text-white font-bold rounded-lg">Save Target</button>' +
                '<span class="text-emerald-700 font-semibold ml-auto">' + Math.round(tgt * Store.CREDITS_PER_HOUR) + ' credits at goal</span>' +
              '</form>' +
            '</div>';
          }).join('')
        : '<div class="p-8 bg-white rounded-2xl border border-dashed border-slate-200 text-center space-y-3"><p class="text-sm text-slate-500">You have not posted any volunteer requests yet.</p><a href="/request-help.html" class="inline-flex px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold">Post a Request</a></div>';

      var incHtml = incomingApps.length
        ? incomingApps.map(function (app) {
            return '<div class="p-5 bg-white rounded-2xl border border-slate-200 space-y-3">' +
              '<div class="flex flex-wrap items-center justify-between gap-3">' +
                '<div class="flex items-center gap-3"><img src="' + esc(app.applicantAvatar) + '" alt="' + esc(app.applicantName) + '" class="w-10 h-10 rounded-full border border-slate-200 object-cover" /><div><div class="font-bold text-sm text-slate-900">' + esc(app.applicantName) + ' <span class="text-[10px] uppercase px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">' + esc(app.status) + '</span></div><div class="text-xs text-slate-500">For: ' + esc(app.opportunityTitle) + ' • ' + esc(app.applicantEmail) + '</div></div></div>' +
                '<div class="flex gap-2">' +
                  '<button type="button" data-app-status="accepted" data-app-id="' + esc(app.id) + '" class="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold">Accept</button>' +
                  '<button type="button" data-app-status="declined" data-app-id="' + esc(app.id) + '" class="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold">Decline</button>' +
                '</div>' +
              '</div>' +
              '<form data-hours-form="' + esc(app.id) + '" class="p-3 bg-emerald-50/60 border border-emerald-200 rounded-xl flex flex-wrap items-center gap-2 text-xs">' +
                '<span class="font-bold text-emerald-900">Award Verified Hours:</span>' +
                '<input type="number" min="0" max="500" step="0.5" value="' + (app.loggedHours || 0) + '" class="w-20 px-2 py-1 border border-emerald-300 rounded-lg font-bold bg-white" />' +
                '<button type="submit" class="px-3 py-1 bg-emerald-600 text-white font-bold rounded-lg">Update Hours &amp; Credits</button>' +
                '<span class="text-emerald-800 font-semibold ml-auto">' + (app.creditsAwarded || 0) + ' credits awarded</span>' +
              '</form>' +
            '</div>';
          }).join('')
        : '<p class="text-xs text-slate-500 p-4 bg-white rounded-2xl border border-slate-200">No volunteer applications received yet.</p>';

      bodyHtml =
        '<div class="space-y-4"><h2 class="text-lg font-extrabold text-slate-900">Your Posted Requests (' + myPosts.length + ')</h2><div class="space-y-4">' + postsHtml + '</div></div>' +
        '<div class="space-y-4"><h2 class="text-lg font-extrabold text-slate-900">Incoming Volunteer Applicants (' + incomingApps.length + ')</h2><div class="space-y-4">' + incHtml + '</div></div>';
    } else {
      bodyHtml =
        '<div class="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm space-y-6">' +
          '<div class="border-2 border-dashed border-blue-200 rounded-2xl p-8 text-center space-y-4 bg-gradient-to-br from-blue-50/40 via-white to-emerald-50/40">' +
            '<div class="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center mx-auto shadow">' + Icons.icon('award', 'w-7 h-7') + '</div>' +
            '<div class="text-xs font-bold uppercase tracking-widest text-blue-700">Official GiveBack Volunteer Certificate</div>' +
            '<h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900">' + esc(user.name) + '</h2>' +
            '<p class="text-sm text-slate-600 max-w-lg mx-auto">Has contributed <strong class="text-emerald-700">' + (user.hoursLogged || 0) + ' verified community service hours</strong> and earned <strong class="text-blue-700">' + (user.credits || 0) + ' store credits</strong> on GiveBack.</p>' +
            '<button id="gb-print-cert" type="button" class="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center gap-2 transition">' + Icons.icon('printer', 'w-4 h-4') + '<span>Print Service Certificate</span></button>' +
          '</div>' +
        '</div>';
    }

    root.innerHTML = headerHtml + tabsHtml + bodyHtml;

    var printBtn = document.getElementById('gb-print-cert');
    if (printBtn) printBtn.addEventListener('click', function () { window.print(); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.addEventListener('click', function (e) {
      var tab = e.target && e.target.closest('[data-dash-tab]');
      if (tab) { activeTab = tab.getAttribute('data-dash-tab'); render(); return; }

      var askDel = e.target && e.target.closest('[data-ask-del]');
      if (askDel) { confirmDeleteId = askDel.getAttribute('data-ask-del'); render(); return; }

      if (e.target && e.target.id === 'gb-cancel-del') { confirmDeleteId = null; render(); return; }

      var confDel = e.target && e.target.closest('[data-confirm-del]');
      if (confDel) { Store.deleteOpportunity(confDel.getAttribute('data-confirm-del')); confirmDeleteId = null; render(); return; }

      var statBtn = e.target && e.target.closest('[data-app-status]');
      if (statBtn) { Store.updateApplicationStatus(statBtn.getAttribute('data-app-id'), statBtn.getAttribute('data-app-status')); render(); }
    });

    document.addEventListener('submit', function (e) {
      var tForm = e.target && e.target.closest('[data-target-form]');
      if (tForm) {
        e.preventDefault();
        var inp = tForm.querySelector('input[type="number"]');
        if (inp) Store.updateOpportunityTargetHours(tForm.getAttribute('data-target-form'), Number(inp.value));
        render();
        return;
      }
      var hForm = e.target && e.target.closest('[data-hours-form]');
      if (hForm) {
        e.preventDefault();
        var hinp = hForm.querySelector('input[type="number"]');
        if (hinp) Store.setVolunteerHours(hForm.getAttribute('data-hours-form'), Number(hinp.value));
        render();
      }
    });

    window.addEventListener('giveback:auth-changed', render);
    window.addEventListener('giveback:applications-changed', render);
    window.addEventListener('giveback:opportunities-changed', render);
    window.addEventListener('giveback:saved-changed', render);
    render();
  });
})(window);

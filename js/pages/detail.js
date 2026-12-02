// Opportunity Detail page controller (?id=... or fallback to first opportunity)
(function (global) {
  'use strict';

  var Store = global.GiveBackStore;
  var UI = global.GiveBackUI;
  var Icons = global.GiveBackIcons;
  var esc = Store.escHtml;

  var confirmingRemove = false;

  function render() {
    var root = document.getElementById('gb-detail-root');
    if (!root) return;

    var qs = new URLSearchParams(window.location.search);
    var id = qs.get('id');
    var opps = Store.getOpportunities();
    var opp = (id ? Store.getOpportunityById(id) : null) || opps[0];

    if (!opp) {
      root.innerHTML =
        '<div class="p-12 text-center bg-white rounded-3xl border border-slate-200 space-y-4">' +
          '<h1 class="text-xl font-extrabold text-slate-900">Opportunity Not Found</h1>' +
          '<p class="text-xs text-slate-500">This volunteer listing may have been removed by its organizer.</p>' +
          '<a href="/opportunities.html" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold">Back to Opportunities</a>' +
        '</div>';
      return;
    }

    document.title = opp.title + ' — GiveBack';
    var user = Store.getUser();
    var isOwner = Boolean(user && (opp.organizerId === user.id || opp.organizerEmail === user.email));
    var isSaved = Store.getSavedIds().indexOf(opp.id) !== -1;
    var fillPct = Math.min(100, Math.round((opp.spotsFilled / Math.max(1, opp.spotsNeeded)) * 100));
    var targetHrs = opp.targetHours != null ? opp.targetHours : Store.DEFAULT_TARGET_HOURS;

    var ownerActions = '';
    if (isOwner) {
      ownerActions = confirmingRemove
        ? '<div class="flex items-center gap-1.5">' +
            '<button id="gb-detail-confirm-del" type="button" class="px-3 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition shadow-sm">Confirm Remove</button>' +
            '<button id="gb-detail-cancel-del" type="button" class="px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-600 hover:bg-slate-50 transition shadow-sm">Cancel</button>' +
          '</div>'
        : '<button id="gb-detail-del" type="button" class="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-rose-200 bg-rose-50 text-xs font-bold text-rose-700 hover:bg-rose-100 transition shadow-sm">' +
            Icons.icon('trash-2', 'w-3.5 h-3.5') + '<span>Remove Post</span></button>';
    }

    var respHtml = (opp.responsibilities && opp.responsibilities.length)
      ? '<div class="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">' +
          '<h2 class="text-xl font-bold text-slate-900">Key Volunteer Responsibilities</h2>' +
          '<ul class="space-y-2.5">' +
            opp.responsibilities.map(function (r) {
              return '<li class="flex items-start gap-3 text-sm text-slate-600">' +
                '<div class="w-5 h-5 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center shrink-0 mt-0.5">' + Icons.icon('check', 'w-3.5 h-3.5') + '</div>' +
                '<span>' + esc(r) + '</span></li>';
            }).join('') +
          '</ul></div>'
      : '';

    var reqHtml = (opp.requirements && opp.requirements.length)
      ? '<div class="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">' +
          '<h2 class="text-xl font-bold text-slate-900">Requirements &amp; Qualifications</h2>' +
          '<ul class="space-y-2.5">' +
            opp.requirements.map(function (r, idx) {
              return '<li class="flex items-start gap-3 text-sm text-slate-600">' +
                '<div class="w-5 h-5 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">' + (idx + 1) + '</div>' +
                '<span>' + esc(r) + '</span></li>';
            }).join('') +
          '</ul></div>'
      : '';

    var perksHtml = (opp.perks && opp.perks.length)
      ? '<div class="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">' +
          '<div class="flex items-center gap-2 text-brand-600">' + Icons.icon('gift', 'w-5 h-5') + '<h2 class="text-xl font-bold text-slate-900">Volunteer Perks &amp; Amenities</h2></div>' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
            opp.perks.map(function (p) {
              return '<div class="p-3 bg-brand-50/50 border border-brand-100 rounded-xl text-xs font-semibold text-brand-800 flex items-center gap-2">' +
                Icons.icon('check-circle', 'w-4 h-4 text-brand-500 shrink-0') + '<span>' + esc(p) + '</span></div>';
            }).join('') +
          '</div></div>'
      : '';

    root.innerHTML =
      '<div class="flex flex-wrap items-center justify-between gap-2">' +
        '<a href="/opportunities.html" class="flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-white px-3 py-2 rounded-xl border border-slate-200 transition shadow-sm">' +
          Icons.icon('arrow-left', 'w-4 h-4') + '<span>Back to Opportunities</span>' +
        '</a>' +
        '<div class="flex flex-wrap items-center gap-2">' +
          ownerActions +
          '<button id="gb-detail-share" type="button" class="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 transition shadow-sm">' +
            Icons.icon('share-2', 'w-3.5 h-3.5') + '<span>Share</span>' +
          '</button>' +
          '<button type="button" data-save-opp="' + esc(opp.id) + '" class="flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold transition shadow-sm ' +
            (isSaved ? 'bg-rose-50 border-rose-200 text-rose-600' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50') + '">' +
            Icons.icon('bookmark', 'w-3.5 h-3.5' + (isSaved ? ' fill-rose-500 text-rose-500' : '')) + '<span>' + (isSaved ? 'Saved' : 'Save') + '</span>' +
          '</button>' +
        '</div>' +
      '</div>' +

      '<div class="relative rounded-3xl overflow-hidden h-72 sm:h-96 shadow-lg bg-slate-900">' +
        '<img src="' + esc(opp.bannerImage) + '" alt="' + esc(opp.title) + '" class="w-full h-full object-cover opacity-85" />' +
        '<div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>' +
        '<div class="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white">' +
          '<div class="space-y-2 max-w-2xl">' +
            '<div class="flex items-center gap-2 flex-wrap">' +
              (opp.isUrgent ? '<span class="px-3 py-1 rounded-full text-xs font-bold bg-coral-500 text-white shadow flex items-center gap-1">' + Icons.icon('flame', 'w-3.5 h-3.5') + '<span>Urgent Need</span></span>' : '') +
              '<span class="px-3 py-1 rounded-full text-xs font-semibold bg-white/20 backdrop-blur-md">' + esc(opp.cause) + '</span>' +
              '<span class="px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/80 backdrop-blur-md text-white">' + esc(opp.organizerType) + '</span>' +
              ((opp.isDirectRequest || opp.organizerType === 'Individual in Need') ? '<span class="px-3 py-1 rounded-full text-xs font-bold bg-amber-500 text-white shadow-md">Citizen Volunteer Request</span>' : '') +
            '</div>' +
            '<h1 class="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">' + esc(opp.title) + '</h1>' +
            '<div class="flex items-center gap-3 text-xs sm:text-sm text-slate-200">' +
              '<span class="font-semibold text-white flex items-center gap-1">' + esc(opp.organization) + Icons.icon('check-circle', 'w-4 h-4 text-emerald-400') + '</span>' +
              '<span>•</span><span>Posted on ' + esc(opp.createdAt) + '</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="grid grid-cols-1 lg:grid-cols-3 gap-8">' +
        '<div class="lg:col-span-2 space-y-8">' +
          '<div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm grid grid-cols-2 sm:grid-cols-4 gap-4 text-slate-700">' +
            '<div class="space-y-1"><span class="text-xs text-slate-400 font-medium block">Location</span><div class="text-xs sm:text-sm font-bold flex items-center gap-1.5 text-slate-900">' +
              (opp.locationType === 'remote' ? Icons.icon('globe', 'w-4 h-4 text-blue-500 shrink-0') + '<span>Remote / Online</span>' : Icons.icon('map-pin', 'w-4 h-4 text-emerald-600 shrink-0') + '<span class="truncate">' + esc(opp.city + ', ' + (opp.country || opp.state)) + '</span>') +
            '</div></div>' +
            '<div class="space-y-1"><span class="text-xs text-slate-400 font-medium block">Start Date</span><div class="text-xs sm:text-sm font-bold flex items-center gap-1.5 text-slate-900">' + Icons.icon('calendar', 'w-4 h-4 text-slate-500 shrink-0') + '<span>' + esc(opp.startDate) + '</span></div></div>' +
            '<div class="space-y-1"><span class="text-xs text-slate-400 font-medium block">Commitment</span><div class="text-xs sm:text-sm font-bold flex items-center gap-1.5 text-slate-900">' + Icons.icon('clock', 'w-4 h-4 text-slate-500 shrink-0') + '<span>' + esc(opp.commitmentHours) + '</span></div></div>' +
            '<div class="space-y-1"><span class="text-xs text-slate-400 font-medium block">Availability</span><div class="text-xs sm:text-sm font-bold flex items-center gap-1.5 text-brand-600">' + Icons.icon('users', 'w-4 h-4 text-brand-500 shrink-0') + '<span>' + Math.max(0, opp.spotsNeeded - opp.spotsFilled) + ' spots left</span></div></div>' +
          '</div>' +

          '<div class="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">' +
            '<h2 class="text-xl font-bold text-slate-900">About this Volunteer Initiative</h2>' +
            '<p class="text-slate-600 text-sm leading-relaxed whitespace-pre-line">' + esc(opp.description) + '</p>' +
          '</div>' +
          respHtml + reqHtml + perksHtml +
          '<div class="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-3">' +
            '<h2 class="text-base font-bold text-slate-900">Desired Skills &amp; Experience</h2>' +
            '<div class="flex flex-wrap gap-2">' +
              (opp.skillsNeeded || []).map(function (s) {
                return '<span class="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 font-semibold text-xs border border-slate-200">' + esc(s) + '</span>';
              }).join('') +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="space-y-6">' +
          '<div class="bg-white p-6 rounded-3xl border border-slate-200 shadow-xl space-y-6 lg:sticky lg:top-24">' +
            '<div class="space-y-2">' +
              '<div class="flex justify-between text-xs text-slate-500"><span class="font-semibold text-slate-700">Roster Capacity</span><span class="font-bold text-brand-600">' + fillPct + '% filled</span></div>' +
              '<div class="w-full bg-slate-100 rounded-full h-2 overflow-hidden"><div class="bg-brand-500 h-full rounded-full" style="width:' + fillPct + '%"></div></div>' +
              '<p class="text-[11px] text-slate-500 text-center">' + opp.spotsFilled + ' confirmed volunteers • ' + Math.max(0, opp.spotsNeeded - opp.spotsFilled) + ' spots remaining</p>' +
            '</div>' +
            '<button type="button" data-apply-opp="' + esc(opp.id) + '" class="w-full py-3.5 px-4 bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-brand-600/20 transition flex items-center justify-center gap-2">' +
              Icons.icon('heart-handshake', 'w-5 h-5') + '<span>Apply for this Opportunity</span>' +
            '</button>' +
            '<div class="pt-4 border-t border-slate-100 space-y-3">' +
              '<div class="flex items-center gap-2 text-xs text-slate-600">' + Icons.icon('shield-check', 'w-4 h-4 text-emerald-500') + '<span>Verified Registered Initiator</span></div>' +
              '<div class="flex items-center gap-2 text-xs text-slate-600">' + Icons.icon('check', 'w-4 h-4 text-brand-500') + '<span>Service hour certificate granted upon completion</span></div>' +
              '<div class="flex items-center gap-2 text-xs text-emerald-700 font-semibold">' + Icons.icon('gift', 'w-4 h-4 text-emerald-600 shrink-0') + '<span>Target ' + targetHrs + ' hrs unlocks ' + Math.round(targetHrs * Store.CREDITS_PER_HOUR) + '+ store credits (1 hr = 10 credits)</span></div>' +
            '</div>' +
            '<div class="pt-4 border-t border-slate-100">' +
              '<span class="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-3">Hosted by</span>' +
              '<div class="flex items-center gap-3">' +
                (opp.organizationLogo
                  ? '<img src="' + esc(opp.organizationLogo) + '" alt="' + esc(opp.organization) + '" class="w-12 h-12 rounded-2xl object-cover border border-slate-200" />'
                  : '<div class="w-12 h-12 rounded-2xl bg-brand-500 text-white font-bold text-lg flex items-center justify-center">' + esc(opp.organization.charAt(0)) + '</div>') +
                '<div><h4 class="font-bold text-sm text-slate-900 leading-snug">' + esc(opp.organization) + '</h4><p class="text-xs text-slate-500">' + esc(opp.organizerName) + '</p></div>' +
              '</div>' +
              (opp.contactPhone
                ? '<div class="mt-4 pt-3 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">' +
                    '<div class="flex items-center gap-2">' + Icons.icon('phone', 'w-3.5 h-3.5 text-slate-400') + '<span>' + esc(opp.contactPhone) + '</span></div>' +
                    '<div class="flex items-center gap-2">' + Icons.icon('mail', 'w-3.5 h-3.5 text-slate-400') + '<span>' + esc(opp.organizerEmail) + '</span></div>' +
                  '</div>'
                : '') +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    var shareBtn = document.getElementById('gb-detail-share');
    if (shareBtn) {
      shareBtn.addEventListener('click', function () {
        navigator.clipboard.writeText(window.location.href).catch(function () {});
        shareBtn.innerHTML = Icons.icon('check', 'w-3.5 h-3.5 text-emerald-600') + '<span>Copied Link</span>';
      });
    }
    var delBtn = document.getElementById('gb-detail-del');
    if (delBtn) delBtn.addEventListener('click', function () { confirmingRemove = true; render(); });
    var cancelDel = document.getElementById('gb-detail-cancel-del');
    if (cancelDel) cancelDel.addEventListener('click', function () { confirmingRemove = false; render(); });
    var confirmDel = document.getElementById('gb-detail-confirm-del');
    if (confirmDel) {
      confirmDel.addEventListener('click', function () {
        Store.deleteOpportunity(opp.id);
        window.location.href = '/opportunities.html';
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    window.addEventListener('giveback:saved-changed', render);
    window.addEventListener('giveback:auth-changed', render);
    window.addEventListener('giveback:opportunities-changed', render);
    render();
  });
})(window);

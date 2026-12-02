// Request Help page controller (Auth gate + 3-step Post Need form + live banner presets)
(function (global) {
  'use strict';

  var Data = global.GiveBackData;
  var Store = global.GiveBackStore;
  var UI = global.GiveBackUI;
  var Icons = global.GiveBackIcons;
  var esc = Store.escHtml;

  var BANNER_PRESETS = [
    { label: 'Food & Relief', url: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1000&q=80' },
    { label: 'Education & Youth', url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=80' },
    { label: 'Environment & Cleanups', url: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1000&q=80' },
    { label: 'Elder & Home Support', url: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=1000&q=80' },
    { label: 'Animal Rescue', url: 'https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&w=1000&q=80' },
    { label: 'Tech & Remote Help', url: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1000&q=80' }
  ];

  var selectedBanner = BANNER_PRESETS[0].url;
  var createdOpp = null;

  function render() {
    var root = document.getElementById('gb-request-root');
    if (!root) return;
    var user = Store.getUser();

    if (!user) {
      root.innerHTML =
        '<div class="max-w-md mx-auto my-12 p-8 bg-white rounded-3xl border border-slate-200 shadow-xl text-center space-y-5">' +
          '<div class="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">' + Icons.icon('heart-handshake', 'w-8 h-8') + '</div>' +
          '<h1 class="text-xl font-bold text-slate-900">Sign In to Request Help</h1>' +
          '<p class="text-xs text-slate-500 leading-relaxed">Posting volunteer requests requires an active GiveBack account to protect community trust and connect directly with helpers.</p>' +
          '<div class="flex flex-col gap-2.5 pt-2">' +
            '<button id="gb-req-signin" type="button" class="w-full py-2.5 px-4 bg-emerald-600 text-white font-bold text-xs rounded-xl shadow-sm hover:bg-emerald-700 transition">Sign In to Existing Account</button>' +
            '<button id="gb-req-signup" type="button" class="w-full py-2.5 px-4 bg-white border border-slate-300 text-slate-700 font-bold text-xs rounded-xl shadow-sm hover:bg-slate-50 transition">Sign Up for a New Account</button>' +
          '</div>' +
        '</div>';

      document.getElementById('gb-req-signin').addEventListener('click', function () { UI.openAuthModal('signin'); });
      document.getElementById('gb-req-signup').addEventListener('click', function () { UI.openAuthModal('signup'); });
      return;
    }

    if (createdOpp) {
      root.innerHTML =
        '<div class="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl text-center space-y-6">' +
          '<div class="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto ring-8 ring-emerald-50">' + Icons.icon('check-circle', 'w-10 h-10') + '</div>' +
          '<div class="space-y-2 max-w-md mx-auto">' +
            '<h1 class="text-2xl font-bold text-slate-900">Your Volunteer Request is Live!</h1>' +
            '<p class="text-xs sm:text-sm text-slate-600">"<span class="font-semibold text-slate-800">' + esc(createdOpp.title) + '</span>" has been published to the GiveBack network.</p>' +
          '</div>' +
          '<div class="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">' +
            '<a href="' + UI.pageUrl('detail', { id: createdOpp.id }) + '" class="w-full sm:w-auto px-6 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-semibold text-xs rounded-xl shadow transition">View Live Listing</a>' +
            '<a href="/dashboard.html?tab=organizer" class="w-full sm:w-auto px-6 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs rounded-xl transition">Go to Organizer Dashboard</a>' +
          '</div>' +
        '</div>';
      return;
    }

    var causeOpts = Data.CAUSE_CATEGORIES.map(function (c) {
      return '<option value="' + esc(c.name) + '">' + esc(c.name) + '</option>';
    }).join('');

    var presetsHtml = BANNER_PRESETS.map(function (p) {
      var active = selectedBanner === p.url;
      return '<button type="button" data-banner-url="' + esc(p.url) + '" class="relative rounded-xl overflow-hidden h-16 border-2 transition ' +
        (active ? 'border-brand-500 ring-2 ring-brand-300' : 'border-transparent opacity-70 hover:opacity-100') + '">' +
        '<img src="' + esc(p.url) + '" alt="' + esc(p.label) + '" class="w-full h-full object-cover" />' +
        '<div class="absolute inset-0 bg-black/40 flex items-center justify-center p-1"><span class="text-[10px] font-bold text-white text-center">' + esc(p.label) + '</span></div>' +
      '</button>';
    }).join('');

    var today = new Date().toISOString().split('T')[0];

    root.innerHTML =
      '<div class="text-center space-y-2">' +
        '<span class="text-xs font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">Request Assistance</span>' +
        '<h1 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Post a Volunteer Request</h1>' +
        '<p class="text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">Whether you represent a nonprofit, community garden, school, or an individual needing a hand, we connect you with helpers.</p>' +
      '</div>' +

      '<form id="gb-request-form" class="bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-xl space-y-8">' +
        '<div class="space-y-4">' +
          '<h2 class="text-base font-bold text-slate-900 border-b pb-2 flex items-center gap-2"><span class="w-6 h-6 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-xs font-bold">1</span>Opportunity Overview</h2>' +
          '<div><label class="block text-xs font-semibold text-slate-700 mb-1">Opportunity Title *</label><input id="gb-req-title" type="text" required placeholder="e.g. Weekend Food Rescue Volunteer, Coding Tutor" class="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500" /></div>' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">' +
            '<div><label class="block text-xs font-semibold text-slate-700 mb-1">Requester Entity Type *</label><select id="gb-req-orgtype" class="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl bg-white"><option value="Nonprofit">Registered Nonprofit / Charity</option><option value="Community Group">Community Group / Grassroots</option><option value="Individual in Need">Individual in Need (Neighbor / Family)</option><option value="School">School / Educational Group</option><option value="Healthcare">Healthcare Clinic / Hospital</option></select></div>' +
            '<div><label class="block text-xs font-semibold text-slate-700 mb-1">Cause &amp; Category *</label><select id="gb-req-cause" class="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl bg-white">' + causeOpts + '</select></div>' +
          '</div>' +
          '<div class="grid grid-cols-1 sm:grid-cols-3 gap-4">' +
            '<div><label class="block text-xs font-semibold text-slate-700 mb-1">Organization / Requester *</label><input id="gb-req-org" type="text" required value="' + esc(user.organizationName || user.name || '') + '" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl" /></div>' +
            '<div><label class="block text-xs font-semibold text-slate-700 mb-1">Contact Email *</label><input id="gb-req-email" type="email" required value="' + esc(user.email || '') + '" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl" /></div>' +
            '<div><label class="block text-xs font-semibold text-slate-700 mb-1">Contact Phone</label><input id="gb-req-phone" type="tel" value="' + esc(user.phone || '') + '" placeholder="+389 70 000 000" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl" /></div>' +
          '</div>' +
          '<div><label class="block text-xs font-semibold text-slate-700 mb-1">Detailed Description of the Need *</label><textarea id="gb-req-desc" rows="4" required placeholder="Explain the background and the impact volunteers will make..." class="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl resize-none"></textarea></div>' +
        '</div>' +

        '<div class="space-y-4">' +
          '<h2 class="text-base font-bold text-slate-900 border-b pb-2 flex items-center gap-2"><span class="w-6 h-6 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-xs font-bold">2</span>Location, Capacity &amp; Schedule</h2>' +
          '<div class="grid grid-cols-1 sm:grid-cols-3 gap-4">' +
            '<div><label class="block text-xs font-semibold text-slate-700 mb-1">Location Type *</label><select id="gb-req-loctype" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl bg-white"><option value="in-person">In-Person at Site</option><option value="remote">100% Online / Remote</option><option value="hybrid">Hybrid (Flexible)</option></select></div>' +
            '<div><label class="block text-xs font-semibold text-slate-700 mb-1">Target Start Date *</label><input id="gb-req-date" type="date" required value="' + today + '" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl" /></div>' +
            '<div><label class="block text-xs font-semibold text-slate-700 mb-1">Estimated Commitment *</label><input id="gb-req-commit" type="text" required placeholder="e.g. 3 hrs / Saturday" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl" /></div>' +
          '</div>' +
          '<div id="gb-req-addr-row" class="grid grid-cols-1 sm:grid-cols-3 gap-4">' +
            '<div><label class="block text-xs font-semibold text-slate-700 mb-1">Street Address</label><input id="gb-req-addr" type="text" placeholder="Optional street address" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl" /></div>' +
            '<div><label class="block text-xs font-semibold text-slate-700 mb-1">City *</label><input id="gb-req-city" type="text" required placeholder="e.g. Skopje" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl" /></div>' +
            '<div><label class="block text-xs font-semibold text-slate-700 mb-1">State / Country *</label><input id="gb-req-state" type="text" required placeholder="e.g. North Macedonia" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl" /></div>' +
          '</div>' +
          '<div class="grid grid-cols-1 sm:grid-cols-3 gap-4">' +
            '<div><label class="block text-xs font-semibold text-slate-700 mb-1">Volunteers Needed *</label><input id="gb-req-spots" type="number" min="1" max="500" required value="5" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl" /></div>' +
            '<div><label class="block text-xs font-semibold text-slate-700 mb-1">Target Hours for Credits *</label><input id="gb-req-hours" type="number" min="0.5" max="500" step="0.5" required value="5" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl" /><span id="gb-req-credit-hint" class="text-[11px] text-emerald-700 font-medium block mt-1">Unlocks 50 credits at goal (1 hr = 10 credits)</span></div>' +
            '<div class="flex items-center pt-4"><label class="flex items-center gap-2.5 cursor-pointer"><input id="gb-req-urgent" type="checkbox" class="w-5 h-5 text-coral-600 rounded border-slate-300" /><div><span class="text-xs font-bold text-slate-800 flex items-center gap-1.5">' + Icons.icon('flame', 'w-4 h-4 text-coral-500') + '<span>Mark as Urgent Need</span></span><span class="text-[11px] text-slate-500 block">Promotes listing to urgent banner.</span></div></label></div>' +
          '</div>' +
        '</div>' +

        '<div class="space-y-4">' +
          '<h2 class="text-base font-bold text-slate-900 border-b pb-2 flex items-center gap-2"><span class="w-6 h-6 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-xs font-bold">3</span>Expectations &amp; Skills</h2>' +
          '<div><label class="block text-xs font-semibold text-slate-700 mb-1">Volunteer Responsibilities (One per line)</label><textarea id="gb-req-resp" rows="3" placeholder="Sort produce and inspect packages&#10;Distribute boxes to families" class="w-full px-3 py-2 text-xs font-mono border border-slate-300 rounded-xl resize-none"></textarea></div>' +
          '<div><label class="block text-xs font-semibold text-slate-700 mb-1">Requirements (One per line)</label><textarea id="gb-req-reqs" rows="2" placeholder="Comfortable standing for 2 hours" class="w-full px-3 py-2 text-xs font-mono border border-slate-300 rounded-xl resize-none"></textarea></div>' +
          '<div><label class="block text-xs font-semibold text-slate-700 mb-1">Desired Skills (Comma-separated)</label><input id="gb-req-skills" type="text" placeholder="Communication, Teamwork, Food Prep" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl" /></div>' +
          '<div><label class="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5">' + Icons.icon('image', 'w-3.5 h-3.5 text-slate-400') + '<span>Select Banner Image</span></label><div id="gb-req-presets" class="grid grid-cols-2 sm:grid-cols-3 gap-2">' + presetsHtml + '</div></div>' +
        '</div>' +

        '<div class="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">' +
          '<div class="text-xs text-slate-500 flex items-center gap-1.5">' + Icons.icon('shield-check', 'w-4 h-4 text-emerald-500 shrink-0') + '<span>Listings are immediately visible under GiveBack safety terms.</span></div>' +
          '<button type="submit" class="w-full sm:w-auto px-8 py-3.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-brand-600/25 transition flex items-center justify-center gap-2">' +
            Icons.icon('plus-circle', 'w-4 h-4') + '<span>Publish Volunteer Request</span>' +
          '</button>' +
        '</div>' +
      '</form>';

    var locSel = document.getElementById('gb-req-loctype');
    var addrRow = document.getElementById('gb-req-addr-row');
    locSel.addEventListener('change', function () {
      var isRemote = locSel.value === 'remote';
      addrRow.classList.toggle('hidden', isRemote);
      document.getElementById('gb-req-city').required = !isRemote;
      document.getElementById('gb-req-state').required = !isRemote;
    });

    var hoursIn = document.getElementById('gb-req-hours');
    var creditHint = document.getElementById('gb-req-credit-hint');
    hoursIn.addEventListener('input', function () {
      var val = Math.max(0.5, Number(hoursIn.value) || 0);
      creditHint.textContent = 'Unlocks ' + Math.round(val * Store.CREDITS_PER_HOUR) + ' credits at goal (1 hr = 10 credits)';
    });

    document.getElementById('gb-req-presets').addEventListener('click', function (e) {
      var btn = e.target && e.target.closest('[data-banner-url]');
      if (!btn) return;
      selectedBanner = btn.getAttribute('data-banner-url');
      document.querySelectorAll('[data-banner-url]').forEach(function (b) {
        var act = b.getAttribute('data-banner-url') === selectedBanner;
        b.className = 'relative rounded-xl overflow-hidden h-16 border-2 transition ' +
          (act ? 'border-brand-500 ring-2 ring-brand-300' : 'border-transparent opacity-70 hover:opacity-100');
      });
    });

    document.getElementById('gb-request-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var orgType = document.getElementById('gb-req-orgtype').value;
      var locType = locSel.value;
      var skillsRaw = document.getElementById('gb-req-skills').value.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
      var respRaw = document.getElementById('gb-req-resp').value.split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
      var reqRaw = document.getElementById('gb-req-reqs').value.split('\n').map(function (s) { return s.trim(); }).filter(Boolean);

      createdOpp = Store.addOpportunity({
        title: document.getElementById('gb-req-title').value.trim(),
        organizerType: orgType,
        isDirectRequest: orgType === 'Individual in Need',
        cause: document.getElementById('gb-req-cause').value,
        organization: document.getElementById('gb-req-org').value.trim(),
        organizerId: user.id,
        organizerName: user.name,
        organizerEmail: document.getElementById('gb-req-email').value.trim(),
        contactPhone: document.getElementById('gb-req-phone').value.trim(),
        description: document.getElementById('gb-req-desc').value.trim(),
        locationType: locType,
        startDate: document.getElementById('gb-req-date').value,
        commitmentHours: document.getElementById('gb-req-commit').value.trim(),
        address: document.getElementById('gb-req-addr').value.trim(),
        city: locType === 'remote' ? 'Remote' : document.getElementById('gb-req-city').value.trim(),
        state: locType === 'remote' ? 'Worldwide' : document.getElementById('gb-req-state').value.trim(),
        country: locType === 'remote' ? 'Worldwide' : document.getElementById('gb-req-state').value.trim(),
        spotsNeeded: Math.max(1, Number(document.getElementById('gb-req-spots').value) || 5),
        targetHours: Math.max(0.5, Number(hoursIn.value) || 5),
        isUrgent: document.getElementById('gb-req-urgent').checked,
        responsibilities: respRaw,
        requirements: reqRaw,
        perks: ['Verified Service Certificate', 'Earn Gift Card Credits'],
        skillsNeeded: skillsRaw.length ? skillsRaw : ['General Volunteer'],
        bannerImage: selectedBanner
      });
      render();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    window.addEventListener('giveback:auth-changed', render);
    render();
  });
})(window);

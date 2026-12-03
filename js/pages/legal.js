// Legal page tab controller
(function (global) {
  'use strict';

  var Icons = global.GiveBackIcons;
  var activeTab = 'copyright';
  var COPYRIGHT_TEXT = 'Copyright © 2026 GiveBack™ Platform (giveback.org). All Rights Reserved. Founded by Ron Osmani & Anik Ademi. Unauthorized reproduction or commercial redistribution strictly prohibited.';

  function renderPanel() {
    var panel = document.getElementById('gb-legal-panel');
    if (!panel) return;

    document.querySelectorAll('[data-legal-tab]').forEach(function (btn) {
      var isCur = btn.getAttribute('data-legal-tab') === activeTab;
      btn.className = 'px-4 py-2 rounded-xl text-xs font-bold transition ' + (
        isCur ? 'bg-blue-600 text-white shadow-sm' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
      );
    });

    if (activeTab === 'copyright') {
      panel.innerHTML =
        '<div class="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-sm space-y-6">' +
          '<div class="flex items-start justify-between gap-4">' +
            '<div class="space-y-1">' +
              '<h2 class="text-xl font-bold text-slate-900">Copyright &amp; Brand Ownership</h2>' +
              '<p class="text-xs text-slate-500">All original codebase, designs, workflows, and curated community content belong to GiveBack.</p>' +
            '</div>' +
            '<span data-icon="shield-check" class="shrink-0 text-blue-600">' + Icons.icon('shield-check', 'w-7 h-7 text-blue-600') + '</span>' +
          '</div>' +
          '<div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 font-mono text-xs text-slate-700 leading-relaxed">' + COPYRIGHT_TEXT + '</div>' +
          '<p class="text-xs text-slate-600 leading-relaxed">Protected under the EU Directive on Copyright in the Digital Single Market (Directive (EU) 2019/790) and subject to transparent notice-and-action procedures under the EU Digital Services Act (DSA).</p>' +
          '<button type="button" id="gb-copy-copyright" class="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center gap-2 transition">' +
            Icons.icon('copy', 'w-4 h-4') + '<span>Copy Official Notice</span>' +
          '</button>' +
        '</div>';

      var copyBtn = document.getElementById('gb-copy-copyright');
      if (copyBtn) {
        copyBtn.addEventListener('click', function () {
          navigator.clipboard.writeText(COPYRIGHT_TEXT).catch(function () {});
          copyBtn.innerHTML = Icons.icon('check', 'w-4 h-4 text-emerald-400') + '<span>Copied!</span>';
        });
      }
      return;
    }

    if (activeTab === 'terms') {
      panel.innerHTML =
        '<div class="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 shadow-sm space-y-6 text-slate-700 leading-relaxed text-sm">' +
          '<h2 class="text-xl font-bold text-slate-900">Platform Terms of Service</h2>' +
          '<div class="space-y-4 text-xs sm:text-sm text-slate-600">' +
            '<div><h4 class="font-bold text-slate-800 text-sm">1. Free Community Access</h4><p class="mt-1">GiveBack operates as a zero-fee connector between volunteers and organizations or individuals requesting assistance.</p></div>' +
            '<div><h4 class="font-bold text-slate-800 text-sm">2. Mutual Aid &amp; Volunteer Nature</h4><p class="mt-1">Volunteer services arranged via GiveBack are performed freely without employment relationship between GiveBack and the volunteer. Organizers agree not to use voluntary workers to displace regular paid staff.</p></div>' +
            '<div><h4 class="font-bold text-slate-800 text-sm">3. Safety, Code of Conduct &amp; Harassment Prohibition</h4><p class="mt-1">GiveBack maintains strict zero tolerance for hate speech, harassment, or discrimination based on race, religion, gender, sexual orientation, disability, or nationality.</p></div>' +
            '<div><h4 class="font-bold text-slate-800 text-sm">4. Limitation of Liability</h4><p class="mt-1">GiveBack operates as a matching and exchange platform. Participants assume standard voluntary risks associated with on-site community activities.</p></div>' +
          '</div>' +
        '</div>';
      return;
    }

    panel.innerHTML =
      '<div class="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 shadow-sm space-y-6 text-slate-700 leading-relaxed text-sm">' +
        '<h2 class="text-xl font-bold text-slate-900">Privacy &amp; Data Protection Policy</h2>' +
        '<p class="text-xs text-slate-500">GiveBack is dedicated to protecting your personal information and complying with GDPR, CCPA, and global privacy standards.</p>' +
        '<div class="space-y-4 text-xs sm:text-sm text-slate-600">' +
          '<div><h4 class="font-bold text-slate-800 text-sm">1. Account Data &amp; Profile Privacy</h4><p class="mt-1">When you create an account, we store only essential profile details: your name, email address, location, and volunteer interests. GiveBack never shares your data with advertisers.</p></div>' +
          '<div><h4 class="font-bold text-slate-800 text-sm">2. Information Sharing &amp; Protection</h4><p class="mt-1">We never sell, rent, or trade your personal data. When you apply for an opportunity, your contact details are provided exclusively to the organizer of that specific listing.</p></div>' +
          '<div><h4 class="font-bold text-slate-800 text-sm">3. Data Retention &amp; Right to Deletion</h4><p class="mt-1">You may request erasure of your account, history, and uploaded listings at any time by contacting privacy@giveback.org.</p></div>' +
        '</div>' +
      '</div>';
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-legal-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeTab = btn.getAttribute('data-legal-tab');
        renderPanel();
      });
    });
    renderPanel();
  });
})(window);

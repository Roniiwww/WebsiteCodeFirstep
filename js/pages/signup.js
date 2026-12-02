// Dedicated Sign Up / Sign In page controller
(function (global) {
  'use strict';

  var Store = global.GiveBackStore;
  var UI = global.GiveBackUI;
  var Icons = global.GiveBackIcons;
  var esc = Store.escHtml;

  var AVAILABLE_SKILLS = [
    'Food Distribution',
    'Elderly Companion',
    'Animal Care',
    'Tutoring & Mentoring',
    'Disaster Relief',
    'Digital / Tech Support',
    'Event Coordination',
    'First Aid / Health'
  ];

  var mode = 'signup';
  var selectedSkills = ['Volunteer', 'Community Aid'];
  var feedback = { error: '', success: '' };

  function render() {
    var root = document.getElementById('gb-signup-root');
    if (!root) return;
    var user = Store.getUser();

    if (Store.isAuthenticated() && user) {
      root.innerHTML =
        '<div class="flex items-center gap-1.5 text-xs text-slate-500 font-medium justify-center">' +
          '<a href="/index.html" class="hover:text-blue-600 transition">Home</a><span>/</span><span class="text-blue-700 font-bold">My Account</span>' +
        '</div>' +
        '<div class="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-md text-center space-y-6">' +
          '<div class="w-20 h-20 rounded-full mx-auto relative border-4 border-emerald-100 overflow-hidden shadow-md">' +
            '<img src="' + esc(user.avatar) + '" alt="' + esc(user.name) + '" class="w-full h-full object-cover" />' +
          '</div>' +
          '<div class="space-y-2">' +
            '<div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800">' +
              Icons.icon('shield-check', 'w-4 h-4 text-emerald-600') + '<span>Verified GiveBack Account</span>' +
            '</div>' +
            '<h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900">You are signed in as ' + esc(user.name) + '</h1>' +
            '<p class="text-sm text-slate-500">' + esc(user.email) + '</p>' +
          '</div>' +
          '<div class="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-lg mx-auto pt-2 text-xs">' +
            '<div class="p-3 bg-slate-50 rounded-2xl border border-slate-200"><span class="text-slate-400 block font-medium">Credits</span><span class="text-blue-700 font-bold">' + (user.credits || 0) + ' Credits</span></div>' +
            '<div class="p-3 bg-slate-50 rounded-2xl border border-slate-200"><span class="text-slate-400 block font-medium">Logged Hours</span><span class="text-emerald-600 font-bold">' + (user.hoursLogged || 0) + ' Hours</span></div>' +
            '<div class="p-3 bg-slate-50 rounded-2xl border border-slate-200"><span class="text-slate-400 block font-medium">Location</span><span class="text-slate-800 font-bold truncate block">' + esc(user.location || 'Community') + '</span></div>' +
          '</div>' +
          '<div class="flex flex-wrap items-center justify-center gap-3 pt-4">' +
            '<a href="/dashboard.html" class="h-10 px-6 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm rounded-xl transition inline-flex items-center gap-2 shadow-sm"><span>Go to My Dashboard</span>' + Icons.icon('arrow-right', 'w-4 h-4') + '</a>' +
            '<a href="/request-help.html" class="h-10 px-6 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold text-xs sm:text-sm rounded-xl transition inline-flex items-center gap-2">Request Help</a>' +
            '<button id="gb-signup-logout" type="button" class="h-10 px-5 bg-white hover:bg-slate-50 text-slate-600 border border-slate-200 font-semibold text-xs sm:text-sm rounded-xl transition">Sign Out / Switch Account</button>' +
          '</div>' +
        '</div>';

      document.getElementById('gb-signup-logout').addEventListener('click', function () {
        Store.logout();
        render();
      });
      return;
    }

    var skillsHtml = AVAILABLE_SKILLS.map(function (skill) {
      var active = selectedSkills.indexOf(skill) !== -1;
      return '<button type="button" data-skill-chip="' + esc(skill) + '" class="h-8 px-3 rounded-lg text-xs font-medium transition border ' +
        (active ? 'bg-blue-600 text-white border-blue-600 shadow-2xs' : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200') + '">' +
        esc(skill) + '</button>';
    }).join('');

    var alertsHtml = '';
    if (feedback.error) {
      alertsHtml += '<div class="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">' +
        Icons.icon('alert-circle', 'w-4 h-4 shrink-0') + '<span>' + esc(feedback.error) + '</span></div>';
    }
    if (feedback.success) {
      alertsHtml += '<div class="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">' +
        Icons.icon('check-circle-2', 'w-4 h-4 shrink-0 text-emerald-600') + '<span>' + esc(feedback.success) + '</span></div>';
    }

    root.innerHTML =
      '<div class="flex items-center gap-1.5 text-xs text-slate-500 font-medium justify-center">' +
        '<a href="/index.html" class="hover:text-blue-600 transition">Home</a><span>/</span><span class="text-blue-700 font-bold">' + (mode === 'signup' ? 'Sign Up Free' : 'Sign In') + '</span>' +
      '</div>' +
      '<div class="text-center max-w-xl mx-auto space-y-2">' +
        '<div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-bold text-blue-700">' +
          Icons.icon('sparkles', 'w-3.5 h-3.5 text-blue-600') + '<span>One Account for Giving &amp; Receiving Aid</span>' +
        '</div>' +
        '<h1 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">' + (mode === 'signup' ? 'Create Your Free Account' : 'Welcome Back to GiveBack') + '</h1>' +
        '<p class="text-xs sm:text-sm text-slate-600">' + (mode === 'signup'
          ? 'Join our community network in seconds. Volunteer for urgent local causes or request help when you need a hand.'
          : 'Sign in to manage your volunteer applications, log service hours, or track your posted requests.') + '</p>' +
      '</div>' +
      '<div class="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg space-y-6">' +
        '<div class="grid grid-cols-2 p-1 bg-slate-100 rounded-xl max-w-sm mx-auto">' +
          '<button type="button" data-auth-tab="signup" class="py-2 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 ' +
            (mode === 'signup' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600 hover:text-slate-900') + '">' +
            Icons.icon('user-check', 'w-3.5 h-3.5') + '<span>Sign Up (New Member)</span></button>' +
          '<button type="button" data-auth-tab="signin" class="py-2 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 ' +
            (mode === 'signin' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600 hover:text-slate-900') + '">' +
            Icons.icon('log-in', 'w-3.5 h-3.5') + '<span>Sign In</span></button>' +
        '</div>' +
        alertsHtml +
        (mode === 'signup'
          ? '<form id="gb-register-form" class="space-y-5">' +
              '<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">' +
                '<div><label class="block text-xs font-bold text-slate-700 mb-1">Full Name *</label><input id="gb-reg-name" type="text" required placeholder="e.g. Ron Osmani" class="w-full h-10 px-3.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>' +
                '<div><label class="block text-xs font-bold text-slate-700 mb-1">Email Address *</label><input id="gb-reg-email" type="email" required placeholder="you@gmail.com" class="w-full h-10 px-3.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>' +
              '</div>' +
              '<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">' +
                '<div><label class="block text-xs font-bold text-slate-700 mb-1">Password (min 6 chars) *</label><input id="gb-reg-pass" type="password" required minlength="6" placeholder="••••••••" class="w-full h-10 px-3.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>' +
                '<div><label class="block text-xs font-bold text-slate-700 mb-1">Location / City</label><input id="gb-reg-loc" type="text" placeholder="e.g. Skopje, Centar or Remote" class="w-full h-10 px-3.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>' +
              '</div>' +
              '<div class="space-y-2"><label class="block text-xs font-bold text-slate-700">Skills &amp; Volunteer Interests</label><div class="flex flex-wrap gap-1.5">' + skillsHtml + '</div></div>' +
              '<div class="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 text-slate-600 text-xs flex items-start gap-2.5">' +
                Icons.icon('shield-check', 'w-4 h-4 text-emerald-600 shrink-0 mt-0.5') +
                '<div><strong class="text-slate-800">Genuine Email Protection:</strong> Passwords can be securely reset via 6-digit verification codes sent to your inbox.</div>' +
              '</div>' +
              '<button type="submit" class="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-md transition flex items-center justify-center gap-2">' +
                Icons.icon('user-check', 'w-4 h-4') + '<span>Create Free Account</span></button>' +
            '</form>'
          : '<form id="gb-signin-form" class="space-y-5 max-w-md mx-auto">' +
              '<div><label class="block text-xs font-bold text-slate-700 mb-1">Email Address *</label><input id="gb-in-email" type="email" required placeholder="you@gmail.com" class="w-full h-10 px-3.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>' +
              '<div><div class="flex items-center justify-between mb-1"><label class="block text-xs font-bold text-slate-700">Password *</label>' +
                '<button type="button" id="gb-open-forgot" class="text-xs font-semibold text-blue-600 hover:underline">Forgot password?</button></div>' +
                '<input id="gb-in-pass" type="password" required placeholder="••••••••" class="w-full h-10 px-3.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>' +
              '<button type="submit" class="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-md transition flex items-center justify-center gap-2">' +
                Icons.icon('log-in', 'w-4 h-4') + '<span>Sign In</span></button>' +
            '</form>') +
      '</div>';

    var regForm = document.getElementById('gb-register-form');
    if (regForm) {
      regForm.addEventListener('submit', function (e) {
        e.preventDefault();
        feedback = { error: '', success: '' };
        try {
          Store.registerWithEmail({
            name: document.getElementById('gb-reg-name').value,
            email: document.getElementById('gb-reg-email').value,
            password: document.getElementById('gb-reg-pass').value,
            location: document.getElementById('gb-reg-loc').value || 'Skopje, North Macedonia',
            skills: selectedSkills
          });
          feedback.success = 'Welcome to GiveBack! Your account has been created.';
          render();
        } catch (err) {
          feedback.error = err.message || 'Could not create account.';
          render();
        }
      });
    }

    var inForm = document.getElementById('gb-signin-form');
    if (inForm) {
      inForm.addEventListener('submit', function (e) {
        e.preventDefault();
        feedback = { error: '', success: '' };
        try {
          Store.loginWithEmail(
            document.getElementById('gb-in-email').value,
            document.getElementById('gb-in-pass').value
          );
          feedback.success = 'Successfully signed in to GiveBack!';
          render();
        } catch (err) {
          feedback.error = err.message || 'Invalid credentials.';
          render();
        }
      });
    }

    var forgotBtn = document.getElementById('gb-open-forgot');
    if (forgotBtn) {
      forgotBtn.addEventListener('click', function () { UI.openAuthModal('forgot'); });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.addEventListener('click', function (e) {
      var tab = e.target && e.target.closest('[data-auth-tab]');
      if (tab) {
        mode = tab.getAttribute('data-auth-tab');
        feedback = { error: '', success: '' };
        render();
        return;
      }
      var chip = e.target && e.target.closest('[data-skill-chip]');
      if (chip) {
        var sk = chip.getAttribute('data-skill-chip');
        if (selectedSkills.indexOf(sk) !== -1) {
          selectedSkills = selectedSkills.filter(function (s) { return s !== sk; });
        } else {
          selectedSkills.push(sk);
        }
        render();
      }
    });
    window.addEventListener('giveback:auth-changed', render);
    render();
  });
})(window);

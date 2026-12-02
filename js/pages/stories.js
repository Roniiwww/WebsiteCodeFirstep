// Impact Stories page controller
(function (global) {
  'use strict';

  var Data = global.GiveBackData;
  var Store = global.GiveBackStore;
  var Icons = global.GiveBackIcons;
  var esc = Store.escHtml;

  function openStoryModal(storyId) {
    var story = (Data.IMPACT_STORIES || []).find(function (s) { return s.id === storyId; });
    var root = document.getElementById('gb-story-modal-root');
    if (!story || !root) return;

    root.innerHTML =
      '<div id="gb-story-backdrop" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">' +
        '<div class="w-full max-w-xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">' +
          '<div class="relative h-56">' +
            '<img src="' + esc(story.image) + '" alt="' + esc(story.title) + '" class="w-full h-full object-cover" />' +
            '<button type="button" id="gb-story-close" class="absolute top-3 right-3 w-9 h-9 rounded-full bg-slate-900/70 text-white flex items-center justify-center hover:bg-slate-900 transition">' +
              Icons.icon('x', 'w-5 h-5') +
            '</button>' +
          '</div>' +
          '<div class="p-6 sm:p-8 space-y-4">' +
            '<div class="flex items-center justify-between text-xs text-slate-500">' +
              '<span class="font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">' + esc(story.category) + '</span>' +
              '<span>' + esc(story.location) + ' • ' + esc(story.date) + '</span>' +
            '</div>' +
            '<h2 class="text-2xl font-extrabold text-slate-900">' + esc(story.title) + '</h2>' +
            '<p class="text-sm text-slate-700 leading-relaxed pt-2">' + esc(story.fullStory) + '</p>' +
            '<div class="p-4 bg-brand-50/70 border border-brand-100 rounded-2xl flex items-center justify-around text-center text-xs text-slate-700">' +
              '<div><div class="font-bold text-base text-brand-700">' + esc(String(story.volunteersInvolved)) + '</div><div class="text-[11px] text-slate-500">Volunteers Joined</div></div>' +
              '<div><div class="font-bold text-base text-brand-700">' + esc(String(story.hoursContributed)) + '</div><div class="text-[11px] text-slate-500">Hours Contributed</div></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.getElementById('gb-story-close').addEventListener('click', function () { root.innerHTML = ''; });
    document.getElementById('gb-story-backdrop').addEventListener('click', function (e) {
      if (e.target.id === 'gb-story-backdrop') root.innerHTML = '';
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var stories = Data.IMPACT_STORIES || [];
    var featuredRoot = document.getElementById('gb-stories-featured');
    var gridRoot = document.getElementById('gb-stories-grid');
    if (stories[0] && featuredRoot) {
      var s = stories[0];
      featuredRoot.innerHTML =
        '<div class="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">' +
          '<div class="lg:col-span-6 h-64 lg:h-auto min-h-[260px]"><img src="' + esc(s.image) + '" alt="' + esc(s.title) + '" class="w-full h-full object-cover" /></div>' +
          '<div class="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between space-y-4">' +
            '<div class="space-y-2.5">' +
              '<span class="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">Featured Story</span>' +
              '<h2 class="text-2xl font-extrabold text-slate-900">' + esc(s.title) + '</h2>' +
              '<p class="text-xs text-slate-500">' + esc(s.location) + ' • ' + esc(s.date) + '</p>' +
              '<p class="text-xs sm:text-sm text-slate-600 leading-relaxed">' + esc(s.summary) + '</p>' +
            '</div>' +
            '<button type="button" data-story-id="' + esc(s.id) + '" class="self-start h-10 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition">Read Full Story</button>' +
          '</div>' +
        '</div>';
    }

    if (gridRoot) {
      gridRoot.innerHTML = stories.map(function (st) {
        return (
          '<article class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition flex flex-col justify-between">' +
            '<div>' +
              '<div class="h-44 overflow-hidden"><img src="' + esc(st.image) + '" alt="' + esc(st.title) + '" class="w-full h-full object-cover" /></div>' +
              '<div class="p-5 space-y-2">' +
                '<div class="text-[11px] font-bold text-emerald-700">' + esc(st.category) + '</div>' +
                '<h3 class="font-bold text-sm text-slate-900">' + esc(st.title) + '</h3>' +
                '<p class="text-xs text-slate-600 line-clamp-3">' + esc(st.summary) + '</p>' +
              '</div>' +
            '</div>' +
            '<div class="px-5 pb-5 pt-2 flex items-center justify-between text-xs border-t border-slate-100">' +
              '<span class="text-slate-500">' + esc(st.location) + '</span>' +
              '<button type="button" data-story-id="' + esc(st.id) + '" class="font-bold text-blue-600 hover:underline">Read Story →</button>' +
            '</div>' +
          '</article>'
        );
      }).join('');
    }

    document.addEventListener('click', function (e) {
      var btn = e.target && e.target.closest('[data-story-id]');
      if (btn) openStoryModal(btn.getAttribute('data-story-id'));
    });
  });
})(window);

// European Gift Card Store page controller (Auth-guarded, 10 Euro brands, /api/store-receipt)
(function (global) {
  'use strict';

  var Data = global.GiveBackData;
  var Store = global.GiveBackStore;
  var UI = global.GiveBackUI;
  var Icons = global.GiveBackIcons;
  var esc = Store.escHtml;

  var selectedCategory = 'All';
  var searchQuery = '';
  var affordableOnly = false;
  var selectedAmounts = {};
  (Data.GIFT_CARD_BRANDS || []).forEach(function (b) { selectedAmounts[b.id] = b.denominations[0]; });

  var confirmSelection = null;
  var justRedeemed = null;
  var receiptNotice = '';
  var copiedId = null;

  function generateClaimCode(prefix) {
    var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    function seg() {
      var s = '';
      for (var i = 0; i < 4; i++) s += chars[Math.floor(Math.random() * chars.length)];
      return s;
    }
    return 'GB-' + prefix + '-' + seg() + '-' + seg();
  }

  function renderModal() {
    var modalRoot = document.getElementById('gb-store-modal');
    if (!modalRoot) return;
    var user = Store.getUser();
    var credits = user ? (user.credits || 0) : 0;

    if (!confirmSelection || !user) {
      modalRoot.innerHTML = '';
      return;
    }

    modalRoot.innerHTML =
      '<div id="gb-store-backdrop" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">' +
        '<div class="w-full max-w-md bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 space-y-5">' +
          '<div class="flex items-center justify-between"><h3 class="text-lg font-extrabold text-slate-900">Confirm Gift Card Redemption</h3>' +
            '<button id="gb-store-cancel-x" type="button" class="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100">' + Icons.icon('x', 'w-5 h-5') + '</button></div>' +
          '<div class="p-5 rounded-2xl bg-gradient-to-br ' + esc(confirmSelection.brand.accentGradient) + ' text-white flex items-center justify-between">' +
            '<div><div class="text-xs opacity-80">' + esc(confirmSelection.brand.category) + '</div><div class="text-xl font-extrabold">' + esc(confirmSelection.brand.brand) + '</div></div>' +
            '<div class="text-right"><div class="text-2xl font-extrabold">&euro;' + confirmSelection.valueEur + '</div><div class="text-xs font-bold text-emerald-300">' + confirmSelection.creditCost + ' credits</div></div>' +
          '</div>' +
          '<div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1.5">' +
            '<div class="flex justify-between text-slate-600"><span>Current Balance</span><strong>' + credits + ' credits</strong></div>' +
            '<div class="flex justify-between text-slate-600"><span>Redemption Cost</span><strong class="text-rose-600">-' + confirmSelection.creditCost + ' credits</strong></div>' +
            '<div class="flex justify-between text-slate-900 pt-1.5 border-t border-slate-200 font-bold"><span>Remaining Balance</span><span>' + (credits - confirmSelection.creditCost) + ' credits</span></div>' +
          '</div>' +
          '<div class="flex gap-3">' +
            '<button id="gb-store-cancel" type="button" class="flex-1 py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold">Cancel</button>' +
            '<button id="gb-store-confirm" type="button" class="flex-1 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm">Confirm &amp; Get Code</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.getElementById('gb-store-cancel-x').onclick = function () { confirmSelection = null; renderModal(); };
    document.getElementById('gb-store-cancel').onclick = function () { confirmSelection = null; renderModal(); };
    document.getElementById('gb-store-backdrop').onclick = function (e) { if (e.target.id === 'gb-store-backdrop') { confirmSelection = null; renderModal(); } };
    document.getElementById('gb-store-confirm').onclick = async function () {
      try {
        Store.spendCredits(confirmSelection.creditCost);
        var red = {
          id: 'red-' + Date.now(),
          userId: user.id,
          giftCardId: confirmSelection.brand.id,
          brand: confirmSelection.brand.brand,
          valueUsd: confirmSelection.valueEur,
          creditCost: confirmSelection.creditCost,
          claimCode: generateClaimCode(confirmSelection.brand.codePrefix),
          redeemedAt: new Date().toISOString()
        };
        var list = [red].concat(Store.getRedemptions());
        Store.saveRedemptions(list);
        confirmSelection = null;
        justRedeemed = red;
        receiptNotice = '';
        renderModal();
        render();

        fetch('/api/store-receipt', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            buyerName: user.name,
            buyerEmail: user.email,
            brand: red.brand,
            valueEur: red.valueUsd,
            creditCost: red.creditCost,
            claimCode: red.claimCode,
            redeemedAt: red.redeemedAt
          })
        }).then(function (r) { return r.json(); }).then(function (d) {
          if (d && d.success) {
            receiptNotice = d.buyerEmailed ? 'Email receipt sent to ' + user.email : 'Receipt logged with the GiveBack team.';
            render();
          }
        }).catch(function () {});
      } catch (err) {
        alert(err.message || 'Insufficient credits.');
      }
    };
  }

  function render() {
    var root = document.getElementById('gb-store-root');
    if (!root) return;
    var user = Store.getUser();

    if (!Store.isAuthenticated() || !user) {
      root.innerHTML =
        '<div class="max-w-md mx-auto my-12 p-8 bg-white rounded-3xl border border-slate-200 shadow-xl text-center space-y-5">' +
          '<div class="w-16 h-16 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center mx-auto border border-amber-200">' + Icons.icon('lock', 'w-8 h-8') + '</div>' +
          '<div class="space-y-1.5"><h1 class="text-xl font-extrabold text-slate-900">Store Is Closed</h1><p class="text-xs text-slate-500 leading-relaxed">Sign in to your GiveBack account to access the European Gift Card Store and redeem your volunteer credits.</p></div>' +
          '<div class="flex flex-col gap-2.5 pt-2">' +
            '<button id="gb-store-signin" type="button" class="w-full py-2.5 px-4 bg-blue-600 text-white font-bold text-xs rounded-xl hover:bg-blue-700 transition">Sign In to Open Store</button>' +
            '<a href="/signup.html" class="w-full py-2.5 px-4 bg-white border border-slate-300 text-slate-700 font-bold text-xs rounded-xl hover:bg-slate-50 transition">Create Free Account</a>' +
          '</div>' +
        '</div>';
      document.getElementById('gb-store-signin').addEventListener('click', function () { UI.openAuthModal('signin'); });
      return;
    }

    var credits = user.credits || 0;
    var categories = ['All', 'Shopping', 'Food & Groceries', 'Sports & Leisure', 'Gaming & Tech'];
    var q = searchQuery.trim().toLowerCase();
    var filtered = (Data.GIFT_CARD_BRANDS || []).filter(function (b) {
      if (selectedCategory !== 'All' && b.category !== selectedCategory) return false;
      if (q && b.brand.toLowerCase().indexOf(q) === -1 && b.description.toLowerCase().indexOf(q) === -1 && b.tagText.toLowerCase().indexOf(q) === -1) return false;
      if (affordableOnly && credits < (selectedAmounts[b.id] || b.denominations[0]) * Store.CREDITS_PER_EURO) return false;
      return true;
    });

    var myRedemptions = Store.getRedemptions().filter(function (r) { return r.userId === user.id; });

    var catPills = categories.map(function (c) {
      var act = selectedCategory === c;
      return '<button type="button" data-store-cat="' + esc(c) + '" class="h-8 px-3 rounded-lg text-xs font-bold transition ' +
        (act ? 'bg-blue-600 text-white shadow-xs' : 'bg-slate-100 text-slate-700 hover:bg-slate-200') + '">' + esc(c) + '</button>';
    }).join('');

    var cardsHtml = filtered.map(function (b) {
      var eur = selectedAmounts[b.id] || b.denominations[0];
      var cost = eur * Store.CREDITS_PER_EURO;
      var canAfford = credits >= cost;
      var denoms = b.denominations.map(function (d) {
        var act = d === eur;
        return '<button type="button" data-brand-eur="' + esc(b.id) + '" data-eur-val="' + d + '" class="px-2.5 py-1 rounded-lg text-xs font-bold border transition ' +
          (act ? 'bg-slate-900 text-white border-slate-900' : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300') + '">&euro;' + d + '</button>';
      }).join('');

      return '<div class="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden flex flex-col justify-between">' +
        '<div>' +
          '<div class="p-5 bg-gradient-to-br ' + esc(b.accentGradient) + ' text-white flex items-center justify-between">' +
            '<div><div class="text-[11px] opacity-80 font-semibold">' + esc(b.tagText) + '</div><div class="text-xl font-extrabold">' + esc(b.brand) + '</div></div>' +
            '<div class="text-right"><div class="text-lg font-extrabold">&euro;' + eur + '</div><div class="text-[11px] text-emerald-300 font-bold">' + cost + ' cr</div></div>' +
          '</div>' +
          '<div class="p-5 space-y-4">' +
            '<p class="text-xs text-slate-600 leading-relaxed">' + esc(b.description) + '</p>' +
            '<div class="space-y-1.5"><span class="text-[11px] font-bold text-slate-500">Select Amount</span><div class="flex flex-wrap gap-1.5">' + denoms + '</div></div>' +
          '</div>' +
        '</div>' +
        '<div class="p-5 pt-0"><button type="button" data-redeem-brand="' + esc(b.id) + '" ' + (canAfford ? '' : 'disabled') +
          ' class="w-full h-10 rounded-xl font-bold text-xs transition ' + (canAfford ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm' : 'bg-slate-100 text-slate-400 cursor-not-allowed') + '">' +
          (canAfford ? 'Redeem for ' + cost + ' Credits' : 'Need ' + (cost - credits) + ' more credits') + '</button></div>' +
      '</div>';
    }).join('');

    var historyHtml = myRedemptions.length
      ? myRedemptions.map(function (r) {
          return '<div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">' +
            '<div><div class="font-bold text-slate-900">' + esc(r.brand) + ' (&euro;' + r.valueUsd + ')</div><div class="font-mono font-bold text-blue-700 mt-0.5">' + esc(r.claimCode) + '</div></div>' +
            '<button type="button" data-copy-code="' + esc(r.claimCode) + '" data-red-id="' + esc(r.id) + '" class="px-3 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 font-bold text-slate-700">' + (copiedId === r.id ? 'Copied!' : 'Copy Code') + '</button>' +
          '</div>';
        }).join('')
      : '<p class="text-xs text-slate-500 text-center py-4">You have not redeemed any gift cards yet. Log volunteer hours to earn credits!</p>';

    root.innerHTML =
      '<div class="bg-gradient-to-br from-slate-900 via-blue-950 to-emerald-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">' +
        '<div class="space-y-2.5 max-w-xl">' +
          '<span class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-300 bg-white/10 px-3 py-1 rounded-full">' + Icons.icon('gift', 'w-3.5 h-3.5') + '<span>GiveBack European Rewards Store</span></span>' +
          '<h1 class="text-2xl sm:text-4xl font-extrabold tracking-tight">Redeem Credits for European Gift Cards</h1>' +
          '<p class="text-xs sm:text-sm text-slate-300 leading-relaxed">Earn credits at <strong class="text-white">1 hour = ' + Store.CREDITS_PER_HOUR + ' credits</strong>, then exchange them for any European brand below (&euro;1 = ' + Store.CREDITS_PER_EURO + ' credits).</p>' +
        '</div>' +
        '<div class="w-full lg:w-auto lg:min-w-[270px] bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 space-y-3">' +
          '<div class="flex items-center justify-between text-xs text-slate-300"><span>Your Credit Balance</span><span class="text-emerald-300 font-semibold">' + (user.hoursLogged || 0) + ' hrs logged</span></div>' +
          '<div class="text-3xl font-extrabold text-white">' + credits + ' <span class="text-sm font-semibold text-emerald-300">Credits</span></div>' +
          '<div class="flex gap-2"><a href="/dashboard.html" class="flex-1 text-center py-2 px-3 rounded-xl bg-white text-slate-900 text-xs font-bold">My Hours</a><a href="/opportunities.html" class="flex-1 text-center py-2 px-3 rounded-xl bg-emerald-500 text-slate-950 text-xs font-bold">Earn More</a></div>' +
        '</div>' +
      '</div>' +
      (justRedeemed
        ? '<div class="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex flex-wrap items-center justify-between gap-3 text-xs"><div><strong>Unlocked ' + esc(justRedeemed.brand) + ' (&euro;' + justRedeemed.valueUsd + ')</strong> — Code: <code class="font-mono font-bold text-blue-700">' + esc(justRedeemed.claimCode) + '</code>' + (receiptNotice ? ' • ' + esc(receiptNotice) : '') + '</div></div>'
        : '') +
      '<div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">' +
        '<div class="flex flex-wrap items-center gap-1.5">' + catPills + '</div>' +
        '<div class="flex flex-wrap items-center gap-2">' +
          '<input id="gb-store-search" type="text" placeholder="Search brands..." value="' + esc(searchQuery) + '" class="h-9 px-3 text-xs border border-slate-200 rounded-xl bg-slate-50" />' +
          '<label class="flex items-center gap-1.5 text-xs font-semibold text-slate-700 cursor-pointer"><input id="gb-store-afford" type="checkbox" ' + (affordableOnly ? 'checked' : '') + ' /><span>Affordable Only</span></label>' +
        '</div>' +
      '</div>' +
      '<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">' + cardsHtml + '</div>' +
      '<div class="bg-white rounded-3xl border border-slate-200 p-6 space-y-4"><h2 class="text-base font-extrabold text-slate-900">Your Redeemed Gift Cards (' + myRedemptions.length + ')</h2><div class="space-y-2.5">' + historyHtml + '</div></div>';

    var sIn = document.getElementById('gb-store-search');
    if (sIn) sIn.addEventListener('input', function () { searchQuery = sIn.value; render(); });
    var afIn = document.getElementById('gb-store-afford');
    if (afIn) afIn.addEventListener('change', function () { affordableOnly = afIn.checked; render(); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.addEventListener('click', function (e) {
      var catBtn = e.target && e.target.closest('[data-store-cat]');
      if (catBtn) { selectedCategory = catBtn.getAttribute('data-store-cat'); render(); return; }

      var eurBtn = e.target && e.target.closest('[data-brand-eur]');
      if (eurBtn) {
        selectedAmounts[eurBtn.getAttribute('data-brand-eur')] = Number(eurBtn.getAttribute('data-eur-val'));
        render();
        return;
      }

      var redBtn = e.target && e.target.closest('[data-redeem-brand]');
      if (redBtn) {
        var bid = redBtn.getAttribute('data-redeem-brand');
        var brand = (Data.GIFT_CARD_BRANDS || []).find(function (b) { return b.id === bid; });
        if (brand) {
          var eur = selectedAmounts[bid] || brand.denominations[0];
          confirmSelection = { brand: brand, valueEur: eur, creditCost: eur * Store.CREDITS_PER_EURO };
          renderModal();
        }
        return;
      }

      var copyBtn = e.target && e.target.closest('[data-copy-code]');
      if (copyBtn) {
        navigator.clipboard.writeText(copyBtn.getAttribute('data-copy-code')).catch(function () {});
        copiedId = copyBtn.getAttribute('data-red-id');
        render();
      }
    });
    window.addEventListener('giveback:auth-changed', render);
    render();
  });
})(window);

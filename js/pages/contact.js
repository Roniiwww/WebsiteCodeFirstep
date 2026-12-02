// Contact page controller
(function (global) {
  'use strict';

  var Store = global.GiveBackStore;
  var esc = Store.escHtml;

  document.addEventListener('DOMContentLoaded', function () {
    var form = document.getElementById('gb-contact-form');
    var nameInput = document.getElementById('gb-contact-name');
    var emailInput = document.getElementById('gb-contact-email');
    var subjectInput = document.getElementById('gb-contact-subject');
    var msgInput = document.getElementById('gb-contact-message');
    var feedback = document.getElementById('gb-contact-feedback');
    var submitBtn = document.getElementById('gb-contact-submit');

    var user = Store.getUser();
    if (user) {
      if (nameInput && !nameInput.value) nameInput.value = user.name || '';
      if (emailInput && !emailInput.value) emailInput.value = user.email || '';
    }

    if (!form) return;
    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      feedback.innerHTML = '';
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending Message...';

      var payload = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        subject: subjectInput.value.trim(),
        message: msgInput.value.trim(),
        smtpUser: localStorage.getItem('giveback_smtp_user') || '',
        smtpPass: localStorage.getItem('giveback_smtp_pass') || ''
      };

      try {
        var res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        var data = await res.json().catch(function () { return {}; });
        if (res.ok && data.success) {
          feedback.innerHTML =
            '<div class="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-semibold">' +
            'Thank you, ' + esc(payload.name) + '! Your inquiry has been received and our team will respond shortly.' +
            '</div>';
          form.reset();
        } else {
          feedback.innerHTML =
            '<div class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-1">' +
              '<div class="font-bold">Delivery Notice</div>' +
              '<div>' + esc(data.error || 'Email transport is not configured in local mode, or the server could not send email.') + '</div>' +
              '<div class="pt-1">You can also open your default mail client: <a class="underline font-bold" href="mailto:giveback529@gmail.com?subject=' +
              encodeURIComponent(payload.subject) + '&body=' + encodeURIComponent(payload.message) + '">giveback529@gmail.com</a></div>' +
            '</div>';
        }
      } catch (err) {
        feedback.innerHTML =
          '<div class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">' +
            'Could not reach `/api/contact`. Send directly to <a class="underline font-bold" href="mailto:giveback529@gmail.com">giveback529@gmail.com</a>.' +
          '</div>';
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
      }
    });
  });
})(window);

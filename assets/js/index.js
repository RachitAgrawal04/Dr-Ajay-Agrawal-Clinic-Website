var lastFocusedEl = null;
var UTM_STORAGE_KEY = 'clinic_utm_v1';
var UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];

function captureUtmParams() {
  try {
    var params = new URLSearchParams(window.location.search);
    var found = {};
    var hasAny = false;
    UTM_KEYS.forEach(function (key) {
      var val = params.get(key);
      if (val) {
        found[key] = val.slice(0, 120);
        hasAny = true;
      }
    });
    if (hasAny) {
      found.landing_page = window.location.pathname;
      sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(found));
    }
  } catch (err) { }
}

function getUtmContext() {
  try {
    var raw = sessionStorage.getItem(UTM_STORAGE_KEY);
    if (!raw) return {};
    var parsed = JSON.parse(raw);
    var ctx = { page_path: window.location.pathname };
    if (parsed.utm_source) ctx.traffic_source = parsed.utm_source;
    if (parsed.utm_medium) ctx.traffic_medium = parsed.utm_medium;
    if (parsed.utm_campaign) ctx.traffic_campaign = parsed.utm_campaign;
    if (parsed.utm_content) ctx.utm_content = parsed.utm_content;
    if (parsed.landing_page) ctx.landing_page = parsed.landing_page;
    return ctx;
  } catch (err) {
    return {};
  }
}

function trackClinicEvent(eventName, extraParams) {
  try {
    if (typeof window.gtag !== 'function') return;
    var payload = getUtmContext();
    if (extraParams && typeof extraParams === 'object') {
      Object.keys(extraParams).forEach(function (k) {
        payload[k] = extraParams[k];
      });
    }
    window.gtag('event', eventName, payload);
  } catch (err) { }
}

function setBackgroundInert(isInert) {
  var modal = document.getElementById('appointment-modal');
  if (!modal || !('inert' in HTMLElement.prototype)) return;
  Array.prototype.forEach.call(document.body.children, function (child) {
    if (child === modal || child.tagName === 'SCRIPT') return;
    child.inert = isInert;
  });
}

captureUtmParams();

function clearAppointmentError() {
  var form = document.getElementById('appointment-form');
  if (!form) return;
  var existing = form.querySelector('.apt-error-banner');
  if (existing) existing.remove();
}

function showAppointmentError(message, focusEl) {
  var form = document.getElementById('appointment-form');
  if (!form) return;
  clearAppointmentError();
  var box = document.createElement('div');
  box.className = 'apt-error-banner';
  box.setAttribute('role', 'alert');
  box.setAttribute('aria-live', 'polite');
  box.textContent = message;
  form.insertBefore(box, form.firstChild);
  if (focusEl && typeof focusEl.focus === 'function') {
    focusEl.focus();
  }
}

function resetAppointmentModalView() {
  var form = document.getElementById('appointment-form');
  var confirmEl = document.getElementById('apt-confirmation');
  if (confirmEl) confirmEl.remove();
  if (form) form.classList.remove('hidden');
  clearAppointmentError();
}

function openModal(prefillConcern) {
  var modal = document.getElementById('appointment-modal');
  if (!modal) return;
  lastFocusedEl = document.activeElement;
  resetAppointmentModalView();
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  setBackgroundInert(true);

  var concernEl = document.getElementById('apt-concern');
  if (concernEl && typeof prefillConcern === 'string' && prefillConcern.trim()) {
    concernEl.value = prefillConcern.trim();
  }

  var nameEl = document.getElementById('apt-name');
  if (nameEl) {
    setTimeout(function () { nameEl.focus(); }, 30);
  }

  trackClinicEvent('appointment_modal_open', {
    event_category: 'engagement',
    event_label: prefillConcern || 'general'
  });
}

function closeModal() {
  var modal = document.getElementById('appointment-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  document.body.style.overflow = '';
  setBackgroundInert(false);
  resetAppointmentModalView();
  if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
    lastFocusedEl.focus();
    lastFocusedEl = null;
  }
}

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    closeModal();
    closeMobileMenu();
  }
});

(function initModalBackdrop() {
  var modal = document.getElementById('appointment-modal');
  if (!modal) return;
  modal.addEventListener('click', function (e) {
    if (e.target === e.currentTarget) closeModal();
  });
})();

function renderAppointmentConfirmation(msg, waUrl) {
  var form = document.getElementById('appointment-form');
  if (!form || !form.parentNode) return;
  var prev = document.getElementById('apt-confirmation');
  if (prev) prev.remove();

  var box = document.createElement('div');
  box.id = 'apt-confirmation';
  box.className = 'apt-confirm-box';
  box.setAttribute('role', 'status');
  box.setAttribute('aria-live', 'polite');

  var badge = document.createElement('span');
  badge.className = 'apt-confirm-badge';
  badge.textContent = 'Details Prepared';

  var heading = document.createElement('h3');
  heading.className = 'text-lg font-bold text-gray-900 mb-1';
  heading.textContent = 'Send via WhatsApp or Call Clinic';

  var note = document.createElement('p');
  note.className = 'text-xs text-gray-600';
  note.textContent = 'If WhatsApp did not open automatically on your device, tap Open WhatsApp Chat below or call 9634274830 directly.';

  var summary = document.createElement('div');
  summary.className = 'apt-confirm-summary';
  summary.textContent = msg;

  var waLink = document.createElement('a');
  waLink.href = waUrl;
  waLink.target = '_blank';
  waLink.rel = 'noopener noreferrer';
  waLink.className = 'apt-btn-whatsapp';
  waLink.textContent = 'Open WhatsApp Chat';

  var actions = document.createElement('div');
  actions.className = 'flex flex-wrap gap-2 mt-2';

  var callLink = document.createElement('a');
  callLink.href = 'tel:+919634274830';
  callLink.className = 'apt-btn-secondary flex-1';
  callLink.textContent = 'Call 9634274830';

  var copyBtn = document.createElement('button');
  copyBtn.type = 'button';
  copyBtn.className = 'apt-btn-secondary';
  copyBtn.textContent = 'Copy Details';
  copyBtn.addEventListener('click', function () {
    function legacyCopy() {
      try {
        var ta = document.createElement('textarea');
        ta.value = msg;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        var ok = document.execCommand('copy');
        document.body.removeChild(ta);
        copyBtn.textContent = ok ? 'Copied!' : 'Select & Copy Above';
      } catch (err) {
        copyBtn.textContent = 'Select & Copy Above';
      }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(msg).then(function () {
        copyBtn.textContent = 'Copied!';
      }).catch(legacyCopy);
    } else {
      legacyCopy();
    }
  });

  var editBtn = document.createElement('button');
  editBtn.type = 'button';
  editBtn.className = 'apt-btn-secondary';
  editBtn.textContent = 'Edit';
  editBtn.addEventListener('click', function () {
    resetAppointmentModalView();
    var nameInput = document.getElementById('apt-name');
    if (nameInput) nameInput.focus();
  });

  actions.appendChild(callLink);
  actions.appendChild(copyBtn);
  actions.appendChild(editBtn);

  box.appendChild(badge);
  box.appendChild(heading);
  box.appendChild(note);
  box.appendChild(summary);
  box.appendChild(waLink);
  box.appendChild(actions);

  form.classList.add('hidden');
  form.parentNode.insertBefore(box, form.nextSibling);
  waLink.focus();
}

function submitAppointment(e) {
  e.preventDefault();
  var nameInput = document.getElementById('apt-name');
  var phoneInput = document.getElementById('apt-phone');
  var timeInput = document.getElementById('apt-time');
  var concernInput = document.getElementById('apt-concern');

  var n = nameInput ? nameInput.value.trim() : '';
  var p = phoneInput ? phoneInput.value.trim() : '';
  var t = timeInput ? timeInput.value : '';
  var c = concernInput ? concernInput.value.trim() : '';

  if (!n) {
    showAppointmentError('Please enter your name.', nameInput);
    return;
  }

  var digits = p.replace(/\D/g, '');
  if (digits.length < 10) {
    showAppointmentError('Please enter a valid 10-digit mobile number.', phoneInput);
    return;
  }

  clearAppointmentError();

  var msg = 'Namaste Doctor, I would like to book an appointment.\n\n'
    + 'Name: ' + n + '\nPhone: ' + p + '\nPreferred Time: ' + t
    + (c ? '\nConcern: ' + c : '');
  var waUrl = 'https://wa.me/919634274830?text=' + encodeURIComponent(msg);

  trackClinicEvent('appointment_submit', {
    event_category: 'conversion',
    event_label: t || 'any'
  });

  window.open(waUrl, '_blank', 'noopener,noreferrer');
  renderAppointmentConfirmation(msg, waUrl);
}

function getMobileNavElements() {
  var btn = document.getElementById('mobile-menu-btn');
  var siteMenu = document.getElementById('site-nav-menu');
  var legacyMenu = document.getElementById('mobile-menu');
  return {
    btn: btn,
    menu: siteMenu || legacyMenu,
    isUnified: Boolean(siteMenu),
    hamburger: document.getElementById('hamburger-icon'),
    closeIc: document.getElementById('close-icon')
  };
}

function isMobileMenuOpen(els) {
  if (!els.menu) return false;
  return els.isUnified ? els.menu.classList.contains('is-open') : !els.menu.classList.contains('hidden');
}

function setMobileMenuState(open) {
  var els = getMobileNavElements();
  if (!els.menu || !els.btn) return;
  if (els.isUnified) {
    els.menu.classList.toggle('is-open', open);
  } else {
    els.menu.classList.toggle('hidden', !open);
  }
  if (els.hamburger) els.hamburger.classList.toggle('hidden', open);
  if (els.closeIc) els.closeIc.classList.toggle('hidden', !open);
  els.btn.setAttribute('aria-expanded', open ? 'true' : 'false');
}

// Mobile menu toggle (supports unified single-nav #site-nav-menu and legacy #mobile-menu)
function toggleMobileMenu() {
  var els = getMobileNavElements();
  if (!els.menu || !els.btn) return;
  setMobileMenuState(!isMobileMenuOpen(els));
}

function closeMobileMenu() {
  setMobileMenuState(false);
}

// Close mobile menu when clicking outside
document.addEventListener('click', function (e) {
  var els = getMobileNavElements();
  if (els.menu && els.btn && isMobileMenuOpen(els)) {
    if (!els.menu.contains(e.target) && !els.btn.contains(e.target)) {
      closeMobileMenu();
    }
  }
});

// Declarative event delegation for modal, mobile menu, and conversion tracking
document.addEventListener('click', function (e) {
  var target = e.target;
  if (!target || !target.closest) return;

  var bookTrigger = target.closest('[data-book-modal]');
  if (bookTrigger) {
    openModal(bookTrigger.getAttribute('data-book-modal') || '');
    if (bookTrigger.hasAttribute('data-mobile-menu-close')) closeMobileMenu();
    return;
  }

  if (target.closest('[data-modal-close]')) {
    closeModal();
    return;
  }

  if (target.closest('[data-mobile-menu-toggle]')) {
    toggleMobileMenu();
    return;
  }

  if (target.closest('[data-mobile-menu-close]')) {
    closeMobileMenu();
  }

  var link = target.closest('a[href]');
  if (!link) return;
  var href = link.getAttribute('href') || '';
  if (href.indexOf('tel:') === 0) {
    trackClinicEvent('call_click', { event_category: 'engagement', event_label: href });
  } else if (href.indexOf('wa.me/') !== -1 || href.indexOf('api.whatsapp.com') !== -1) {
    trackClinicEvent('whatsapp_click', { event_category: 'engagement', event_label: link.textContent.trim().slice(0, 60) });
  } else if (href.indexOf('maps.app.goo.gl') !== -1 || href.indexOf('google.com/maps') !== -1) {
    trackClinicEvent('directions_click', { event_category: 'engagement', event_label: href });
  } else if (href.indexOf('.pdf') !== -1) {
    trackClinicEvent('checklist_download', { event_category: 'engagement', event_label: href });
  } else if (href.indexOf('writereview') !== -1 || href === '/review/') {
    trackClinicEvent('review_click', { event_category: 'engagement', event_label: href });
  }
});

(function initBookingFormAndDeepLink() {
  var form = document.getElementById('appointment-form');
  if (form && !form.hasAttribute('onsubmit')) {
    form.addEventListener('submit', submitAppointment);
  }

  try {
    var params = new URLSearchParams(window.location.search);
    if (params.get('book') === '1' || window.location.hash === '#book') {
      var servicePrefill = params.get('service') || '';
      trackClinicEvent('gbp_booking_landing', {
        event_category: 'engagement',
        event_label: servicePrefill || window.location.pathname
      });
      openModal(servicePrefill);
    }
  } catch (err) { }
})();

document.querySelectorAll('.email-link[data-user][data-domain]').forEach(function (link) {
  var address = link.dataset.user + '@' + link.dataset.domain;
  link.href = 'mailto:' + address;
  link.textContent = address;
});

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
  } catch (err) {}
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
  } catch (err) {}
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

function openModal(prefillConcern) {
  var modal = document.getElementById('appointment-modal');
  if (!modal) return;
  lastFocusedEl = document.activeElement;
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

function submitAppointment(e) {
  e.preventDefault();
  var n = document.getElementById('apt-name').value.trim();
  var p = document.getElementById('apt-phone').value.trim();
  var t = document.getElementById('apt-time').value;
  var c = document.getElementById('apt-concern').value.trim();

  if (!n || !p) {
    alert('Please enter your name and phone number.');
    return;
  }

  var digits = p.replace(/\D/g, '');
  if (digits.length < 10) {
    alert('Please enter a valid 10-digit phone number.');
    var phoneInput = document.getElementById('apt-phone');
    if (phoneInput) phoneInput.focus();
    return;
  }

  var msg = 'Namaste Doctor, I would like to book an appointment.\n\n'
    + 'Name: ' + n + '\nPhone: ' + p + '\nPreferred Time: ' + t
    + (c ? '\nConcern: ' + c : '');

  trackClinicEvent('appointment_submit', {
    event_category: 'conversion',
    event_label: t || 'any'
  });

  window.open('https://wa.me/919634274830?text=' + encodeURIComponent(msg), '_blank', 'noopener,noreferrer');
  closeModal();
}

// Mobile menu toggle
function toggleMobileMenu() {
  var menu = document.getElementById('mobile-menu');
  var btn = document.getElementById('mobile-menu-btn');
  var hamburger = document.getElementById('hamburger-icon');
  var closeIc = document.getElementById('close-icon');
  if (!menu || !btn) return;
  var isOpen = !menu.classList.contains('hidden');

  if (isOpen) {
    menu.classList.add('hidden');
    if (hamburger) hamburger.classList.remove('hidden');
    if (closeIc) closeIc.classList.add('hidden');
    btn.setAttribute('aria-expanded', 'false');
  } else {
    menu.classList.remove('hidden');
    if (hamburger) hamburger.classList.add('hidden');
    if (closeIc) closeIc.classList.remove('hidden');
    btn.setAttribute('aria-expanded', 'true');
  }
}

function closeMobileMenu() {
  var menu = document.getElementById('mobile-menu');
  var btn = document.getElementById('mobile-menu-btn');
  var hamburger = document.getElementById('hamburger-icon');
  var closeIc = document.getElementById('close-icon');
  if (menu) menu.classList.add('hidden');
  if (hamburger) hamburger.classList.remove('hidden');
  if (closeIc) closeIc.classList.add('hidden');
  if (btn) btn.setAttribute('aria-expanded', 'false');
}

// Close mobile menu when clicking outside
document.addEventListener('click', function (e) {
  var menu = document.getElementById('mobile-menu');
  var btn = document.getElementById('mobile-menu-btn');
  if (menu && btn && !menu.classList.contains('hidden')) {
    if (!menu.contains(e.target) && !btn.contains(e.target)) {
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
  } catch (err) {}
})();

document.querySelectorAll('.email-link[data-user][data-domain]').forEach(function (link) {
  var address = link.dataset.user + '@' + link.dataset.domain;
  link.href = 'mailto:' + address;
  link.textContent = address;
});

var lastFocusedEl = null;

function openModal(prefillConcern) {
  var modal = document.getElementById('appointment-modal');
  if (!modal) return;
  lastFocusedEl = document.activeElement;
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';

  var concernEl = document.getElementById('apt-concern');
  if (concernEl && typeof prefillConcern === 'string' && prefillConcern.trim()) {
    concernEl.value = prefillConcern.trim();
  }

  var nameEl = document.getElementById('apt-name');
  if (nameEl) {
    setTimeout(function () { nameEl.focus(); }, 30);
  }

  try {
    if (window.gtag) {
      gtag('event', 'appointment_modal_open', {
        event_category: 'engagement',
        event_label: prefillConcern || 'general'
      });
    }
  } catch (err) {}
}

function closeModal() {
  var modal = document.getElementById('appointment-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  document.body.style.overflow = '';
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

  try {
    if (window.gtag) {
      gtag('event', 'appointment_submit', {
        event_category: 'conversion',
        event_label: t || 'any'
      });
    }
  } catch (err) {}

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

// Track key patient conversion actions in Google Analytics across all pages
document.addEventListener('click', function (e) {
  try {
    if (!window.gtag || !e.target || !e.target.closest) return;
    var link = e.target.closest('a[href]');
    if (!link) return;
    var href = link.getAttribute('href') || '';
    if (href.indexOf('tel:') === 0) {
      gtag('event', 'call_click', { event_category: 'engagement', event_label: href });
    } else if (href.indexOf('wa.me/') !== -1) {
      gtag('event', 'whatsapp_click', { event_category: 'engagement', event_label: link.textContent.trim().slice(0, 60) });
    } else if (href.indexOf('maps.app.goo.gl') !== -1 || href.indexOf('google.com/maps') !== -1) {
      gtag('event', 'directions_click', { event_category: 'engagement', event_label: href });
    } else if (href.indexOf('.pdf') !== -1) {
      gtag('event', 'checklist_download', { event_category: 'engagement', event_label: href });
    } else if (href.indexOf('writereview') !== -1 || href === '/review/') {
      gtag('event', 'review_click', { event_category: 'engagement', event_label: href });
    }
  } catch (err) {}
});

document.querySelectorAll('.email-link[data-user][data-domain]').forEach(function (link) {
  var address = link.dataset.user + '@' + link.dataset.domain;
  link.href = 'mailto:' + address;
  link.textContent = address;
});

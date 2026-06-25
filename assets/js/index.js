function openModal() {
  document.getElementById('appointment-modal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('appointment-modal').classList.add('hidden');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
    closeMobileMenu();
  }
});

document.getElementById('appointment-modal').addEventListener('click', (e) => {
  if (e.target === e.currentTarget) closeModal();
});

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

  var msg = 'Namaste Doctor, I would like to book an appointment.\n\n'
    + 'Name: ' + n + '\nPhone: ' + p + '\nPreferred Time: ' + t
    + (c ? '\nConcern: ' + c : '');

  window.open('https://wa.me/919634274830?text=' + encodeURIComponent(msg), '_blank');
  closeModal();
}

// Mobile menu toggle
function toggleMobileMenu() {
  var menu = document.getElementById('mobile-menu');
  var btn = document.getElementById('mobile-menu-btn');
  var hamburger = document.getElementById('hamburger-icon');
  var closeIc = document.getElementById('close-icon');
  var isOpen = !menu.classList.contains('hidden');

  if (isOpen) {
    menu.classList.add('hidden');
    hamburger.classList.remove('hidden');
    closeIc.classList.add('hidden');
    btn.setAttribute('aria-expanded', 'false');
  } else {
    menu.classList.remove('hidden');
    hamburger.classList.add('hidden');
    closeIc.classList.remove('hidden');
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

// Track call clicks in Google Analytics
document.addEventListener('click', function (e) {
  try {
    var link = e.target.closest && e.target.closest('a[href^="tel:"]');
    if (link && window.gtag) {
      gtag('event', 'call_click', {
        event_category: 'engagement',
        event_label: link.getAttribute('href')
      });
    }
  } catch (err) {
  }
});

document.querySelectorAll('.email-link[data-user][data-domain]').forEach(function (link) {
  var address = link.dataset.user + '@' + link.dataset.domain;
  link.href = 'mailto:' + address;
  link.textContent = address;
});

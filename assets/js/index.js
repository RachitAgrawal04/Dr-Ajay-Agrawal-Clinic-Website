function openModal() {
  document.getElementById('appointment-modal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('appointment-modal').classList.add('hidden');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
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

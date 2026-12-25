document.addEventListener('DOMContentLoaded', () => {
  const yearSpan = document.getElementById('yearSpan');
  if (yearSpan) yearSpan.textContent = String(new Date().getFullYear());

  // Mobile Menu Toggle
  const menuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener('click', () => {
      const isHidden = mobileDrawer.hasAttribute('hidden');
      if (isHidden) {
        mobileDrawer.removeAttribute('hidden');
        menuBtn.setAttribute('aria-expanded', 'true');
      } else {
        mobileDrawer.setAttribute('hidden', '');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });

    mobileDrawer.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('click', () => {
        mobileDrawer.setAttribute('hidden', '');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Booking Modal
  const modal = document.getElementById('bookingModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const serviceInput = document.getElementById('bookingServiceInput');
  const bookingForm = document.getElementById('bookingForm');
  const bookingStatus = document.getElementById('bookingStatus');

  document.querySelectorAll('.js-open-booking').forEach((btn) => {
    btn.addEventListener('click', () => {
      const serviceName = btn.getAttribute('data-service') || 'General Consultation';
      if (serviceInput) serviceInput.value = serviceName;
      if (bookingStatus) bookingStatus.textContent = '';
      if (modal) modal.removeAttribute('hidden');
    });
  });

  if (closeModalBtn && modal) {
    closeModalBtn.addEventListener('click', () => modal.setAttribute('hidden', ''));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.setAttribute('hidden', '');
    });
  }

  if (bookingForm && bookingStatus) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(bookingForm);
      const svc = data.get('service') || 'Service';
      const date = data.get('date') || '';
      const time = data.get('time') || '';
      bookingStatus.textContent = `Confirmed: ${svc} on ${date} at ${time}. Our team will contact you shortly.`;
      bookingForm.reset();
      if (serviceInput) serviceInput.value = String(svc);
    });
  }

  // Contact Quote Form
  const contactForm = document.getElementById('contactForm');
  const contactStatus = document.getElementById('contactStatus');
  if (contactForm && contactStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(contactForm);
      const firstName = data.get('firstName') || 'Client';
      contactStatus.textContent = `Thank you, ${firstName}. Your ELECTRICAL-SYSTEMS request has been logged.`;
      contactForm.reset();
    });
  }
});

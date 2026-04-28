/* ═════════════════════════════════════
   Contact Modal
   ═════════════════════════════════════ */

export function initContactModal() {
  const openBtns = document.querySelectorAll('[data-modal="contact"]');
  const backdrop = document.getElementById('contact-modal');
  const closeBtn = document.getElementById('modal-close');

  if (!backdrop) return;

  function openModal() {
    backdrop.classList.add('active');
    backdrop.classList.remove('closing');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    backdrop.classList.add('closing');
    setTimeout(() => {
      backdrop.classList.remove('active', 'closing');
      document.body.style.overflow = '';
    }, 300);
  }

  openBtns.forEach(btn => btn.addEventListener('click', openModal));
  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop.classList.contains('active')) {
      closeModal();
    }
  });

  // Form submission
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      // Add submission logic here (Formspree, Discord webhook, etc.)
      const btn = form.querySelector('button[type="submit"]');
      btn.textContent = 'Message Sent! ✓';
      btn.style.background = '#10B981';
      setTimeout(() => {
        closeModal();
        btn.textContent = 'Send Message';
        btn.style.background = '';
        form.reset();
      }, 2000);
    });
  }
}

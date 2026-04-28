/* ═════════════════════════════════════
   FAQ Accordion
   ═════════════════════════════════════ */

export function initFAQ() {
  const items = document.querySelectorAll('.faq-item');
  if (!items.length) return;

  items.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    // Only add listener once
    if (question.dataset.initialized) return;
    question.dataset.initialized = 'true';

    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all items
      items.forEach(other => {
        other.classList.remove('active');
        const otherAnswer = other.querySelector('.faq-answer');
        otherAnswer.style.maxHeight = '0';
      });

      // Open clicked item (if it wasn't already open)
      if (!isActive) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
}

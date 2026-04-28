/* ═════════════════════════════════════
   Text Pressure Effect
   ═════════════════════════════════════ */

export function initTextPressure() {
  const headline = document.querySelector('.hero-headline');
  if (!headline) return;

  const text = headline.textContent.trim();
  headline.innerHTML = '';
  
  // Use a named function so we can remove it if needed, or just remove all listeners by cloning if necessary
  // But since we want to keep it simple, let's just make sure we don't stack listeners too much.
  // Actually, let's just replace the node to clear listeners.
  const newHeadline = headline.cloneNode(true);
  headline.parentNode.replaceChild(newHeadline, headline);
  
  const target = newHeadline;
  target.innerHTML = '';

  // Wrap each word in a span
  text.split(' ').forEach((word, i) => {
    const wordSpan = document.createElement('span');
    wordSpan.className = 'hero-headline-word';
    wordSpan.textContent = word;
    target.appendChild(wordSpan);

    if (i < text.split(' ').length - 1) {
      target.appendChild(document.createTextNode(' '));
    }
  });

  const words = target.querySelectorAll('.hero-headline-word');

  target.addEventListener('mousemove', (e) => {
    const rect = target.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    words.forEach(word => {
      const wordRect = word.getBoundingClientRect();
      const wordCenterX = wordRect.left + wordRect.width / 2 - rect.left;
      const wordCenterY = wordRect.top + wordRect.height / 2 - rect.top;

      const dx = mouseX - wordCenterX;
      const dy = mouseY - wordCenterY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const maxDist = 300;

      if (dist < maxDist) {
        const force = (1 - dist / maxDist) * 12;
        const angle = Math.atan2(dy, dx);
        const tx = Math.cos(angle) * force * -0.5;
        const ty = Math.sin(angle) * force * -0.5;
        const scale = 1 + (1 - dist / maxDist) * 0.08;

        word.style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`;
      } else {
        word.style.transform = '';
      }
    });
  });

  target.addEventListener('mouseleave', () => {
    words.forEach(word => {
      word.style.transform = '';
    });
  });
}

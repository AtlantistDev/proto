/* ═════════════════════════════════════
   Scroll Animations + Parallax
   ═════════════════════════════════════ */

export function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('[data-animate]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        
        // Stagger children
        const children = entry.target.querySelectorAll('[data-stagger]');
        children.forEach((child, i) => {
          child.style.transitionDelay = `${(i + 1) * 80}ms`;
          setTimeout(() => {
            child.classList.add('animate-in');
          }, 50);
        });

        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  animatedElements.forEach(el => observer.observe(el));

  // Hero parallax
  const heroBg = document.querySelector('.hero-bg');
  const heroOrbs = document.querySelector('.hero-orbs');

  if (heroBg || heroOrbs) {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      const parallaxSpeed = 0.4;

      if (heroBg) {
        heroBg.style.transform = `translateY(${scrollY * parallaxSpeed}px)`;
      }
      if (heroOrbs) {
        heroOrbs.style.transform = `translateY(${scrollY * parallaxSpeed * 0.5}px)`;
      }
    }, { passive: true });
  }
}

// Reveal text on scroll for hero subheadline
export function initRevealText() {
  const container = document.querySelector('.hero-sub');
  if (!container) return;

  const text = container.textContent.trim();
  container.innerHTML = '';

  const words = text.split(' ');
  words.forEach((word, i) => {
    const span = document.createElement('span');
    span.className = 'reveal-word';
    span.textContent = word + ' ';
    span.style.transitionDelay = `${i * 60}ms`;
    container.appendChild(span);
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const wordSpans = container.querySelectorAll('.reveal-word');
        wordSpans.forEach((span, i) => {
          setTimeout(() => {
            span.classList.add('revealed');
          }, i * 80);
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  observer.observe(container);
}

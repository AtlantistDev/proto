/* ═════════════════════════════════════
   Progress Bars + Animated Counters
   ═════════════════════════════════════ */

export function initProgressBars() {
  const statItems = document.querySelectorAll('.stat-item');
  if (!statItems.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const container = entry.target;
        
        // Animate all bars in the stats section
        const fills = container.querySelectorAll('.stat-bar-fill');
        fills.forEach((fill, i) => {
          setTimeout(() => {
            fill.style.width = fill.dataset.width;
          }, i * 150);
        });

        // Animate counters
        const counters = container.querySelectorAll('.stat-value');
        counters.forEach(counter => {
          animateCounter(counter);
        });

        observer.unobserve(container);
      }
    });
  }, { threshold: 0.3 });

  // Observe the stats container
  const statsRight = document.querySelector('.stats-bars');
  if (statsRight) {
    observer.observe(statsRight);
  }
  // Horizontal Scroll Indicators
  const sections = [
    { container: '.process-scroll-container', bar: '#process-scroll-bar' },
    { container: '.testimonials-carousel-wrapper', bar: '#testimonials-scroll-bar' }
  ];

  sections.forEach(item => {
    const container = document.querySelector(item.container);
    const bar = document.querySelector(item.bar);
    
    if (container && bar) {
      // Set initial bar width based on viewport vs total width
      const updateIndicator = () => {
        const scrollLeft = container.scrollLeft;
        const scrollWidth = container.scrollWidth - container.clientWidth;
        if (scrollWidth <= 0) {
          bar.style.display = 'none';
          return;
        }
        bar.style.display = 'block';
        const progress = (scrollLeft / scrollWidth) * 100;
        bar.style.transform = `translateX(${progress * (1 - container.clientWidth / container.scrollWidth)}%)`;
        bar.style.width = `${(container.clientWidth / container.scrollWidth) * 100}%`;
      };

      container.addEventListener('scroll', updateIndicator, { passive: true });
      window.addEventListener('resize', updateIndicator);
      setTimeout(updateIndicator, 100);
    }
  });
}

function animateCounter(el) {
  const target = el.dataset.target;
  const suffix = el.dataset.suffix || '';
  const numTarget = parseInt(target);
  const duration = 1200;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    const current = Math.floor(eased * numTarget);
    el.textContent = current + suffix;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      el.textContent = target + suffix;
    }
  }

  requestAnimationFrame(update);
}

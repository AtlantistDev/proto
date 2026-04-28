/* ═════════════════════════════════════
   Dynamic Island Navbar (Awwwards Level)
   ═════════════════════════════════════ */

export function initNavbar() {
  const pill = document.getElementById('nav-pill');
  const links = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  if (!pill) return;

  const mobileToggle = document.getElementById('mobile-menu-toggle');
  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      pill.classList.toggle('menu-open');
    });
  }

  // Scroll behavior — shrink & blur on scroll
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    if (scrollY > 50) {
      pill.classList.add('scrolled');
    } else {
      pill.classList.remove('scrolled');
    }

    // Optional: Hide navbar on scroll down, show on scroll up (for very clean look)
    // if (scrollY > lastScroll && scrollY > 200) {
    //   pill.style.transform = 'translate(-50%, -150%)';
    // } else {
    //   pill.style.transform = 'translateX(-50%)';
    // }

    lastScroll = scrollY;
  }, { passive: true });

  // Active section tracking with modern smooth observer
  const observer = new IntersectionObserver((entries) => {
    // Find the most visible section
    let mostVisibleConfig = { element: null, ratio: 0 };
    
    entries.forEach(entry => {
      if (entry.isIntersecting && entry.intersectionRatio > mostVisibleConfig.ratio) {
        mostVisibleConfig = { element: entry.target, ratio: entry.intersectionRatio };
      }
    });

    if (mostVisibleConfig.element) {
      const id = mostVisibleConfig.element.id;
      links.forEach(link => {
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
    }
  }, { 
    threshold: [0.1, 0.3, 0.5, 0.7, 0.9],
    rootMargin: '-10% 0px -40% 0px'
  });

  sections.forEach(section => observer.observe(section));

  // Smooth scroll on link click with custom easing
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const target = document.querySelector(targetId);
      
      if (target) {
        // Simple smooth scroll (browser native)
        target.scrollIntoView({ behavior: 'smooth' });
        
        // Manual active class update for immediate feedback
        links.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        
        // Close menu on mobile after click
        pill.classList.remove('menu-open');
      }
    });
  });
}

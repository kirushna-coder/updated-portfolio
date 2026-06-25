document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('.site-nav a');
  const sections = document.querySelectorAll('section[id]');

  const setActiveLink = () => {
    const scrollPosition = window.scrollY + window.innerHeight / 3;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionBottom = sectionTop + section.offsetHeight;
      const id = section.getAttribute('id');
      const link = document.querySelector(`.site-nav a[href="#${id}"]`);

      if (!link) return;

      if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
        link.classList.add('active-link');
      } else {
        link.classList.remove('active-link');
      }
    });
  };

  navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  window.addEventListener('scroll', setActiveLink);
  setActiveLink();

  // Initialize Lucide icons
  const initLucideIcons = () => {
    if (window.lucide) {
      lucide.createIcons();
    } else {
      // Retry if lucide hasn't loaded yet
      setTimeout(initLucideIcons, 100);
    }
  };
  initLucideIcons();
});

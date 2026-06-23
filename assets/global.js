class AllstarTheme {
  constructor() {
    this.initMobileMenu();
    this.initFaq();
    this.initScrollReveal();
  }

  initMobileMenu() {
    const menuToggle = document.querySelector('[data-menu-toggle]');
    const mobileMenu = document.querySelector('[data-mobile-menu]');
    const header = document.querySelector('.header');

    if (!menuToggle || !mobileMenu) return;

    menuToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', isOpen);
      document.body.classList.toggle('menu-open', isOpen);
      header?.classList.toggle('menu-open', isOpen);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
        mobileMenu.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('menu-open');
        header?.classList.remove('menu-open');
      }
    });
  }

  initFaq() {
    document.querySelectorAll('.faq-item').forEach((item) => {
      const summary = item.querySelector('.faq-item__question');
      if (!summary) return;

      summary.addEventListener('click', () => {
        const isOpen = item.hasAttribute('open');
        item.closest('.faq-list')?.querySelectorAll('.faq-item[open]').forEach((openItem) => {
          if (openItem !== item) openItem.removeAttribute('open');
        });
        if (isOpen) {
          item.removeAttribute('open');
        } else {
          item.setAttribute('open', '');
        }
      });
    });
  }

  initScrollReveal() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const sections = document.querySelectorAll(
      '#MainContent .section:not(.hero):not(.section-cta-banner)'
    );

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -5% 0px' }
    );

    sections.forEach((section) => {
      section.classList.add('section--reveal');
      observer.observe(section);
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new AllstarTheme();
});

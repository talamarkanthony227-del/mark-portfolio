const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

document.body.classList.add('page-ready');

const emailCtas = document.querySelectorAll('.email-cta');
const desktopEmailQuery = window.matchMedia('(min-width: 761px)');

const updateEmailCtas = () => {
  const isDesktop = desktopEmailQuery.matches;

  emailCtas.forEach((link) => {
    link.href = isDesktop ? link.dataset.desktopHref : link.dataset.mobileHref;

    if (isDesktop) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    } else {
      link.removeAttribute('target');
      link.removeAttribute('rel');
    }
  });
};

if (emailCtas.length) {
  updateEmailCtas();
  desktopEmailQuery.addEventListener('change', updateEmailCtas);
  window.addEventListener('resize', updateEmailCtas, { passive: true });
}

if (navToggle && siteNav) {
  const closeMenu = () => {
    siteNav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open menu');
  };

  navToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  });

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && siteNav.classList.contains('is-open')) {
      closeMenu();
      navToggle.focus();
    }
  });
}

document.querySelectorAll('.details-toggle').forEach((button) => {
  const details = document.getElementById(button.getAttribute('aria-controls'));
  if (!details) return;

  button.addEventListener('click', () => {
    const isExpanded = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!isExpanded));
    details.hidden = isExpanded;
    button.querySelector('span:first-child').textContent = isExpanded
      ? 'View project details'
      : 'Hide project details';
  });
});

document.querySelectorAll('.button, .nav-toggle, .details-toggle').forEach((control) => {
  control.addEventListener('click', () => {
    if (reduceMotion.matches) return;

    control.classList.remove('is-clicked');
    void control.offsetWidth;
    control.classList.add('is-clicked');
    window.setTimeout(() => control.classList.remove('is-clicked'), 320);
  });
});

const revealItems = document.querySelectorAll('.reveal');

if (reduceMotion.matches || !('IntersectionObserver' in window)) {
  revealItems.forEach((item) => item.classList.add('visible'));
} else {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
}

const parallaxTarget = document.querySelector('[data-parallax]');
if (parallaxTarget && !reduceMotion.matches) {
  let animationFrame = 0;

  window.addEventListener('scroll', () => {
    if (animationFrame) return;

    animationFrame = window.requestAnimationFrame(() => {
      const offset = Math.min(window.scrollY * 0.045, 28);
      parallaxTarget.style.setProperty('--parallax-y', `${offset}px`);
      animationFrame = 0;
    });
  }, { passive: true });
}

const certificateDialog = document.querySelector('.certificate-dialog');
const certificateDialogImage = document.querySelector('.certificate-dialog-image');
const certificateDialogTitle = document.querySelector('.certificate-dialog-title');
const certificateDialogClose = document.querySelector('.certificate-dialog-close');

if (certificateDialog && certificateDialogImage && certificateDialogTitle && certificateDialogClose) {
  document.querySelectorAll('[data-certificate]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      certificateDialogImage.src = trigger.dataset.certificate;
      certificateDialogImage.alt = trigger.dataset.certificateTitle;
      certificateDialogTitle.textContent = trigger.dataset.certificateTitle;
      certificateDialog.showModal();
    });
  });

  certificateDialogClose.addEventListener('click', () => certificateDialog.close());
  certificateDialog.addEventListener('click', (event) => {
    if (event.target === certificateDialog) certificateDialog.close();
  });
}

const yearTarget = document.getElementById('year');
if (yearTarget) {
  yearTarget.textContent = new Date().getFullYear();
}

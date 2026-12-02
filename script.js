const menuButton = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('#main-nav');

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Abrir menú' : 'Cerrar menú');
  mainNav.classList.toggle('is-open', !isOpen);
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Abrir menú');
    mainNav.classList.remove('is-open');
  });
});

const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');
contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = contactForm.elements.name.value.trim();
  const email = contactForm.elements.email.value.trim();
  const service = contactForm.elements.service.value;

  if (name.length < 2) {
    formStatus.textContent = 'Escribe tu nombre (al menos 2 caracteres).';
    contactForm.elements.name.focus();
    return;
  }
  if (!contactForm.elements.email.validity.valid || !email) {
    formStatus.textContent = 'Revisa el formato de tu email.';
    contactForm.elements.email.focus();
    return;
  }
  if (!service) {
    formStatus.textContent = 'Selecciona el servicio que te interesa.';
    contactForm.elements.service.focus();
    return;
  }
  formStatus.textContent = 'Vista previa correcta. Para recibir solicitudes, configura el canal de contacto del negocio.';
});

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if ('IntersectionObserver' in window && !prefersReducedMotion) {
  const revealTargets = document.querySelectorAll('.intro-grid, .principles, .section-heading, .service-row, .manifesto-copy, .gallery-grid, .booking-intro, .booking-panel, .visit-details');
  revealTargets.forEach((element) => element.classList.add('reveal'));
  document.documentElement.classList.add('reveal-ready');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -28px 0px' });

  revealTargets.forEach((element) => revealObserver.observe(element));
}

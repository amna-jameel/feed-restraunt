
/* =====================================
   FEED RESTAURANT - COMPLETE JAVASCRIPT
===================================== */


/* =====================================
   1. NAVBAR SHADOW
===================================== */

const header = document.querySelector('header');

if (header) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 10);
  }, { passive: true });
}


/* =====================================
   2. SCROLL REVEAL ANIMATION
===================================== */

if ('IntersectionObserver' in window) {

  document.documentElement.classList.add('js');

  const reveal = new IntersectionObserver(entries => {

    entries.forEach(entry => {

      if (!entry.isIntersecting) return;

      entry.target.classList.add('in');
      reveal.unobserve(entry.target);

    });

  }, {
    threshold: 0.12
  });

  document.querySelectorAll('.reveal').forEach(el => {

    const index = [...el.parentNode.children].indexOf(el);

    el.style.transitionDelay =
      `${index % 3 * 0.12}s, ${index % 3 * 0.12}s, 0s, 0s`;

    reveal.observe(el);

  });


  /* =====================================
     3. ACTIVE NAVIGATION LINK
  ===================================== */

  const spy = new IntersectionObserver(entries => {

    entries.forEach(entry => {

      if (!entry.isIntersecting) return;

      const id = entry.target.id === 'contact-location'
        ? 'contact'
        : entry.target.id;

      document.querySelectorAll('.links a').forEach(link => {

        link.classList.toggle(
          'active',
          link.hash === '#' + id
        );

      });

    });

  }, {
    rootMargin: '-45% 0px -50% 0px'
  });

  document.querySelectorAll('main > section').forEach(section => {
    spy.observe(section);
  });

}


/* =====================================
   4. HERO PLATTER TILT ANIMATION
   Mouse devices only
===================================== */

if (
  matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches
) {

  const hero = document.getElementById('hero-section');
  const stage = document.querySelector('.stage');

  if (hero && stage) {

    const tilt = (x, y) => {

      stage.style.setProperty('--ry', x + 'deg');
      stage.style.setProperty('--rx', y + 'deg');

    };

    hero.addEventListener('mousemove', e => {

      const rect = hero.getBoundingClientRect();

      tilt(
        ((e.clientX - rect.left) / rect.width - 0.5) * 8,
        (0.5 - (e.clientY - rect.top) / rect.height) * 8
      );

    });

    hero.addEventListener('mouseleave', () => {
      tilt(0, 0);
    });

  }

}


/* =====================================
   5. HAMBURGER NAVIGATION
===================================== */

const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.links');

if (menuBtn && navLinks) {

  // Open and close menu
  menuBtn.addEventListener('click', () => {

    const isOpen =
      menuBtn.getAttribute('aria-expanded') === 'true';

    menuBtn.setAttribute('aria-expanded', String(!isOpen));

    navLinks.classList.toggle('open', !isOpen);

  });


  // Close menu after clicking a navigation link
  navLinks.querySelectorAll('a').forEach(link => {

    link.addEventListener('click', () => {

      menuBtn.setAttribute('aria-expanded', 'false');

      navLinks.classList.remove('open');

    });

  });


  // Close menu when clicking outside navbar
  document.addEventListener('click', event => {

    if (!event.target.closest('nav')) {

      menuBtn.setAttribute('aria-expanded', 'false');

      navLinks.classList.remove('open');

    }

  });


  // Close menu when switching to desktop
  window.addEventListener('resize', () => {

    if (window.innerWidth > 800) {

      menuBtn.setAttribute('aria-expanded', 'false');

      navLinks.classList.remove('open');

    }

  });


  // Close menu with Escape key
  document.addEventListener('keydown', event => {

    if (event.key === 'Escape') {

      menuBtn.setAttribute('aria-expanded', 'false');

      navLinks.classList.remove('open');

      menuBtn.focus();

    }

  });

}
document.getElementById("contact-btn").addEventListener("click", () => {
    document.getElementById("contact").scrollIntoView({
        behavior: "smooth"
    });
});
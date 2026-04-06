/* ============================================================
   main.js — Comportamentos interativos da landing page
   ============================================================ */

/**
 * REVEAL ON SCROLL
 * Adiciona a classe .visible nos elementos .reveal
 * conforme entram no viewport (IntersectionObserver).
 */
function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // dispara só uma vez
        }
      });
    },
    { threshold: 0.10 }
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

/**
 * NAVBAR SCROLL SHADOW
 * Adiciona sombra à navbar quando o usuário rola a página.
 */
function initNavbarShadow() {
  const nav = document.querySelector('nav');
  if (!nav) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
      nav.style.boxShadow = '0 4px 20px rgba(43,26,0,.10)';
    } else {
      nav.style.boxShadow = 'none';
    }
  }, { passive: true });
}

/**
 * SMOOTH SCROLL para links âncora internos
 * Garante compatibilidade além do CSS scroll-behavior.
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      closeMobileMenu();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

/**
 * ACTIVE NAV LINK
 * Marca o link da navbar correspondente à seção visível.
 */
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('nav ul a');

  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle(
              'active',
              link.getAttribute('href') === `#${id}`
            );
          });
        }
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach((section) => observer.observe(section));
}

/**
 * HAMBURGER MENU MOBILE
 * Controla a abertura/fechamento do drawer lateral.
 */
function closeMobileMenu() {
  const btn     = document.querySelector('.nav-hamburger');
  const menu    = document.getElementById('nav-mobile-menu');
  const overlay = document.getElementById('nav-overlay');
  if (!btn || !menu || !overlay) return;

  btn.classList.remove('open');
  btn.setAttribute('aria-expanded', 'false');
  menu.classList.remove('open');
  menu.setAttribute('aria-hidden', 'true');
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

function initHamburgerMenu() {
  const btn     = document.querySelector('.nav-hamburger');
  const menu    = document.getElementById('nav-mobile-menu');
  const overlay = document.getElementById('nav-overlay');
  if (!btn || !menu || !overlay) return;

  btn.addEventListener('click', () => {
    const isOpen = menu.classList.contains('open');

    if (isOpen) {
      closeMobileMenu();
    } else {
      btn.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
      menu.classList.add('open');
      menu.setAttribute('aria-hidden', 'false');
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden'; // impede scroll do fundo
    }
  });

  // Fechar ao clicar no overlay
  overlay.addEventListener('click', closeMobileMenu);

  // Fechar com tecla Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMobileMenu();
  });

  // Fechar ao clicar em qualquer link do menu mobile
  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });
}

/* ── Init ── */
document.addEventListener('DOMContentLoaded', () => {
  initReveal();
  initNavbarShadow();
  initSmoothScroll();
  initActiveNav();
  initHamburgerMenu();
});

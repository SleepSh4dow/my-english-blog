/* ═══════════════════════════════════════════════════════
   NEON FUTURISTIC BLOG — script.js
   Interacciones modernas + efectos visuales
═══════════════════════════════════════════════════════ */

// ── 1. MENÚ HAMBURGUESA (con animación) ───────────────
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');

hamburger.addEventListener('click', () => {
  nav.classList.toggle('open');
  hamburger.classList.toggle('active');
});

// Cerrar menú al hacer click en link
document.querySelectorAll('#nav a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    hamburger.classList.remove('active');
  });
});


// ── 2. AÑO AUTOMÁTICO ────────────────────────────────
const footer = document.querySelector('.site-footer');
if (footer) {
  const year = new Date().getFullYear();
  footer.innerHTML = footer.innerHTML.replace('2025', year);
}


// ── 3. SCROLL SUAVE + EFECTO NEON ────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();

      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });

      // efecto glow al llegar
      target.classList.add('neon-focus');
      setTimeout(() => target.classList.remove('neon-focus'), 1200);
    }
  });
});


// ── 4. NAV ACTIVO CON ESTILO NEON ─────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav a');

window.addEventListener('scroll', () => {
  let current = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active-neon');

    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active-neon');
    }
  });
});


// ── 5. ANIMACIÓN DE ENTRADA (fade + glow) ────────────
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, {
  threshold: 0.2
});

document.querySelectorAll('.post-card, .about-card').forEach(el => {
  el.classList.add('hidden');
  observer.observe(el);
});


// ── 6. EFECTO PARALLAX SUAVE (hero) ───────────────────
const hero = document.querySelector('.hero');

window.addEventListener('scroll', () => {
  let offset = window.scrollY;
  if (hero) {
    hero.style.transform = `translateY(${offset * 0.2}px)`;
  }
});


// ── 7. EFECTO HOVER NEON DINÁMICO ────────────────────
document.querySelectorAll('.post-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty('--x', x + 'px');
    card.style.setProperty('--y', y + 'px');
  });
});
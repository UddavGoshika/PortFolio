// Theme toggle
const themeToggle = document.getElementById('themeToggle');
const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
const storedTheme = localStorage.getItem('theme');
if (storedTheme) document.body.className = storedTheme;
else document.body.className = prefersLight ? 'theme-light' : 'theme-dark';

themeToggle?.addEventListener('click', () => {
  document.body.classList.toggle('theme-light');
  document.body.classList.toggle('theme-dark');
  localStorage.setItem('theme', document.body.className);
});

// Mobile nav toggle
const nav = document.querySelector('.site-nav');
const navToggle = document.querySelector('.nav-toggle');
navToggle?.addEventListener('click', () => {
  const expanded = nav.getAttribute('aria-expanded') === 'true';
  nav.setAttribute('aria-expanded', String(!expanded));
  navToggle.setAttribute('aria-expanded', String(!expanded));
});

// Scrollspy + back-to-top
const sections = [...document.querySelectorAll('main section[id]')];
const links = [...document.querySelectorAll('.site-nav a[href^="#"]')];
const toTop = document.getElementById('toTop');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px', threshold: 0.01 });
sections.forEach(s => io.observe(s));

window.addEventListener('scroll', () => {
  toTop?.classList.toggle('visible', window.scrollY > 500);
});
toTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Simple 3D tilt
const tiltCards = document.querySelectorAll('[data-tilt]');
tiltCards.forEach(card => {
  let rect = null;
  card.addEventListener('mousemove', (e) => {
    if (!rect) rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((y / rect.height) - 0.5) * -10; // rotateX
    const ry = ((x / rect.width) - 0.5) * 10;   // rotateY
    card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = `perspective(800px) rotateX(0) rotateY(0)`;
    rect = null;
  });
});

// Reveal on scroll
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealIO = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.animate([
          { opacity: 0, transform: 'translateY(12px)' },
          { opacity: 1, transform: 'translateY(0)' }
        ], { duration: 400, easing: 'ease-out', fill: 'both' });
        revealIO.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.card, .glass, .badge-card, .list-card').forEach(el => revealIO.observe(el));
}

// Filters for projects
const filterButtons = document.querySelectorAll('.filters .chip');
const projectGrid = document.getElementById('projectGrid');
filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const tag = btn.getAttribute('data-filter');
    [...projectGrid.children].forEach(card => {
      const tags = (card.getAttribute('data-tags') || '').split(' ');
      const show = tag === 'all' || tags.includes(tag);
      card.style.display = show ? '' : 'none';
    });
  });
});

// Modals (dialog)
function wireModalTriggers() {
  document.querySelectorAll('[data-modal]').forEach(el => {
    const id = el.getAttribute('data-modal');
    const dlg = document.querySelector(id);
    if (!dlg) return;
    const open = () => dlg.showModal();
    el.addEventListener('click', open);
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter') open(); });
    dlg.querySelectorAll('[data-close]').forEach(btn => btn.addEventListener('click', () => dlg.close()));
  });
}
wireModalTriggers();

// Forms (demo only)
function toast(msg, ok = true) {
  const t = document.createElement('div');
  t.textContent = msg;
  t.style.position = 'fixed';
  t.style.left = '50%';
  t.style.bottom = '24px';
  t.style.transform = 'translateX(-50%)';
  t.style.padding = '10px 14px';
  t.style.borderRadius = '10px';
  t.style.border = '1px solid rgba(255,255,255,0.15)';
  t.style.background = ok ? 'rgba(48,233,255,0.18)' : 'rgba(255,77,222,0.18)';
  t.style.backdropFilter = 'blur(8px)';
  t.style.zIndex = '100';
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 1800);
}

function handleForm(formId) {
  const form = document.getElementById(formId);
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = (data.get('name') || '').toString().trim();
    const email = (data.get('email') || '').toString().trim();
    const message = (data.get('message') || '').toString().trim();
    if (!name || !email || !message) return toast('Please fill all fields', false);
    // Demo only — integrate Formspree/Resend later
    form.reset();
    toast('Submitted! (Demo)');
  });
}
handleForm('contactForm');
handleForm('collabForm');

// Accessibility: close dialogs on Escape
document.querySelectorAll('dialog').forEach(d => {
  d.addEventListener('cancel', (e) => e.preventDefault()); // prevent default close to keep consistent
  d.addEventListener('keydown', (e) => { if (e.key === 'Escape') d.close(); });
});






// Mobile menu
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
menuToggle.addEventListener('click', () => mobileMenu.classList.toggle('open'));
document.querySelectorAll('.mob-link').forEach(l => l.addEventListener('click', () => mobileMenu.classList.remove('open')));

// Veille filter
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.veille-article').forEach(a => {
      a.classList.toggle('hidden', filter !== 'all' && a.dataset.category !== filter);
      if (a.classList.contains('hidden')) a.classList.remove('expanded');
    });
  });
});

// Article accordion
function toggleArticle(header) {
  const article = header.parentElement;
  const isExpanded = article.classList.contains('expanded');
  document.querySelectorAll('.veille-article.expanded').forEach(a => a.classList.remove('expanded'));
  if (!isExpanded) article.classList.add('expanded');
}

// Fade-in on scroll
const fadeEls = document.querySelectorAll('.skill-card, .project-card, .cert-card, .veille-article, .timeline-item, .contact-link');
const fadeObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.style.opacity = '1'; e.target.style.transform = 'translateY(0)'; }
  });
}, { threshold: 0.06 });
fadeEls.forEach(el => {
  el.style.opacity = '0'; el.style.transform = 'translateY(14px)';
  el.style.transition = 'opacity .35s ease, transform .35s ease';
  fadeObs.observe(el);
});

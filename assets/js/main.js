// Deindl Redesign: Interaktion

// Mobile Navigation
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.main-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
}

// Kategorie-Filter (Unser Geflügel)
const filterBar = document.querySelector('[data-filter-bar]');
if (filterBar) {
  const cards = document.querySelectorAll('.animal-card');
  filterBar.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    filterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.filter;
    cards.forEach(card => {
      card.classList.toggle('hidden', cat !== 'alle' && card.dataset.cat !== cat);
    });
  });
}

// Tabs (Zubehör)
const tabBar = document.querySelector('[data-tab-bar]');
if (tabBar) {
  const panels = document.querySelectorAll('.tab-panel');
  tabBar.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    tabBar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    panels.forEach(p => p.classList.toggle('active', p.id === 'tab-' + btn.dataset.tab));
  });
}

// Sanftes Einblenden beim Scrollen
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));

const search = document.getElementById('productSearch');
const filter = document.getElementById('categoryFilter');
const cards = [...document.querySelectorAll('.product-card')];
function filterProducts() {
  const term = (search?.value || '').toLowerCase().trim();
  const category = filter?.value || 'all';
  cards.forEach(card => {
    const matchesText = (card.dataset.search + ' ' + card.textContent).toLowerCase().includes(term);
    const matchesCategory = category === 'all' || card.dataset.category === category;
    card.classList.toggle('hidden', !(matchesText && matchesCategory));
  });
}
search?.addEventListener('input', filterProducts);
filter?.addEventListener('change', filterProducts);

document.getElementById('year').textContent = new Date().getFullYear();

// Customer feedback is submitted securely to the configured FormSubmit endpoint
// using the normal HTML POST form in index.html. No browser-only storage is used.

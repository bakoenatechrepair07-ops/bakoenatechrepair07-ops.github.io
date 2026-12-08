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

const feedbackForm = document.getElementById('feedbackForm');
const feedbackStatus = document.getElementById('feedbackStatus');
const feedbackList = document.getElementById('publishedFeedback');
const STORAGE_KEY = 'bakoenaTechRepairFeedback';

function renderFeedback() {
  let entries = [];
  try { entries = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); } catch (_) {}
  feedbackList.innerHTML = '';
  entries.slice(-5).reverse().forEach(entry => {
    const item = document.createElement('div');
    item.className = 'feedback-entry';
    const name = document.createElement('strong');
    name.textContent = `${entry.name} · ${entry.rating}`;
    const message = document.createElement('span');
    message.textContent = entry.message;
    item.append(name, message);
    feedbackList.append(item);
  });
}
feedbackForm?.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(feedbackForm);
  const entry = {
    name: String(data.get('name')).trim(),
    rating: String(data.get('rating')),
    message: String(data.get('message')).trim()
  };
  if (!entry.name || !entry.rating || !entry.message) return;
  let entries = [];
  try { entries = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); } catch (_) {}
  entries.push(entry);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    feedbackStatus.textContent = 'Thank you! Your feedback has been saved in this browser.';
    feedbackForm.reset();
    renderFeedback();
  } catch (_) {
    feedbackStatus.textContent = 'Feedback could not be saved on this device. Please try again.';
  }
});
renderFeedback();

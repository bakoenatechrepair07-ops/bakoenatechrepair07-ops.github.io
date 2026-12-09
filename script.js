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

// AUTOMATIC CUSTOMER REVIEWS
// After deploying the Google Apps Script backend, paste its /exec URL below.
const BAKOENA_REVIEWS_API = "https://script.google.com/macros/s/AKfycbysFSZG7VesY9Qw9vPfQrt0h4PcFFKTucRUBfFqRAd0_hgubSebCatAzKOMWflDb4EZ-g/exec";

const feedbackForm = document.getElementById("feedbackForm");
const feedbackStatus = document.getElementById("feedbackStatus");
const testimonialList = document.getElementById("testimonialList");

function escapeReviewText(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));
}

function renderApprovedReviews(reviews) {
  if (!testimonialList) return;
  if (!Array.isArray(reviews) || reviews.length === 0) {
    testimonialList.innerHTML = '<p class="testimonial-empty-state">No approved reviews yet. Be the first to share your experience.</p>';
    return;
  }
  testimonialList.innerHTML = reviews.map(review => {
    const name = escapeReviewText(review.name || "Customer");
    const message = escapeReviewText(review.message || "");
    const rating = String(review.rating || "");
    const stars = rating === "Excellent" ? 5 : rating === "Good" ? 4 : rating === "Average" ? 3 : rating === "Needs improvement" ? 2 : 0;
    const initials = escapeReviewText((review.name || "C").trim().charAt(0).toUpperCase());
    return `<article class="testimonial-card">
      <div class="testimonial-stars" aria-label="${stars} out of 5 stars">${"★".repeat(stars)}${"☆".repeat(5-stars)}</div>
      <blockquote>“${message}”</blockquote>
      <div class="testimonial-author"><span class="testimonial-avatar" aria-hidden="true">${initials}</span>
      <div><strong>${name}</strong><small>Customer review · ${escapeReviewText(rating)}</small></div></div>
    </article>`;
  }).join("");
}

function loadApprovedReviews() {
  if (!testimonialList) return;
  if (!BAKOENA_REVIEWS_API.startsWith("https://script.google.com/")) {
    testimonialList.innerHTML = '<p class="testimonial-empty-state">Customer reviews will appear here after the owner connects the review system.</p>';
    return;
  }
  const callbackName = "bakoenaReviewsCallback";
  window[callbackName] = renderApprovedReviews;
  const oldScript = document.getElementById("bakoenaReviewsLoader");
  if (oldScript) oldScript.remove();
  const script = document.createElement("script");
  script.id = "bakoenaReviewsLoader";
  script.src = `${BAKOENA_REVIEWS_API}?action=approved&callback=${callbackName}&_=${Date.now()}`;
  script.onerror = () => {
    testimonialList.innerHTML = '<p class="testimonial-empty-state">Reviews are temporarily unavailable. Please check back soon.</p>';
  };
  document.body.appendChild(script);
}

loadApprovedReviews();

feedbackForm?.addEventListener("submit", event => {
  if (!BAKOENA_REVIEWS_API.startsWith("https://script.google.com/")) {
    if (feedbackStatus) feedbackStatus.textContent = "Your email feedback will be sent. The automatic review system still needs to be connected by the owner.";
    return;
  }
  const formData = new FormData(feedbackForm);
  // Ignore likely bot submissions caught by the hidden honeypot field.
  if (String(formData.get("_honey") || "").trim()) {
    event.preventDefault();
    return;
  }
  const params = new URLSearchParams();
  ["name", "email", "rating", "message", "permission_to_publish"].forEach(key => {
    params.set(key, String(formData.get(key) || ""));
  });
  params.set("website", "");
  fetch(BAKOENA_REVIEWS_API, {
    method: "POST",
    mode: "no-cors",
    body: params,
    keepalive: true
  }).then(() => {
    if (feedbackStatus) feedbackStatus.textContent =
      formData.get("permission_to_publish")
        ? "Thank you! Your review has been sent for the owner's approval. It will appear publicly after approval."
        : "Thank you! Your feedback has been sent privately to the business.";
    feedbackForm.reset();
  }).catch(() => {
    if (feedbackStatus) feedbackStatus.textContent = "Your email feedback was submitted. The review database could not be reached; please try again later.";
  });
});

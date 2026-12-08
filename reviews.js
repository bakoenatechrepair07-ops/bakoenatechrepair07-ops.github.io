import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./supabase-config.js";

const configured = SUPABASE_URL.startsWith("https://") && !SUPABASE_URL.includes("PASTE_") && !SUPABASE_ANON_KEY.includes("PASTE_");
const form = document.querySelector("#public-review-form");
const status = document.querySelector("#review-form-status");
const list = document.querySelector("#public-review-list");
const average = document.querySelector("#review-average");

if (!configured) {
  if (status) status.textContent = "Reviews are not connected yet. The website administrator must finish the secure database setup.";
  if (list) list.innerHTML = "<p>Customer reviews will appear here after the review system is connected.</p>";
} else {
  const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

  async function loadReviews() {
    const { data, error } = await supabase.from("customer_reviews")
      .select("id, customer_name, rating, review_text, created_at")
      .eq("status", "approved").order("created_at", { ascending: false }).limit(30);
    if (error) {
      list.innerHTML = "<p>Reviews are temporarily unavailable. Please try again later.</p>";
      return;
    }
    if (!data.length) {
      list.innerHTML = "<p>No public reviews yet. Be the first to share your experience.</p>";
      average.textContent = "No ratings yet";
      return;
    }
    const avg = data.reduce((sum, item) => sum + item.rating, 0) / data.length;
    average.textContent = `${avg.toFixed(1)} / 5 · ${data.length} approved review${data.length === 1 ? "" : "s"}`;
    list.replaceChildren();
    data.forEach(item => {
      const card = document.createElement("article");
      card.className = "public-review-card";
      const stars = document.createElement("div");
      stars.className = "review-stars";
      stars.textContent = "★".repeat(item.rating) + "☆".repeat(5 - item.rating);
      const name = document.createElement("strong");
      name.textContent = item.customer_name;
      const comment = document.createElement("p");
      comment.textContent = item.review_text;
      const date = document.createElement("small");
      date.textContent = new Date(item.created_at).toLocaleDateString();
      card.append(stars, name, comment, date);
      list.append(card);
    });
  }

  form?.addEventListener("submit", async event => {
    event.preventDefault();
    const values = new FormData(form);
    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    status.textContent = "Submitting your review…";
    const payload = {
      customer_name: String(values.get("customer_name") || "").trim(),
      rating: Number(values.get("rating")),
      review_text: String(values.get("review_text") || "").trim(),
      public_consent: values.get("public_consent") === "on"
    };
    const { error } = await supabase.from("customer_reviews").insert(payload);
    button.disabled = false;
    if (error) {
      status.textContent = "Sorry, your review could not be submitted. Please try again later.";
      return;
    }
    form.reset();
    status.textContent = "Thank you! Your review has been received privately and will appear if approved.";
  });

  loadReviews();
}

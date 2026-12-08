-- Bakoena Tech & Repairs customer reviews
create extension if not exists pgcrypto;

create table if not exists public.customer_reviews (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null check (char_length(customer_name) between 1 and 60),
  rating int not null check (rating between 1 and 5),
  review_text text not null check (char_length(review_text) between 1 and 1000),
  public_consent boolean not null default false check (public_consent = true),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now()
);

alter table public.customer_reviews enable row level security;

-- Visitors can submit reviews, but cannot read private/pending entries or change their status.
create policy "Visitors submit reviews for moderation"
on public.customer_reviews for insert
to anon, authenticated
with check (
  status = 'pending'
  and public_consent = true
  and char_length(trim(customer_name)) > 0
  and char_length(trim(review_text)) > 0
  and rating between 1 and 5
);

-- Visitors can read approved reviews only.
create policy "Anyone can read approved reviews"
on public.customer_reviews for select
to anon, authenticated
using (status = 'approved');

-- ADMIN SETUP:
-- 1. Create your admin user in Supabase Authentication > Users.
-- 2. Copy that user's UUID.
-- 3. Replace YOUR_ADMIN_USER_UUID below with the UUID and run this policy.
create policy "Admin can read all reviews"
on public.customer_reviews for select
to authenticated
using (auth.uid() = 'YOUR_ADMIN_USER_UUID'::uuid);

create policy "Admin can moderate reviews"
on public.customer_reviews for update
to authenticated
using (auth.uid() = 'YOUR_ADMIN_USER_UUID'::uuid)
with check (auth.uid() = 'YOUR_ADMIN_USER_UUID'::uuid);

-- No public delete policy is created. Rejected submissions remain private.

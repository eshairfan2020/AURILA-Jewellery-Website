-- Run this in the Supabase SQL editor (Dashboard -> SQL Editor -> New query).
-- Safe to run more than once.
create table if not exists public.orders (
  id text primary key,
  created_at timestamptz not null default now(),
  data jsonb not null
);

alter table public.orders enable row level security;

-- The shop (anon key) needs table access. RLS policies below still apply.
grant select, insert on public.orders to anon;

-- Allow the shop to save a new order.
drop policy if exists "anon can insert orders" on public.orders;
create policy "anon can insert orders"
  on public.orders
  for insert
  to anon
  with check (true);

-- Allow the shop to read an order by its id (for the confirmation page).
drop policy if exists "anon can read orders" on public.orders;
create policy "anon can read orders"
  on public.orders
  for select
  to anon
  using (true);

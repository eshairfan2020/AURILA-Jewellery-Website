-- Admin panel setup.
-- Do these steps in the Supabase dashboard first:
--   1. Authentication -> Users -> Add user. Enter the admin email and a password.
--      Turn on "Auto Confirm User" so you can sign in at once.
--   2. Authentication -> Sign In / Providers. Turn OFF "Allow new users to sign up".
-- Then run this SQL in the SQL Editor (Dashboard -> SQL Editor -> New query).

-- Signed-in admin users need access to the orders table.
grant usage on schema public to authenticated;
grant select, update on table public.orders to authenticated;

-- Allow signed-in admin users to read all orders.
drop policy if exists "admins can read orders" on public.orders;
create policy "admins can read orders"
  on public.orders
  for select
  to authenticated
  using (true);

-- Allow signed-in admin users to change an order (for example, its status).
drop policy if exists "admins can update orders" on public.orders;
create policy "admins can update orders"
  on public.orders
  for update
  to authenticated
  using (true)
  with check (true);

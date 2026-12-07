-- Run this file in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  role text not null default 'USER' check (role in ('OWNER','ADMIN','STAFF','USER')),
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  service text not null check (service in ('ROBux_TOPUP','GAME_SERVICE')),
  description text not null,
  amount_vnd integer not null default 0 check (amount_vnd >= 0),
  status text not null default 'PENDING' check (status in ('PENDING','CONFIRMED','IN_PROGRESS','COMPLETED','CANCELLED')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.orders enable row level security;

create policy "read own profile" on public.profiles for select
  using (auth.uid() = id);
create policy "update own display name" on public.profiles for update
  using (auth.uid() = id) with check (auth.uid() = id and role = (select p.role from public.profiles p where p.id = auth.uid()));
create policy "read own orders" on public.orders for select
  using (auth.uid() = user_id);
create policy "create own orders" on public.orders for insert
  with check (auth.uid() = user_id and status = 'PENDING');

create or replace function public.create_profile_for_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, display_name, role)
  values (new.id, coalesce(new.raw_user_meta_data->>'display_name','Thành viên'), 'USER')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.create_profile_for_new_user();

-- IMPORTANT: Promote the shop owner manually from Supabase SQL Editor after signing up.
-- Replace OWNER_EMAIL with the exact email used for your own account.
-- update public.profiles p set role='OWNER'
-- from auth.users u where p.id=u.id and u.email='OWNER_EMAIL';
--
-- Do not expose the service_role key in the browser. For production admin actions,
-- use a server-side route/action that verifies the caller's role before changing roles.

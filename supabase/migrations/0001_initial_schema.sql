-- ACR GADINET: initial PostgreSQL schema for Supabase
-- Apply through Supabase migrations after reviewing the project environment.
create extension if not exists pgcrypto;

create type public.app_role as enum ('customer','affiliate','producer','moderator','admin');
create type public.product_status as enum ('draft','active','archived');
create type public.order_status as enum ('pending_payment','under_review','paid','cancelled','refunded');
create type public.payment_method as enum ('multicaixa_express','bank_transfer','reference','other');
create type public.commission_status as enum ('pending','approved','paid','reversed');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  phone text,
  role public.app_role not null default 'customer',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  producer_id uuid not null references public.profiles(id),
  name text not null,
  slug text not null unique,
  description text not null default '',
  category text,
  price_aoa numeric(14,2) not null check (price_aoa >= 0),
  cover_url text,
  delivery_url text,
  status public.product_status not null default 'draft',
  affiliate_enabled boolean not null default true,
  commission_rate numeric(5,2) not null default 30 check (commission_rate >= 0 and commission_rate <= 100),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.affiliate_profiles (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  referral_code text not null unique,
  payout_phone text,
  payout_method text not null default 'multicaixa_express',
  approved boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.affiliate_clicks (
  id uuid primary key default gen_random_uuid(),
  affiliate_id uuid not null references public.affiliate_profiles(user_id),
  product_id uuid not null references public.products(id),
  visitor_hash text,
  clicked_at timestamptz not null default now()
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  customer_id uuid references public.profiles(id),
  product_id uuid not null references public.products(id),
  affiliate_id uuid references public.affiliate_profiles(user_id),
  customer_name text not null,
  customer_email text,
  customer_phone text not null,
  amount_aoa numeric(14,2) not null check (amount_aoa >= 0),
  status public.order_status not null default 'pending_payment',
  payment_method public.payment_method not null default 'multicaixa_express',
  payment_reference text,
  paid_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.payment_proofs (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  storage_path text not null,
  submitted_by uuid references public.profiles(id),
  reviewed_by uuid references public.profiles(id),
  review_note text,
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.commissions (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null unique references public.orders(id),
  affiliate_id uuid not null references public.affiliate_profiles(user_id),
  amount_aoa numeric(14,2) not null check (amount_aoa >= 0),
  status public.commission_status not null default 'pending',
  created_at timestamptz not null default now(),
  paid_at timestamptz
);

create table public.communities (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id),
  name text not null,
  description text not null default '',
  access_product_id uuid references public.products(id),
  invite_url text,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.community_members (
  community_id uuid not null references public.communities(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (community_id,user_id)
);

create index products_status_created_idx on public.products(status,created_at desc);
create index orders_status_created_idx on public.orders(status,created_at desc);
create index orders_affiliate_idx on public.orders(affiliate_id);
create index commissions_affiliate_status_idx on public.commissions(affiliate_id,status);
create index affiliate_clicks_product_time_idx on public.affiliate_clicks(product_id,clicked_at desc);

-- New accounts always start as customers. Role escalation must be performed by a trusted admin workflow.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles(id,full_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name',''));
  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public
as $$
  select exists(select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.affiliate_profiles enable row level security;
alter table public.affiliate_clicks enable row level security;
alter table public.orders enable row level security;
alter table public.payment_proofs enable row level security;
alter table public.commissions enable row level security;
alter table public.communities enable row level security;
alter table public.community_members enable row level security;

create policy "profiles read self or admin" on public.profiles for select to authenticated
using (id = auth.uid() or public.is_admin());
create policy "profiles update self or admin" on public.profiles for update to authenticated
using (id = auth.uid() or public.is_admin()) with check (id = auth.uid() or public.is_admin());

create policy "active products public read" on public.products for select
using (status = 'active' or producer_id = auth.uid() or public.is_admin());
create policy "producer creates own products" on public.products for insert to authenticated
with check (producer_id = auth.uid() and exists(select 1 from public.profiles p where p.id=auth.uid() and p.role in ('producer','admin')));
create policy "producer updates own products" on public.products for update to authenticated
using (producer_id = auth.uid() or public.is_admin())
with check (producer_id = auth.uid() or public.is_admin());

create policy "affiliate profile self or admin" on public.affiliate_profiles for select to authenticated
using (user_id = auth.uid() or public.is_admin());
create policy "affiliate applies for self" on public.affiliate_profiles for insert to authenticated
with check (user_id = auth.uid() and approved = false);
create policy "affiliate profile update self or admin" on public.affiliate_profiles for update to authenticated
using (user_id = auth.uid() or public.is_admin())
with check (user_id = auth.uid() or public.is_admin());

create policy "affiliate reads own clicks" on public.affiliate_clicks for select to authenticated
using (affiliate_id = auth.uid() or public.is_admin());

create policy "customer reads own orders or admin" on public.orders for select to authenticated
using (customer_id = auth.uid() or affiliate_id = auth.uid() or public.is_admin());
create policy "customer creates own orders" on public.orders for insert to authenticated
with check (customer_id = auth.uid());
create policy "admin manages orders" on public.orders for update to authenticated
using (public.is_admin()) with check (public.is_admin());

create policy "proof owner or admin reads" on public.payment_proofs for select to authenticated
using (submitted_by = auth.uid() or public.is_admin());
create policy "customer submits proof" on public.payment_proofs for insert to authenticated
with check (submitted_by = auth.uid());
create policy "admin reviews proofs" on public.payment_proofs for update to authenticated
using (public.is_admin()) with check (public.is_admin());

create policy "affiliate reads own commissions" on public.commissions for select to authenticated
using (affiliate_id = auth.uid() or public.is_admin());
create policy "admin manages commissions" on public.commissions for all to authenticated
using (public.is_admin()) with check (public.is_admin());

create policy "communities visible to owner members or admin" on public.communities for select to authenticated
using (owner_id = auth.uid() or public.is_admin() or exists(select 1 from public.community_members m where m.community_id=id and m.user_id=auth.uid()));
create policy "owners manage communities" on public.communities for all to authenticated
using (owner_id = auth.uid() or public.is_admin())
with check (owner_id = auth.uid() or public.is_admin());

create policy "members see own membership" on public.community_members for select to authenticated
using (user_id = auth.uid() or public.is_admin());
create policy "admins and community owners manage members" on public.community_members for all to authenticated
using (public.is_admin() or exists(select 1 from public.communities c where c.id=community_id and c.owner_id=auth.uid()))
with check (public.is_admin() or exists(select 1 from public.communities c where c.id=community_id and c.owner_id=auth.uid()));

-- IMPORTANT: order creation, referral attribution, payment approval and commission calculation
-- must be performed by trusted server-side functions/Edge Functions, never by browser input.

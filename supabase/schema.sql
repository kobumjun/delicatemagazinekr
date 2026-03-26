create extension if not exists "pgcrypto";

create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  subtitle text,
  description text,
  price integer not null default 0,
  currency text not null default 'KRW',
  category text not null default 'magazine',
  cover_image_url text,
  hero_image_url text,
  is_featured boolean not null default false,
  published_at timestamptz default now(),
  created_at timestamptz not null default now()
);

create table if not exists product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products(id) on delete cascade,
  image_url text not null,
  kind text not null check (kind in ('detail', 'viewer')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists subscribers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  agreed_to_marketing boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists contacts (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

create table if not exists site_settings (
  id integer primary key default 1,
  instagram_url text,
  facebook_url text,
  updated_at timestamptz not null default now()
);

create table if not exists purchases (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  product_id uuid not null references products(id) on delete cascade,
  provider text not null default 'mock',
  external_payment_id text,
  amount integer not null default 0,
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

create table if not exists user_entitlements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  product_id uuid not null references products(id) on delete cascade,
  source_purchase_id uuid references purchases(id) on delete set null,
  can_view boolean not null default true,
  created_at timestamptz not null default now(),
  unique (user_id, product_id)
);

insert into site_settings(id) values (1) on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

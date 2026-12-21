export const SCHEMA_SQL = `
create table if not exists categories (
  id serial primary key,
  slug text unique not null,
  name_ar text not null,
  sort int not null default 0
);

create table if not exists products (
  id serial primary key,
  slug text unique not null,
  name_ar text not null,
  name_en text not null default '',
  category_slug text not null default 'shirts',
  price int not null default 0,
  compare_at int,
  description text not null default '',
  fabric text not null default '',
  care text not null default '',
  images jsonb not null default '[]'::jsonb,
  colors jsonb not null default '[]'::jsonb,
  sizes jsonb not null default '["S","M","L","XL","XXL"]'::jsonb,
  stock int not null default 0,
  featured boolean not null default false,
  is_active boolean not null default true,
  sort int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists carts (
  id serial primary key,
  token text unique not null,
  created_at timestamptz not null default now()
);

create table if not exists cart_items (
  id serial primary key,
  cart_id int not null references carts(id) on delete cascade,
  product_id int not null references products(id) on delete cascade,
  size text not null default 'M',
  color text not null default '',
  qty int not null default 1,
  unique (cart_id, product_id, size, color)
);

create table if not exists orders (
  id serial primary key,
  number text unique not null,
  customer_name text not null,
  phone text not null,
  email text not null default '',
  governorate text not null,
  city text not null,
  address text not null,
  notes text not null default '',
  subtotal int not null,
  shipping int not null,
  total int not null,
  status text not null default 'new',
  payment_method text not null default 'cod',
  created_at timestamptz not null default now()
);

create table if not exists order_items (
  id serial primary key,
  order_id int not null references orders(id) on delete cascade,
  product_id int,
  name_ar text not null,
  image text not null default '',
  size text not null default '',
  color text not null default '',
  qty int not null,
  price int not null
);

create index if not exists products_category_idx on products (category_slug);
create index if not exists cart_items_cart_idx on cart_items (cart_id);
create index if not exists order_items_order_idx on order_items (order_id);
`;

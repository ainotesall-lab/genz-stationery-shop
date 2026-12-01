-- Gen Z Stationery & Gift World: paste ALL of this in Supabase > SQL Editor > Run
create table if not exists products(
 id uuid primary key default gen_random_uuid(),
 name text not null, description text default '',
 price numeric not null check (price>=0),
 category text not null, image_url text default '',
 stock int default 100, active boolean default true,
 created_at timestamptz default now());

create table if not exists orders(
 id uuid primary key default gen_random_uuid(),
 order_no text not null, customer_name text not null, phone text not null,
 address text not null, payment_method text not null,
 items jsonb not null, total numeric not null,
 status text default 'New', created_at timestamptz default now());

create table if not exists admins(user_id uuid primary key references auth.users(id) on delete cascade);

create or replace function is_admin() returns boolean
language sql security definer set search_path=public as
$$ select exists(select 1 from admins where user_id=auth.uid()) $$;

alter table products enable row level security;
alter table orders enable row level security;
alter table admins enable row level security;

create policy "products read" on products for select using (true);
create policy "products admin write" on products for all using (is_admin()) with check (is_admin());
create policy "orders customer insert" on orders for insert with check (total>0);
create policy "orders admin read" on orders for select using (is_admin());
create policy "orders admin update" on orders for update using (is_admin());
create policy "orders admin delete" on orders for delete using (is_admin());
create policy "admins self read" on admins for select using (user_id=auth.uid());

insert into storage.buckets(id,name,public) values('product-images','product-images',true) on conflict do nothing;
create policy "images public read" on storage.objects for select using (bucket_id='product-images');
create policy "images admin insert" on storage.objects for insert with check (bucket_id='product-images' and is_admin());
create policy "images admin update" on storage.objects for update using (bucket_id='product-images' and is_admin());
create policy "images admin delete" on storage.objects for delete using (bucket_id='product-images' and is_admin());

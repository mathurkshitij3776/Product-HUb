import React from 'react';
import { CodeBlock } from './CodeBlock';

const combinedQuery = `
-- Create a table for public profiles
create table profiles (
  id uuid references auth.users on delete cascade not null primary key,
  updated_at timestamp with time zone,
  full_name text,
  avatar_url text,
  -- The role of the user, defaults to 'user'
  role text default 'user'
);
-- Set up Row Level Security (RLS)
alter table profiles enable row level security;
create policy "Public profiles are viewable by everyone." on profiles for select using (true);
create policy "Users can insert their own profile." on profiles for insert with check (auth.uid() = id);
create policy "Users can update own profile." on profiles for update using (auth.uid() = id);

-- Create a table for products
create table products (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null,
  slug text not null unique,
  description text,
  website_url text,
  logo_url text,
  -- 'pending', 'approved', 'rejected'
  status text default 'pending',
  -- The date the product is scheduled to be launched on the site
  launch_date date default timezone('utc'::text, now()) not null,
  -- Foreign key to the user who submitted the product
  vendor_id uuid references public.profiles on delete cascade
);
-- Set up Row Level Security (RLS) for products
alter table products enable row level security;
create policy "Products are viewable by everyone." on products for select using (true);
create policy "Users can insert their own products." on products for insert with check (auth.uid() = vendor_id);
create policy "Users can update their own products." on products for update using (auth.uid() = vendor_id);
create policy "Users can delete their own products." on products for delete using (auth.uid() = vendor_id);

-- Create a table for reviews
create table reviews (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  rating integer not null check (rating >= 1 and rating <= 5),
  content text,
  product_id uuid references public.products on delete cascade,
  user_id uuid references public.profiles on delete cascade
);
-- Set up Row Level Security (RLS) for reviews
alter table reviews enable row level security;
create policy "Reviews are viewable by everyone." on reviews for select using (true);
create policy "Users can insert their own reviews." on reviews for insert with check (auth.uid() = user_id);
create policy "Users can update their own reviews." on reviews for update using (auth.uid() = user_id);
create policy "Users can delete their own reviews." on reviews for delete using (auth.uid() = user_id);

-- Create a table for deals
create table deals (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  product_id uuid references public.products on delete cascade,
  description text not null,
  discount_code text,
  expires_at timestamp with time zone
);
-- Set up Row Level Security (RLS) for deals
alter table deals enable row level security;
create policy "Deals are viewable by everyone." on deals for select using (true);
-- Add policies for insert/update/delete based on product ownership if needed

-- Create a table for reports
create table reports (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  reason text not null,
  product_id uuid references public.products on delete cascade,
  user_id uuid references public.profiles on delete cascade
);
-- Set up Row Level Security (RLS) for reports
alter table reports enable row level security;
create policy "Admin can see all reports." on reports for select using ( (select role from profiles where id = auth.uid()) = 'admin' );
create policy "Users can insert their own reports." on reports for insert with check (auth.uid() = user_id);

-- Create a table for user subscriptions
create table subscriptions (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  user_id uuid references public.profiles on delete cascade,
  product_id uuid references public.products on delete cascade,
  expires_at timestamp with time zone not null
);
-- Set up Row Level Security (RLS) for subscriptions
alter table subscriptions enable row level security;
create policy "Users can view their own subscriptions." on subscriptions for select using (auth.uid() = user_id);

-- Create a table for audit logs
create table audit_logs (
    id uuid default gen_random_uuid() primary key,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    actor_id uuid references public.profiles,
    action text not null,
    details jsonb
);
-- Set up Row Level Security (RLS) for audit logs
alter table audit_logs enable row level security;
create policy "Admin can see all audit logs." on audit_logs for select using ( (select role from profiles where id = auth.uid()) = 'admin' );
`;

interface SqlViewerProps {
  title?: string;
}

export const SqlViewer: React.FC<SqlViewerProps> = ({ title = "Full Supabase Schema" }) => {
  return (
    <div className="my-6">
        <p className="text-sm text-slate-400 mb-2">{title}</p>
        <CodeBlock code={combinedQuery} language="sql" />
    </div>
  );
};
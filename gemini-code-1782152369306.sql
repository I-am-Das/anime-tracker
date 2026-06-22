-- 1. PROFILES TABLE (Automatically synced with Supabase Auth)
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  updated_at timestamp with time zone,
  username text unique,
  avatar_url text,
  constraint username_length check (char_length(username) >= 3)
);

-- Enable RLS for Profiles
alter table public.profiles enable row level security;

create policy "Public profiles are viewable by everyone." on public.profiles
  for select using (true);

create policy "Users can insert their own profile." on public.profiles
  for insert with check (auth.uid() = id);

create policy "Users can update their own profile." on public.profiles
  for update using (auth.uid() = id);

-- 2. WATCHLIST TABLE (Tracks user anime data)
create type watch_status as enum ('watching', 'completed', 'on_hold', 'dropped', 'plan_to_watch');

create table public.watchlist (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  anime_id integer not null, -- Jikan/MAL API ID
  title text not null,
  image_url text,
  status watch_status default 'plan_to_watch'::watch_status not null,
  episodes_watched integer default 0 not null,
  total_episodes integer default 0,
  user_rating integer constraint rating_range check (user_rating >= 1 and user_rating <= 10),
  genres text[] default '{}'::text[], -- Kept for the recommendation engine weights
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  
  -- Prevent duplicate entries of the same anime for a single user
  unique (user_id, anime_id)
);

-- Enable RLS for Watchlist
alter table public.watchlist enable row level security;

create policy "Users can view their own watchlist entries." on public.watchlist
  for select using (auth.uid() = user_id);

create policy "Users can insert their own watchlist entries." on public.watchlist
  for insert with check (auth.uid() = user_id);

create policy "Users can update their own watchlist entries." on public.watchlist
  for update using (auth.uid() = user_id);

create policy "Users can delete their own watchlist entries." on public.watchlist
  for delete using (auth.uid() = user_id);
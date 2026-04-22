-- ============================================================
-- VIEW FINDER — Database Schema
-- Run this once in Supabase SQL Editor (supabase.com → SQL Editor)
-- ============================================================

-- Extensions
create extension if not exists "uuid-ossp";

-- ── PROFILES ────────────────────────────────────────────────
-- Decoupled from auth.users so community seed data can exist
-- without auth accounts. auth_id is set when a real user signs up.
create table if not exists profiles (
  id         uuid default uuid_generate_v4() primary key,
  auth_id    uuid references auth.users(id) on delete set null unique,
  handle     text unique not null,
  name       text not null,
  role       text not null check (role in ('photographer', 'lover')),
  avatar_url text,
  bio        text,
  location   text,
  links      jsonb default '[]',
  created_at timestamptz default now()
);

-- ── PINS ────────────────────────────────────────────────────
create table if not exists pins (
  id          uuid default uuid_generate_v4() primary key,
  title       text not null,
  city        text not null,
  country     text not null,
  lat         double precision not null,
  lng         double precision not null,
  description text not null,
  timing      text not null,
  tags        text[] default '{}',
  author_id   uuid references profiles(id) on delete cascade not null,
  cover_url   text,
  created_at  timestamptz default now()
);

-- ── PHOTOS ──────────────────────────────────────────────────
create table if not exists photos (
  id          uuid default uuid_generate_v4() primary key,
  pin_id      uuid references pins(id) on delete cascade not null,
  author_id   uuid references profiles(id) on delete cascade not null,
  url         text not null,
  caption     text not null default '',
  ratio       text not null default '4:3',
  likes_count integer not null default 0,
  for_sale    boolean not null default false,
  price       integer,
  license     text,
  created_at  timestamptz default now()
);

-- ── PHOTO LIKES ─────────────────────────────────────────────
create table if not exists photo_likes (
  photo_id   uuid references photos(id) on delete cascade,
  user_id    uuid references profiles(id) on delete cascade,
  created_at timestamptz default now(),
  primary key (photo_id, user_id)
);

-- Trigger: keep likes_count in sync
create or replace function update_photo_likes_count()
returns trigger as $$
begin
  if TG_OP = 'INSERT' then
    update photos set likes_count = likes_count + 1 where id = NEW.photo_id;
  elsif TG_OP = 'DELETE' then
    update photos set likes_count = greatest(likes_count - 1, 0) where id = OLD.photo_id;
  end if;
  return null;
end;
$$ language plpgsql security definer;

drop trigger if exists trg_photo_likes on photo_likes;
create trigger trg_photo_likes
  after insert or delete on photo_likes
  for each row execute function update_photo_likes_count();

-- ── COMMENTS ────────────────────────────────────────────────
create table if not exists comments (
  id         uuid default uuid_generate_v4() primary key,
  photo_id   uuid references photos(id) on delete cascade not null,
  author_id  uuid references profiles(id) on delete cascade not null,
  body       text not null,
  parent_id  uuid references comments(id) on delete cascade,
  created_at timestamptz default now()
);

-- ── ROUTES ──────────────────────────────────────────────────
create table if not exists routes (
  id          uuid default uuid_generate_v4() primary key,
  title       text not null,
  description text not null,
  city        text not null,
  duration    text not null,
  difficulty  text not null check (difficulty in ('easy', 'moderate', 'hard')),
  timing      text not null,
  author_id   uuid references profiles(id) on delete cascade not null,
  cover_url   text,
  likes_count integer not null default 0,
  created_at  timestamptz default now()
);

-- ── ROUTE STOPS ─────────────────────────────────────────────
create table if not exists route_pins (
  route_id uuid references routes(id) on delete cascade,
  pin_id   uuid references pins(id) on delete cascade,
  position integer not null default 0,
  primary key (route_id, pin_id)
);

-- ── ROUTE LIKES ─────────────────────────────────────────────
create table if not exists route_likes (
  route_id   uuid references routes(id) on delete cascade,
  user_id    uuid references profiles(id) on delete cascade,
  created_at timestamptz default now(),
  primary key (route_id, user_id)
);

create or replace function update_route_likes_count()
returns trigger as $$
begin
  if TG_OP = 'INSERT' then
    update routes set likes_count = likes_count + 1 where id = NEW.route_id;
  elsif TG_OP = 'DELETE' then
    update routes set likes_count = greatest(likes_count - 1, 0) where id = OLD.route_id;
  end if;
  return null;
end;
$$ language plpgsql security definer;

drop trigger if exists trg_route_likes on route_likes;
create trigger trg_route_likes
  after insert or delete on route_likes
  for each row execute function update_route_likes_count();

-- ── EVENTS ──────────────────────────────────────────────────
create table if not exists events (
  id             uuid default uuid_generate_v4() primary key,
  title          text not null,
  description    text not null,
  theme          text,
  city           text not null,
  lat            double precision,
  lng            double precision,
  pin_id         uuid references pins(id) on delete set null,
  date           timestamptz not null,
  max_attendees  integer not null,
  host_id        uuid references profiles(id) on delete cascade not null,
  cover_url      text,
  visibility     text not null default 'public' check (visibility in ('public', 'invite')),
  created_at     timestamptz default now()
);

-- ── EVENT ATTENDEES ─────────────────────────────────────────
create table if not exists event_attendees (
  event_id   uuid references events(id) on delete cascade,
  user_id    uuid references profiles(id) on delete cascade,
  created_at timestamptz default now(),
  primary key (event_id, user_id)
);

-- ── TRIGGER: create profile on signup ───────────────────────
create or replace function handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (auth_id, handle, name, role, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'handle', split_part(new.email, '@', 1)),
    coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)),
    coalesce(new.raw_user_meta_data->>'role', 'lover'),
    coalesce(new.raw_user_meta_data->>'avatar_url', null)
  );
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();

-- ── ROW LEVEL SECURITY ──────────────────────────────────────
alter table profiles       enable row level security;
alter table pins           enable row level security;
alter table photos         enable row level security;
alter table photo_likes    enable row level security;
alter table comments       enable row level security;
alter table routes         enable row level security;
alter table route_pins     enable row level security;
alter table route_likes    enable row level security;
alter table events         enable row level security;
alter table event_attendees enable row level security;

-- Profiles: anyone can read, owner can update
create policy "profiles_read"   on profiles for select using (true);
create policy "profiles_update" on profiles for update using (auth.uid() = auth_id);

-- Pins: anyone can read, auth users can insert, author can update/delete
create policy "pins_read"   on pins for select using (true);
create policy "pins_insert" on pins for insert with check (
  auth.uid() in (select auth_id from profiles where id = author_id)
);
create policy "pins_update" on pins for update using (
  auth.uid() in (select auth_id from profiles where id = author_id)
);
create policy "pins_delete" on pins for delete using (
  auth.uid() in (select auth_id from profiles where id = author_id)
);

-- Photos: anyone can read, auth users can insert, author can delete
create policy "photos_read"   on photos for select using (true);
create policy "photos_insert" on photos for insert with check (
  auth.uid() in (select auth_id from profiles where id = author_id)
);
create policy "photos_delete" on photos for delete using (
  auth.uid() in (select auth_id from profiles where id = author_id)
);

-- Photo likes: anyone can read, auth users can like/unlike their own
create policy "photo_likes_read"   on photo_likes for select using (true);
create policy "photo_likes_insert" on photo_likes for insert with check (
  auth.uid() in (select auth_id from profiles where id = user_id)
);
create policy "photo_likes_delete" on photo_likes for delete using (
  auth.uid() in (select auth_id from profiles where id = user_id)
);

-- Comments: anyone can read, auth users can insert, author can delete
create policy "comments_read"   on comments for select using (true);
create policy "comments_insert" on comments for insert with check (
  auth.uid() in (select auth_id from profiles where id = author_id)
);
create policy "comments_delete" on comments for delete using (
  auth.uid() in (select auth_id from profiles where id = author_id)
);

-- Routes: anyone can read, auth users can create
create policy "routes_read"   on routes for select using (true);
create policy "routes_insert" on routes for insert with check (
  auth.uid() in (select auth_id from profiles where id = author_id)
);
create policy "routes_delete" on routes for delete using (
  auth.uid() in (select auth_id from profiles where id = author_id)
);

create policy "route_pins_read"   on route_pins for select using (true);
create policy "route_pins_insert" on route_pins for insert with check (true);

create policy "route_likes_read"   on route_likes for select using (true);
create policy "route_likes_insert" on route_likes for insert with check (
  auth.uid() in (select auth_id from profiles where id = user_id)
);
create policy "route_likes_delete" on route_likes for delete using (
  auth.uid() in (select auth_id from profiles where id = user_id)
);

-- Events: public events anyone can read, auth users can create
create policy "events_read" on events for select using (
  visibility = 'public' or auth.uid() in (select auth_id from profiles where id = host_id)
);
create policy "events_insert" on events for insert with check (
  auth.uid() in (select auth_id from profiles where id = host_id)
);
create policy "events_delete" on events for delete using (
  auth.uid() in (select auth_id from profiles where id = host_id)
);

create policy "attendees_read"   on event_attendees for select using (true);
create policy "attendees_insert" on event_attendees for insert with check (
  auth.uid() in (select auth_id from profiles where id = user_id)
);
create policy "attendees_delete" on event_attendees for delete using (
  auth.uid() in (select auth_id from profiles where id = user_id)
);

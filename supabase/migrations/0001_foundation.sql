-- Civitas foundation: profiles, progress, sources and the content review rules every game shares.

create type public.reality as enum ('real', 'fictional', 'composite');
create type public.content_status as enum ('draft', 'source-checked', 'approved');

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  username text not null unique check (username ~ '^[A-Za-z0-9_]{3,24}$'),
  emblem text not null default 'owl',
  ink text not null default 'gold',
  on_leaderboard boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.games (
  id text primary key,
  name text not null,
  is_open boolean not null default false
);
insert into public.games (id, name, is_open) values
  ('who-said-it', 'Who Said It?', true),
  ('constitution', 'The Constitution Challenge', false),
  ('detective', 'Political Detective', false),
  ('prime-minister', 'The Prime Minister Simulator', false),
  ('crisis-room', 'Crisis Room', false);

-- XP is a ledger. Totals are always added up from it, never stored.
create table public.xp_events (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles (id) on delete cascade,
  game_id text not null references public.games (id),
  reason text not null,
  amount integer not null check (amount > 0),
  created_at timestamptz not null default now(),
  unique (user_id, game_id, reason)
);

create table public.user_achievements (
  user_id uuid not null references public.profiles (id) on delete cascade,
  achievement text not null,
  earned_at timestamptz not null default now(),
  primary key (user_id, achievement)
);

create table public.source_registry (
  id bigint generated always as identity primary key,
  title text not null,
  url text not null unique check (url ~ '^https?://'),
  kind text not null check (kind in ('primary', 'secondary')),
  created_at timestamptz not null default now()
);

create table public.content_reviews (
  id bigint generated always as identity primary key,
  content_table text not null,
  content_id text not null,
  checked_by text not null,
  approved_by text,
  approved_at timestamptz,
  created_at timestamptz not null default now(),
  check (approved_by is null or approved_by <> checked_by)
);
create index on public.content_reviews (content_table, content_id);

alter table public.profiles enable row level security;
alter table public.games enable row level security;
alter table public.xp_events enable row level security;
alter table public.user_achievements enable row level security;
alter table public.source_registry enable row level security;
alter table public.content_reviews enable row level security;

create policy "games are public" on public.games for select using (true);
create policy "read your own profile" on public.profiles for select using (auth.uid() = id);
create policy "create your own profile" on public.profiles for insert with check (auth.uid() = id);
create policy "edit your own profile" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);
create policy "read your own xp" on public.xp_events for select using (auth.uid() = user_id);
create policy "read your own achievements" on public.user_achievements for select using (auth.uid() = user_id);
-- source_registry and content_reviews have no policies: only the server can read them, because they name answers.

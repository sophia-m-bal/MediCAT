-- MediCAT — Supabase schema. Run once in the Supabase SQL Editor (or via psql).
-- Idempotent: safe to re-run.

-- ── Stats: one row per player, synced by the app ──────────────────────────────
create table if not exists public.user_stats (
  user_id uuid primary key references auth.users on delete cascade,
  diagnostic_points integer not null default 0,
  research_credits integer not null default 0,
  games_played integer not null default 0,
  games_won integer not null default 0,
  current_streak integer not null default 0,
  max_streak integer not null default 0,
  last_played_date text,
  guess_distribution integer[] not null default '{0,0,0,0,0}',
  updated_at timestamptz not null default now()
);
alter table public.user_stats enable row level security;

-- ── Profiles: email + signup date (for the admin console) ─────────────────────
create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  email text,
  roster_name text,
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;

-- ── Admin check: allowlisted emails (keep matched with src/lib/admin.ts) ──────
create or replace function public.is_admin() returns boolean
language sql stable as $$
  select coalesce((auth.jwt() ->> 'email') in ('sophia.balskus@gmail.com'), false);
$$;

-- ── Row Level Security policies ───────────────────────────────────────────────
-- user_stats: players read/write only their own row; admins can read all.
drop policy if exists "own stats select" on public.user_stats;
create policy "own stats select" on public.user_stats for select using (auth.uid() = user_id);
drop policy if exists "own stats insert" on public.user_stats;
create policy "own stats insert" on public.user_stats for insert with check (auth.uid() = user_id);
drop policy if exists "own stats update" on public.user_stats;
create policy "own stats update" on public.user_stats for update using (auth.uid() = user_id);
drop policy if exists "admins read all stats" on public.user_stats;
create policy "admins read all stats" on public.user_stats for select using (public.is_admin());

-- profiles: players read/write only their own; admins can read all.
drop policy if exists "own profile" on public.profiles;
create policy "own profile" on public.profiles for all using (auth.uid() = id) with check (auth.uid() = id);
drop policy if exists "admins read profiles" on public.profiles;
create policy "admins read profiles" on public.profiles for select using (public.is_admin());

-- ── Auto-create a profile row on signup ───────────────────────────────────────
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, roster_name)
  values (new.id, new.email, new.raw_user_meta_data ->> 'roster_name')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ── Ethics Lab poll ──────────────────────────────────────────────────────────
-- Every vote on a monthly moral dilemma is one row. `poll` is the month index
-- (0 = January .. 11 = December); the dilemma is the same each year, so votes
-- accumulate per organ-system month. Voting is open to guests (anon) — it's a
-- low-stakes opinion poll, not tied to accounts. Raw rows are never exposed;
-- the client only reads aggregate counts through ethics_tally().
create table if not exists public.ethics_votes (
  id         uuid primary key default gen_random_uuid(),
  poll       int  not null,
  choice     text not null check (choice in ('a', 'b')),
  created_at timestamptz not null default now()
);

alter table public.ethics_votes enable row level security;

-- Anyone may cast a vote; nobody may read, update or delete raw rows.
drop policy if exists "ethics vote insert" on public.ethics_votes;
create policy "ethics vote insert" on public.ethics_votes
  for insert to anon, authenticated
  with check (choice in ('a', 'b'));

-- Aggregate tally, exposed as an RPC so raw votes stay private.
create or replace function public.ethics_tally(p_poll int)
returns json
language sql
security definer
set search_path = public
as $$
  select json_build_object(
    'a', count(*) filter (where choice = 'a'),
    'b', count(*) filter (where choice = 'b')
  )
  from public.ethics_votes
  where poll = p_poll;
$$;

grant execute on function public.ethics_tally(int) to anon, authenticated;

-- ── Per-day game progress (cross-device resume) ──────────────────────────────
-- One row per account per calendar day. Lets a solved case follow the account
-- to any device, and stops a second device from replaying it for points. RLS:
-- a player only ever sees or writes their own rows.
create table if not exists public.daily_progress (
  user_id        uuid not null references auth.users(id) on delete cascade,
  play_date      date not null,
  solved         boolean not null default false,
  attempts       int not null default 0,
  points         int not null default 0,
  word_bank_done boolean not null default false,
  state          jsonb,          -- full client SavedGame, for an exact resume
  updated_at     timestamptz not null default now(),
  primary key (user_id, play_date)
);

alter table public.daily_progress enable row level security;

drop policy if exists "own daily progress" on public.daily_progress;
create policy "own daily progress" on public.daily_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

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

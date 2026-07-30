# Supabase Account Setup

The app runs fine **without** this — it stays in guest/local mode until you add
keys. Follow these steps once to turn on real cloud accounts with synced points.

## 1. Create a project
1. Go to https://supabase.com and sign in (free tier is fine).
2. Click **New project**. Give it a name and a database password (save it).
3. Wait ~2 minutes for it to provision.

## 2. Add your keys
1. In the dashboard: **Project Settings → API**.
2. Copy the **Project URL** and the **anon / public** key.
3. In `medicat-app/`, copy `.env.example` to `.env` and paste them in:
   ```
   VITE_SUPABASE_URL=https://your-ref.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-public-key
   ```
4. **Restart the dev server** (`npm run dev`) — Vite only reads `.env` at startup.

## 3. Create the stats table
In the dashboard: **SQL Editor → New query**, paste this, and click **Run**:

```sql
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

-- Row Level Security: each user can only see/edit their own row.
alter table public.user_stats enable row level security;

create policy "own stats - select" on public.user_stats
  for select using (auth.uid() = user_id);
create policy "own stats - insert" on public.user_stats
  for insert with check (auth.uid() = user_id);
create policy "own stats - update" on public.user_stats
  for update using (auth.uid() = user_id);
```

## 4. Email auth settings
1. **Authentication → Providers → Email** — make sure it's enabled (it is by default).
2. For quick local testing, **Authentication → Sign In / Providers** (or
   **Settings**) → turn **OFF "Confirm email"** so sign-ups work instantly without
   a confirmation click. (Turn it back on before going live.)

## 5. Try it
1. Restart `npm run dev`, open the app.
2. Click **Create My Pager** → the sign-up modal appears.
3. Sign up, solve today's case, and your points bank to the cloud. Log in from a
   different browser and the same total follows you.

## How it behaves
- **Keys missing** → auth UI is hidden, everyone plays as guest, stats live in
  `localStorage` on that browser only.
- **Guest** (didn't sign in) → sees the daily score but it is **not** banked to a
  lifetime total.
- **Signed in** → daily score banks into `user_stats` and syncs across devices.

## 6. Admin console (optional)

The in-app Admin Console (⚙ Admin, visible only to allowlisted emails) shows
cross-user stats. Add your admin email to `ADMIN_EMAILS` in
`src/lib/admin.ts`. For the console to read **other** players' rows, add an
admin read policy — otherwise Row Level Security correctly hides them.

```sql
-- Mark admins (run once per admin, using their auth user id):
-- Easiest: store admin emails and check against them.
create or replace function public.is_admin() returns boolean
language sql stable as $$
  select coalesce(
    (auth.jwt() ->> 'email') in ('sophia.balskus@gmail.com'),
    false
  );
$$;

-- Let admins read every stats row (players still only read their own via the
-- earlier policy):
create policy "admins read all stats" on public.user_stats
  for select using (public.is_admin());
```

To also show **emails and signup dates** (not just user ids), create a
`profiles` table populated on signup:

```sql
create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  email text,
  roster_name text,
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
create policy "own profile" on public.profiles
  for all using (auth.uid() = id) with check (auth.uid() = id);
create policy "admins read profiles" on public.profiles
  for select using (public.is_admin());
```

**Security note:** the client-side email allowlist only decides whether to
*show* the admin UI — it is not real protection. The SQL policies above are what
actually stop non-admins from reading other users' data. Keep the two email
lists (in `admin.ts` and in `is_admin()`) matched.

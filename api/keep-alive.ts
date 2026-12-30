// api/keep-alive.ts
// ─────────────────────────────────────────────────────────────────────────────
// Keeps the Supabase project from pausing itself.
//
// Supabase pauses a Free-plan project after about a week without database
// activity, which takes the whole backend offline: sign-in starts failing with
// "Failed to fetch" and the app silently drops to guest mode. That is exactly
// what happened between September and December 2026 — the project paused, its
// API subdomain was released, and the login stayed broken for months because
// nothing was watching.
//
// This endpoint runs a trivial query so the database is never idle for a week.
// It is called by the Vercel cron declared in vercel.json. There is no state and
// nothing to clean up; the point is only that Postgres is touched.
//
// Deliberately uses plain fetch against PostgREST rather than the supabase-js
// client: this is a serverless function, it needs no session handling, and the
// project's rule is not to add dependencies without reason.
//
// Note on RLS: the query runs as the anon role, so row-level security may well
// return zero rows. That is fine and expected — the query still executes on the
// database, which is the only thing that counts as activity. A 200 with an
// empty array and a 401 from RLS are both "the database answered".
// ─────────────────────────────────────────────────────────────────────────────

const URL_ENV = "VITE_SUPABASE_URL";
const KEY_ENV = "VITE_SUPABASE_ANON_KEY";

type Res = {
  status: (code: number) => Res;
  json: (body: unknown) => void;
};

export default async function handler(req: { headers: Record<string, string | undefined> }, res: Res) {
  // When CRON_SECRET is set in the Vercel project, Vercel sends it as a bearer
  // token on scheduled invocations. Checking it stops anyone who finds the URL
  // from running this on a loop. If it isn't set, the endpoint is harmless
  // anyway — it reads nothing and writes nothing.
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.authorization !== `Bearer ${secret}`) {
    res.status(401).json({ ok: false, error: "unauthorized" });
    return;
  }

  const url = process.env[URL_ENV]?.trim();
  const key = process.env[KEY_ENV]?.trim();

  if (!url || !key) {
    // Loud rather than silent: a keep-alive that quietly does nothing is worse
    // than none at all, because it buys false confidence that the project is
    // being touched. A 500 here shows up in Vercel's cron run history.
    res.status(500).json({
      ok: false,
      error: `missing ${!url ? URL_ENV : KEY_ENV} in the environment`,
    });
    return;
  }

  const started = Date.now();
  try {
    const r = await fetch(`${url}/rest/v1/profiles?select=id&limit=1`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
    });
    // Any answer from PostgREST means the database was reached.
    res.status(200).json({
      ok: true,
      reached: true,
      upstreamStatus: r.status,
      ms: Date.now() - started,
      at: new Date().toISOString(),
    });
  } catch (e) {
    res.status(502).json({
      ok: false,
      reached: false,
      error: String(e),
      ms: Date.now() - started,
      at: new Date().toISOString(),
    });
  }
}

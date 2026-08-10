import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const url = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim();
const rawKey = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim();

// A Supabase anon key is a JWT: printable ASCII only, three dot-separated parts.
// The classic breakage is pasting an abbreviated value like "eyJ…gob3s" — that
// ellipsis is a non-ASCII code point that later crashes fetch() when the key is
// placed in a request header ("String contains non ISO-8859-1 code point").
// Validating here means a bad key drops us to guest mode instead of crashing.
const keyLooksValid = !!rawKey && /^[\x21-\x7E]+$/.test(rawKey) && rawKey.split('.').length === 3;

if (rawKey && !keyLooksValid) {
  // eslint-disable-next-line no-console
  console.error(
    '[Supabase] VITE_SUPABASE_ANON_KEY looks invalid (non-ASCII or not a full JWT). ' +
    'Did an abbreviated key with "…" get pasted into the env var? Running in guest mode.',
  );
}

// The app runs fine without Supabase configured — auth features stay hidden and
// everything falls back to local (guest) mode until valid keys are added.
export const isSupabaseConfigured = Boolean(url && keyLooksValid);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(url!, rawKey!)
  : null;

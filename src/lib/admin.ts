// Admin access — a simple email allowlist.
//
// NOTE: this is a client-side convenience gate for showing the admin UI. It is
// NOT security. Real protection must be enforced server-side (Supabase Row Level
// Security policies that only let admin users read other users' rows). Anyone
// can flip a localStorage flag; never trust `isAdmin` for anything sensitive
// until the Supabase policies below are in place.

export const ADMIN_EMAILS = [
  'sophia.balskus@gmail.com',
];

export const isAdminEmail = (email: string | null | undefined): boolean =>
  !!email && ADMIN_EMAILS.includes(email.trim().toLowerCase());

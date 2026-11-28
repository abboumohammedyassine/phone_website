import { createBrowserClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";

// Next.js 14 met en cache les réponses de fetch() par défaut. Sans cette option, une liste
// de produits peut rester périmée pendant des heures (produit ajouté mais invisible).
// "no-store" = toujours lire la base : les produits créés dans l'admin apparaissent aussitôt.
const noStoreFetch: typeof fetch = (input, init) => fetch(input, { ...init, cache: "no-store" });

// Public client — safe for the browser (anon key, protected by RLS).
// Uses cookies (not localStorage) so the session is visible to
// middleware.ts and server components via lib/supabase-server.ts.
export const supabase = createBrowserClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  { global: { fetch: noStoreFetch } }
);

// Server-only client with elevated rights — NEVER import this from a
// client component, only from route handlers / server actions.
export function supabaseAdmin() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false }, global: { fetch: noStoreFetch } }
  );
}
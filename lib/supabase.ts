import { createClient } from "@supabase/supabase-js";

/**
 * Supabase client for browser-side usage
 * Uses the anon key - do not use for server-side operations
 */
export const supabaseBrowser = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

/**
 * Supabase client for server-side operations
 * Uses the anon key for now - replace with service role key in production
 */
export const supabaseServer = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

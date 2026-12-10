import { createClient } from "@supabase/supabase-js";

// Read-only client for public pages (no cookies). Only published rows are visible to it.
export function createSupabasePublicClient() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, {
    auth: { persistSession: false },
  });
}

import { createBrowserClient } from "@supabase/ssr";

// Browser client for admin forms. Uses the publishable key; row-level security decides what it may do.
export function createSupabaseBrowserClient() {
  return createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!);
}

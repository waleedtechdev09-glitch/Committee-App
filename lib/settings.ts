import { site } from "@/lib/site";
import { createSupabasePublicClient } from "@/lib/supabase/public";

export type SiteSettings = {
  name: string;
  email: string;
  updated: string;
};

// Settings edited in /admin/settings. Falls back to lib/site.ts if the database cannot be read.
export async function getSiteSettings(): Promise<SiteSettings> {
  const fallback: SiteSettings = { name: site.name, email: site.email, updated: site.updated };
  try {
    const { data, error } = await createSupabasePublicClient()
      .from("site_settings")
      .select("name, contact_email, last_updated")
      .eq("id", 1)
      .maybeSingle();
    if (error || !data) return fallback;
    return { name: data.name, email: data.contact_email, updated: data.last_updated };
  } catch {
    return fallback;
  }
}

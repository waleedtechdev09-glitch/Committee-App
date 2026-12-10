import SettingsForm from "@/components/admin/SettingsForm";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const supabase = createSupabaseServerClient();
  const { data } = await supabase.from("site_settings").select("name, contact_email, last_updated").eq("id", 1).maybeSingle();

  return (
    <section>
      <h1 className="text-[40px] font-extrabold tracking-tight">Site Content</h1>
      <p className="mb-8 mt-1 text-[16px] text-[#6e6982]">Edit the app name, contact email and last-updated date used on the legal pages.</p>
      <SettingsForm
        initial={{
          name: data?.name ?? site.name,
          email: data?.contact_email ?? site.email,
          updated: data?.last_updated ?? site.updated,
        }}
      />
    </section>
  );
}

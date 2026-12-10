import AdminSidebar from "@/components/admin/AdminSidebar";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { ToastProvider } from "@/components/admin/feedback";
import { siteContentTree } from "@/lib/admin-nav";

// Panel pages use the public site's fonts: Manrope for headings, DM Sans for text.
const css = ".admin-panel h1, .admin-panel h2, .admin-panel h3 { font-family: var(--f-manrope), sans-serif; }";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const supabase = createSupabaseServerClient();
  const { data } = await supabase.auth.getUser();
  // The provider wraps the sidebar too, because the sidebar has the sign-out button.
  return (
    <ToastProvider>
      <div className="admin-panel flex min-h-screen bg-[#fbfaff] text-[#1d1a2e]" style={{ fontFamily: "var(--f-dmsans), sans-serif" }}>
        <style dangerouslySetInnerHTML={{ __html: css }} />
        <AdminSidebar email={data.user?.email ?? ""} contentTree={siteContentTree()} />
        <main className="min-w-0 flex-1 px-6 py-10 md:px-10 lg:px-14">
          <div className="mx-auto w-full max-w-[1100px]">{children}</div>
        </main>
      </div>
    </ToastProvider>
  );
}

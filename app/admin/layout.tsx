// Admin root: no chrome here. The sign-in page and the panel pages add their own layout.
export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-[#fbfaff] text-[#1d1a2e]">{children}</div>;
}

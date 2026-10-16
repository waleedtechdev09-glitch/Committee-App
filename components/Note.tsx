export default function Note({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-4 max-w-[70ch] rounded-2xl border-l-4 border-amber bg-amber-soft px-[18px] py-3.5 text-[15px] [&_p]:mb-0">
      {children}
    </div>
  );
}

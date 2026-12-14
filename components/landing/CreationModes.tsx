import ScaleToWidth from "@/components/landing/ScaleToWidth";

/* "Choose Between Personal & Shared Committee Records" section, shared by the Features and Solutions pages.
 * Uses the fx-left / fx-right animation classes defined in each page's <style> block. */

const MODES = [
  { src: "/landing/2385-165.png", title: "Only Me for Independent Records", body: "Maintain your committee records privately and add people from your phone contacts without requiring them to create an account." },
  { src: "/landing/2385-170.png", title: "Public for Shared Records", body: "Invite eligible contacts who already use Committee Record and maintain shared records involving registered members of your existing group." },
] as const;

const heading = { fontFamily: "var(--f-manrope), sans-serif" } as const;

export default function CreationModes() {
  return (
    <section className="mx-auto w-full md:px-10 lg:px-16 px-6 pb-20">
      <h2 className="text-center text-[32px] md:text-[40px] font-extrabold leading-[1.15] tracking-tight" style={heading}>Choose Between Personal &amp; Shared Committee Records</h2>
      <p className="mx-auto mt-4 max-w-[1065px] text-center text-[20px] leading-[26px] text-[#6e6982]">
        Some organizers prefer to maintain committee records themselves while others need registered participants to access relevant group information. Committee Record offers two options.
      </p>
      <div className="mt-12 hidden min-[1440px]:block">
        <ScaleToWidth designWidth={1440} designHeight={620}>
          <div className="relative h-[620px] w-[1440px]">
            {MODES.map((m, i) => (
              <div key={m.title} className="absolute" style={{ left: 136 + i * 598, top: 0, width: 570 }}>
                <div className="relative h-[495px] w-[570px] overflow-hidden rounded-[36px] bg-[#ece9fd]" data-reveal="">
                  <img src={m.src} alt={m.title} className={`${i === 0 ? "fx-left" : "fx-right"} absolute left-[147px] top-[36px] h-[550px] w-[275px] max-w-none`} />
                </div>
                <h3 className="mt-[23px] text-center text-[28px] font-extrabold leading-[38px]" style={heading}>{m.title}</h3>
                <p className="mx-auto mt-3 max-w-[570px] text-center text-[16px] leading-[21px] text-[#6e6982]">{m.body}</p>
              </div>
            ))}
          </div>
        </ScaleToWidth>
      </div>
      <div className="mt-12 grid gap-10 min-[1440px]:hidden">
        {MODES.map((m, i) => (
          <div key={m.title} className="text-center">
            <div className="relative mx-auto h-[495px] w-full max-w-[570px] overflow-hidden rounded-[36px] bg-[#ece9fd]" data-reveal="">
              <img src={m.src} alt={m.title} className={`${i === 0 ? "fx-left" : "fx-right"} absolute left-[calc(50%-137.5px)] top-[36px] h-[550px] w-[275px] max-w-none`} />
            </div>
            <h3 className="mt-[23px] text-[28px] font-extrabold leading-[38px]" style={heading}>{m.title}</h3>
            <p className="mx-auto mt-3 max-w-[570px] text-[16px] leading-[21px] text-[#6e6982]">{m.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

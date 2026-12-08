/* "Download Your Committee Management App Today!" panel, shared by the landing page and the features page.
 * The parent sets the size; this panel fills it. */
const PLAY_URL = "https://play.google.com/store/apps/details?id=com.elexoft.committeerecord";
const APP_STORE_URL = "https://apps.apple.com/ae/app/committee-record-kameti/id6825810168";

export default function AppDownloadCta() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center rounded-[20px] bg-[#eae5ff] px-6 text-center">
      <h2
        className="text-[40px] font-extrabold leading-[48px] tracking-tight text-[#201b35]"
        style={{ fontFamily: "var(--f-manrope), sans-serif" }}
      >
        Download Your <span className="text-[#5740d7]">Committee Management App</span> Today!
      </h2>
      <p className="mx-auto mt-3 max-w-[1000px] text-[20px] leading-[26px] text-[#6e6982]">
        Make committee record management easier with Committee Record. Organize members, track contributions, arrange payout schedules and stay informed about important committee dates.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
        <a href={PLAY_URL} target="_blank" rel="noopener noreferrer" aria-label="Get it on Google Play" className="lp-store-badge">
          <img src="/landing/2396-1002.png" alt="Get it on Google Play" className="h-[46px] w-auto" />
        </a>
        <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" aria-label="Download on the App Store" className="lp-store-badge">
          <img src="/landing/2396-1003.png" alt="Download on the App Store" className="h-[46px] w-auto" />
        </a>
      </div>
    </div>
  );
}

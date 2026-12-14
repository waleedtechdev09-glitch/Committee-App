/* "Download Your Committee Management App Today!" panel, shared by the landing, features and solutions pages.
 * The parent sets the size; this panel fills it. Text comes from /admin/content/downloadCta. */
import { getContent } from "@/lib/content";
const PLAY_URL = "https://play.google.com/store/apps/details?id=com.elexoft.committeerecord";
const APP_STORE_URL = "https://apps.apple.com/ae/app/committee-record-kameti/id6825810168";

export default async function AppDownloadCta() {
  const T = await getContent("downloadCta");
  return (
    <div className="flex h-full w-full flex-col items-center justify-center rounded-[20px] bg-[#eae5ff] px-6 py-16 text-center min-[1440px]:py-0">
      <h2
        className="text-[32px] md:text-[40px] font-extrabold leading-[38px] md:leading-[48px] tracking-tight text-[#201b35]"
        style={{ fontFamily: "var(--f-manrope), sans-serif" }}
      >
        {T.before} <span className="text-[#5740d7]">{T.highlight}</span> {T.after}
      </h2>
      <p className="mx-auto mt-3 max-w-[1000px] text-[20px] leading-[26px] text-[#6e6982]">
        {T.body}
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
        <a href={PLAY_URL} target="_blank" rel="noopener noreferrer" aria-label="Get it on Google Play" className="lp-store-badge">
          <img src="/landing/2396-1002.png" alt="Get it on Google Play" />
        </a>
        <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" aria-label="Download on the App Store" className="lp-store-badge">
          <img src="/landing/2396-1003.png" alt="Download on the App Store" />
        </a>
      </div>
    </div>
  );
}

import Image from "next/image";

// TEMPORARY — Reflection Booklet download banner on the homepage.
// /reflection redirects to the self-hosted PDF (see next.config.ts).
const BOOKLET_URL = "/reflection";

function BookletMockup({ className = "" }: { className?: string }) {
  return (
    <div className={`relative aspect-[595/841] ${className}`}>
      {/* Pages peeking out behind the cover */}
      <div className="absolute inset-0 translate-x-[10px] translate-y-[8px] rotate-[3deg] rounded-[6px] bg-[#e7e0da] shadow-md" />
      <div className="absolute inset-0 translate-x-[5px] translate-y-[4px] rotate-[1.5deg] rounded-[6px] bg-[#efe9e4] shadow-md" />
      {/* Cover */}
      <div className="absolute inset-0 overflow-hidden rounded-[6px] shadow-[0_24px_48px_rgba(0,25,36,0.35)]">
        <Image
          src="/home/reflection-booklet-cover.png"
          alt="Reflection Booklet 2026 / 2027 cover"
          fill
          className="object-cover"
        />
        {/* Spine highlight */}
        <div className="absolute inset-y-0 left-0 w-[10px] bg-gradient-to-r from-black/15 to-transparent" />
      </div>
    </div>
  );
}

/* Dark banner, placed right after the intro */
export function ReflectionBookletBanner() {
  return (
    <section className="relative px-6 pt-[40px] lg:pt-[70px]">
      <div className="mx-auto flex max-w-[1100px] flex-col items-center">
        <div className="relative w-full overflow-hidden rounded-[40px] bg-[#012c3f] px-8 py-12 lg:rounded-[80px] lg:px-20 lg:py-16">
          <div className="flex flex-col items-center gap-10 lg:flex-row lg:gap-16">
            <div className="w-[180px] shrink-0 -rotate-[4deg] lg:w-[240px]">
              <BookletMockup />
            </div>

            <div className="flex flex-col items-center gap-4 text-center lg:items-start lg:text-left">
              <p className="text-[14px] font-bold uppercase tracking-[0.08em] text-[#ed6606]">
                Free download
              </p>
              <p className="text-[36px] font-bold leading-[1.1] text-white lg:text-[48px]" style={{ fontVariationSettings: "'opsz' 48, 'wdth' 87.5" }}>
                <span className="block text-[26px] lg:text-[36px]">Your year in review</span>
                Reflection{" "}
                <span className="uppercase" style={{ fontVariationSettings: "'opsz' 72, 'wdth' 75" }}>
                  Booklet
                </span>
              </p>
              <p className="max-w-[520px] text-[18px] leading-[1.3] text-[#a7c9eb] lg:text-[20px]">
                Look back on 2026 and imagine what you want to make of 2027. A guided booklet with the same questions I use with my clients at the end of the year.
              </p>
              <a
                href={BOOKLET_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex w-full max-w-[328px] items-center justify-center rounded-[24px] bg-[#ed6606] px-6 py-3 text-[18px] font-bold leading-[1.3] text-white transition-opacity hover:opacity-90"
              >
                Download the booklet (PDF)
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

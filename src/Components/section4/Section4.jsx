
export default function Section4() {
    return (
      <section className="px-4 md:px-12">
        {/* container holding heading */}
        <div className="flex flex-col gap-3 text-center pb-8">
          <h1 className="font-bold text-5xl pt-18">
            Fast Launch. Fast Results.
          </h1>
          <p className="font-grace font-normal text-4xl text-[#009387]">
            Here's how.
          </p>
        </div>
        {/* Container holding content 2 */}
        <div className="px-16 flex flex-col gap-6">
          <span className="flex gap-8 items-center">
            <p className="font-grace font-normal text-[35px] text-[#00938766]">
              01
            </p>
            <p className="font-bold text-2xl text-[#2E2F3566]">Segment</p>
          </span>
          <span className="flex gap-8 items-center">
            <p className="font-grace font-normal text-[35px] text-[#00938766]">
              02
            </p>
            <p className="font-bold text-2xl text-[#2E2F3566]">Design</p>
          </span>
          <span className="flex gap-8 items-start">
            {/* Number + vertical line */}
            <span className="flex flex-col items-center">
              <p className="font-grace font-normal text-[35px] text-[#009387]">
                03
              </p>
              <div className="flex flex-col items-center">
                <div className="w-[2px] h-10 bg-[#2E2F35]" />
                <div className="w-[2px] h-10 bg-[#2E2F3520]" />
              </div>
            </span>

            {/* Title + scrollable description */}
            <div>
              <p className="font-bold text-[28px] leading-tight text-[#2E2F35]">
                Send
              </p>
              <div
                className="mt-1 h-14 max-w-sm overflow-y-auto overscroll-contain pr-3
                 text-base leading-7 text-[#58595D]
                 [scrollbar-width:thin] [scrollbar-color:#2E2F35_#2E2F3520]"
              >
                One-off announcements or automatically triggered flows.
                Customers receive their personalized cards within a week.
              </div>
            </div>
          </span>
          <span className="flex gap-8 items-center pb-14">
            <p className="font-grace font-normal text-[35px] text-[#00938766]">
              04
            </p>
            <p className="font-bold text-2xl text-[#2E2F3566]">Convert</p>
          </span>
        </div>
      </section>
    );
}
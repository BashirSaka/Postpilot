import ProductImage from "../../assets/ProductImage.png";
import Percentage from "../../assets/Percentage.png";
import Collaborators from "../../assets/Collaborators.png";
import StarImage2 from "../../assets/StarImage2.png";
import PilotImage from "../../assets/PilotImage.png";
import Button from "../button/Button";
import TextType
  from "../TextType";
function CaseStudySection() {
  return (
    <section className="bg-[#EEECFF] pt-14 md:pt-20 pb-8 md:pb-12 px-4 sm:px-8 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16">
          {/* Case study postcard showcase */}
          <div className="w-full md:w-1/2 flex justify-center">
            <img
              src={ProductImage}
              alt="Obvi postcard campaign examples"
              className="w-full max-w-[520px] object-contain"
            />
          </div>

          {/* Case study copy and metrics */}
          <div className="w-full md:w-1/2 flex flex-col items-start gap-6">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#2E2F35]">
              How{" "}
               <TextType
                        as="span"
                        text={["Obvi"]}
                        className="font-grace text-[#009387]"
                        typingSpeed={100}
                        deletingSpeed={60}
                        pauseDuration={1800}
                        showCursor={true}
                        cursorCharacter="|"
                      />{" "}
              Drives <br className="hidden lg:block" />
              Profits with Hands- <br className="hidden lg:block" />
              Off Postcard <br className="hidden lg:block" />
              Campaigns
            </h2>

            <p className="text-[#58595D] text-base md:text-lg leading-relaxed max-w-lg">
              The 🚀 supplements brand wanted to offset high ad costs{" "}
              <br className="hidden lg:block" />
              and reach dormant customers. They scored 1000%+ ROIs.
            </p>

            <img
              src={Percentage}
              alt="1468% ROI, 8.59% Conversion Rate, and $73,457 Sales Generated"
              className="w-full max-w-[440px]"
            />

            <div className="pt-2">
              <Button
                text="READ CASE STUDY"
                className="bg-white text-xs tracking-wide hover:-skew-x-6 active:skew-x-6"
              />
            </div>
          </div>
        </div>

        {/* Partner brand strip (desktop) */}
        <div className="hidden md:block mt-8">
          <img
            src={Collaborators}
            alt="Trusted DTC brands including Obvi, Bulletproof, Boom, and Orbit Baby"
            className="w-full"
          />
        </div>
      </div>
    </section>
  );
}

function RiskFreeCtaSection() {
  return (
    <section className="bg-[#FF6D2C] pt-12 md:pt-0 px-8 sm:px-8 md:px-14 overflow-hidden md:pb-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
        {/* CTA copy, button, rating, and qualification note */}
        <div className="w-full md:w-1/2 md:py-20 flex flex-col gap-5">
          <h2 className="text-4xl sm:text-5xl lg:text-[58px] font-bold leading-[1.1] text-white">
            Try PostPilot <br /> Risk-Free
          </h2>

          <p className="text-white text-base md:text-lg font-medium">
            No contracts. No commitments. Guaranteed results.*
          </p>

          <div className="flex flex-wrap items-center gap-6 sm:gap-8 pt-2">
            <Button
              text="GET STARTED"
              className="bg-white text-xs font-semibold tracking-wide hover:-skew-x-6 active:skew-x-6"
            />

            <div className="flex flex-col gap-1.5">
              <img
                src={StarImage2}
                alt="5 out of 5 stars"
                className="w-28 cursor-pointer transition-transform hover:-skew-x-6 active:skew-x-6"
              />
              <p className="text-white text-xs sm:text-sm font-medium">
                5.0 Shopify Rating
              </p>
            </div>
          </div>

          <p className="text-white/70 font-medium text-sm leading-[22px] pt-1">
            * for qualified brands with over $1m annual Shopify revenue.
          </p>
        </div>

        {/* Postcard hand illustration anchored to bottom right */}
        <div className="w-full md:w-1/2 flex justify-end self-end">
          <img
            src={PilotImage}
            alt="Hand holding a Paw.com PostPilot postcard"
            className="w-72 sm:w-96 md:w-full max-w-[540px] object-contain"
          />
        </div>
      </div>
    </section>
  );
}

export default function Section6() {
  return (
    <>
      <CaseStudySection />
      <RiskFreeCtaSection />
    </>
  );
}
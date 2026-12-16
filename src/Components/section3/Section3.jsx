import CardImage1 from "../../assets/CardImage1.png";
import CardImage2 from "../../assets/CardImage2.png";
import CardImage3 from "../../assets/CardImage3.png";
import CardImage4 from "../../assets/CardImage4.png";
import CardImage5 from "../../assets/CardImage5.png";
import CardImage6 from "../../assets/CardImage6.png";
export default function Section3() {
  return (
    <section className="bg-white pt-18 px-8 md:pb-18">
        {/* Heading text */}
        <div className="text-center flex flex-wrap flex-col">
          <h1 className="font-bold text-5xl">Everything your brand needs to</h1>
          <span>
            <p className="font-grace font-thin text-[#009387] pt-2 pb-8 text-4xl font-bold">
              make your brand unforgettable
            </p>
          </span>
        </div>

        {/* Container hold the whole Div */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          {/* Div 1 */}
          <div className="bg-[#FDF3EA] flex flex-col text-center items-center py-10 px-4 w-full rounded-2xl">
            <img
              className="pt-2 pb-10 w-64"
              src={CardImage1}
              alt="Image of few popular companies like spotify and others"
            />
            <h3 className="flex flex-wrap font-bold text-2xl p-2">
              Plug-and-play with <br /> your stack
            </h3>
            <p className="flex flex-wrap gap-4 text-[#58595D] leading-[28px]">
              Native integrations provide seamless <br /> segmentation,
              automation & tracking. No <br /> clunky spreadsheets.
            </p>
          </div>
          {/* Div 2 */}
          <div className="bg-[#E0F8F2] flex flex-col text-center items-center py-10 px-4 w-full rounded-2xl">
            <img
              className="pt-4 pb-10 w-64"
              src={CardImage2}
              alt="Image of few popular companies like spotify and others"
            />
            <h3 className="flex flex-wrap font-bold text-2xl p-2">
              Run campaigns <br /> on autopilot
            </h3>
            <p className="flex flex-wrap gap-4 text-[#58595D] leading-[28px]">
              Ink profits while you sleep: Just set it and <br /> forget it.
            </p>
          </div>
          {/* Div 3 */}
          <div className="bg-[#EEECFF] flex flex-col text-center items-center py-10 px-4 w-full rounded-2xl">
            <img
              className="pt-4 pb-10 w-64"
              src={CardImage3}
              alt="Image of few popular companies like spotify and others"
            />
            <h3 className="flex flex-wrap font-bold text-2xl p-2">
              Real-time ROI dashboard
            </h3>
            <p className="flex flex-wrap gap-4 text-[#58595D] leading-[28px]">
              Track performance of every postcard by <br /> customer or discount
              code. Your CFO will <br /> love it.
            </p>
          </div>
          {/* Div 4 */}
          <div className="bg-[#D9F2F7] flex flex-col text-center items-center py-10 px-4 w-full rounded-2xl">
            <img
              className="pt-4 pb-10 w-64"
              src={CardImage4}
              alt="Image of few popular companies like spotify and others"
            />
            <h3 className="flex flex-wrap font-bold text-2xl p-2">
              Deliver WOW with *real* <br /> handwritten cards
            </h3>
            <p className="flex flex-wrap gap-4 text-[#58595D] leading-[28px]">
              Our proprietary robots use real pens and <br /> ink for an
              unforgettable VIP touch.
            </p>
          </div>
          {/* Div 5 */}
          <div className="bg-[#FAEDED] flex flex-col text-center items-center py-10 px-4 w-full rounded-2xl">
            <img
              className="pt-4 pb-10 w-64"
              src={CardImage5}
              alt="Image of few popular companies like spotify and others"
            />
            <h3 className="flex flex-wrap font-bold text-2xl p-2">
              Predictable pricing
            </h3>
            <p className="flex flex-wrap gap-4 text-[#58595D] leading-[28px]">
              Unlike CPCs, postage rates don’t change <br /> based on
              competition or who you’re <br /> targeting.
            </p>
          </div>
          {/* Div 6 */}
          <div className="bg-[#F1F1F1] flex flex-col text-center items-center py-10 px-4 w-full rounded-2xl">
            <img
              className="pt-4 pb-10 w-64"
              src={CardImage6}
              alt="Image of few popular companies like spotify and others"
            />
            <h3 className="flex flex-wrap font-bold text-2xl p-2">
              Complimentary <br /> concierge service
            </h3>
            <p className="flex flex-wrap gap-4 text-[#58595D] leading-[28px]">
              DTC is in our DNA. Our pros will build your <br /> strategy and
              custom designs using battle- <br /> tested best practices.
            </p>
          </div>
        </div>
      </section>
  );
}
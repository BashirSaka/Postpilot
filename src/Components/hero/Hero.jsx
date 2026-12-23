import Button from "../button/Button";
import StarImage from "../../assets/starImage.png";
import heroImage from "../../assets/heroImage.png";
import First from "../../assets/First.png";
import Firstbelow from "../../assets/Firstbelow.png";
import Second from "../../assets/Second.png";
import Secondbelow from "../../assets/Secondbelow.png";
import Third from "../../assets/Third.png";
import Thirdbelow from "../../assets/Thirdbelow.png";
import Fourth from "../../assets/Fourth.png";
import Fourthbelow from "../../assets/Fourthbelow.png";
import AnimatedContent from "../AnimatedContent";
import TextType from "../TextType";
export default function Hero() {
  return (
    <>
      <section className="px-4 md:px-12">
        {/* Container */}
        <div className="flex flex-col md:flex-row justify-between">
          {/* Texts and Buttons */}
          <div>
            <p className="text-4xl md:text-6xl font-bold mb-4 mt-8 md:mt-16">
              Meet your <br className="hidden md:block" />{" "}
              <TextType
                as="span"
                text={["favorite", "go-to", "best"]}
                className="font-grace text-[#009387]"
                typingSpeed={100}
                deletingSpeed={60}
                pauseDuration={1800}
                showCursor={true}
                cursorCharacter="|"
              />{" "}
              new new (old)
              <br className="hidden md:block" /> marketing channel.
            </p>
            <p className="mb-10 md:mb-14 text-[#58595D]">
              Remarkable results. Easier than email. Postcard marketing{" "}
              <br className="hidden md:block" />
              reinvented for modern ecommerce.
            </p>
            {/* Buttons and star */}
            <div className="w-fit flex flex-col gap-6">
              <Button
                text="TRY IT RISK-FREE"
                className="bg-orange-600 text-xs text-white"
              />
              <div className="mb-4">
                <img
                  src={StarImage}
                  className="cursor-pointer hover:-skew-x-8 active:skew-x-8"
                  alt="star reviews"
                />
                <p>5.0 Shopify Rating</p>
              </div>
            </div>
          </div>
          {/* Image: hidden on mobile */}
          <div className="hidden md:block">
            <img src={heroImage} className="w-88 mt-4" alt="" />
          </div>
        </div>
      </section>

      {/* Resources section (id matches the navbar's getElementById) */}
      <section
        id="resources"
        className="bg-white flex flex-col justify-center px-4 md:px-12 scroll-mt-20 pb-20"
      >
        {/* Heading */}
        <div className="flex flex-wrap justify-center pt-12 md:pt-22 text-center">
          <h1 className="font-bold text-4xl md:text-6xl">
            Trusted by thousands <br className="hidden md:block" /> of top DTC{" "}
            <span className="font-grace font-normal text-[#009387]">
              brands.
            </span>
          </h1>
        </div>
        {/* Cards */}
        {/* Cards */}
        <div className="flex flex-col px-2 md:flex-row items-center md:items-start gap-12 pt-12">
          <AnimatedContent delay={0}>
            <div className="flex flex-col items-center gap-6 transition duration-300 hover:-translate-y-2">
              <img src={First} className="w-84 md:w-full" alt="" />
              <img src={Firstbelow} className="w-[184.53px] h-[32px] " alt="" />
            </div>
          </AnimatedContent>
          <AnimatedContent delay={0.15}>
            <div className="flex flex-col items-center gap-6 transition duration-300 hover:-translate-y-2">
              <img src={Second} className="w-84 md:w-full" alt="" />
              <img src={Secondbelow} className="w-[235.03px] h-[32px]" alt="" />
            </div>
          </AnimatedContent>
          <AnimatedContent delay={0.3}>
            <div className="flex flex-col items-center gap-6 transition duration-300 hover:-translate-y-2">
              <img src={Third} className="w-84 md:w-full" alt="" />
              <img src={Thirdbelow} className="w-[166px] h-[32px]" alt="" />
            </div>
          </AnimatedContent>
          <AnimatedContent delay={0.45}>
            <div className="flex flex-col items-center gap-6 transition duration-300 hover:-translate-y-2">
              <img src={Fourth} className="w-84 md:w-full" alt="" />
              <img src={Fourthbelow} className="w-[60.5px] h-[32px]" alt="" />
            </div>
          </AnimatedContent>
        </div>
      </section>
    </>
  );
}

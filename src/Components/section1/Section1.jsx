import Percentage from "../../assets/Percentage.webp.png";
import TextType from "../TextType";
export default function Section1() {
    return (
      <section className="bg-[#F3FAFA] pt-18 px-4 md:px-12" id="career">
        {/* header container */}
        <div className="px-8 bg-[#F3FAFA] flex items-center justify-center text-center">
          <h1 className="font-bold text-5xl items-center mt-6 flex-wrap">
            Why use direct mail? <br /> It{" "}
            <TextType
              as="span"
              text={["works"]}
              className="font-grace text-[#009387]"
              typingSpeed={100}
              deletingSpeed={60}
              pauseDuration={1800}
              showCursor={true}
              cursorCharacter="|"
            />{" "}
            {/* <span className="font-grace text-[#009387] font-normal">works</span>{" "} */}
            like crazy.
          </h1>
        </div>
        {/* container for 3 contents */}
        <div className="flex flex-col gap-10 md:flex-row md:gap-16 justify-center items-center text-center pt-14 pb-14">
          {/* Ist items */}
          <div className="flex flex-col gap-2">
            <p className="font-bold text-4xl">28X</p>
            <p className="text-[#58595D]">
              Higher response rate than email <br /> & digital
            </p>
          </div>
          {/* 2nd items */}
          <div className="flex flex-col gap-2">
            <img
              className="w-32"
              src={Percentage}
              alt="percentage difference between email and our product"
            />
            <p className="text-[#58595D]">Your messages get read.</p>
          </div>
          {/* 3rd items */}
          <div className="flex flex-col gap-2">
            <p className="font-bold text-4xl">17 Days</p>
            <p className="text-[#58595D]">
              Lifespan of a postcard vs. <br /> seconds for email or SMS
            </p>
          </div>
        </div>
      </section>
    );
}
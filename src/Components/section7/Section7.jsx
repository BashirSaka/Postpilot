import Insight1 from "../../assets/Insight1.png"
import Insight2 from "../../assets/Insight2.png"
import Insight3 from "../../assets/Insight3.png"
import TextType from "../TextType";
export default function Section7() {
    return (
      <section className="bg-[#F3FAFA] pb-25">
        {/* Container holding all */}
        <div className="flex flex-col justify-center items-center text-center">
          {/* Heading text container */}
          <div>
            <p className="font-bold text-3xl md:text-5xl text-center pt-8 md:pt-16 pb-8">
              Latest trends &{" "}
            <TextType
                     as="span"
                     text={["insights"]}
                     className="font-grace text-[#009387]"
                     typingSpeed={100}
                     deletingSpeed={60}
                     pauseDuration={1800}
                     showCursor={true}
                     cursorCharacter="|"
                   />{" "}
            </p>
          </div>
          {/* Image container */}
                <div className="px-8 flex flex-col md:flex-row md
          :flex-row  gap-10 md:gap-16 items-center">
            <img
              src={Insight1}
              className="md:w-82 "
              alt="Image displaying some text on a computer"
            />
            <img
              src={Insight2}
              className="md:w-82 "
              alt="A text appearing on a computer"
            />
            <img src={Insight3} className="md:w-82 " alt="Thank you image" />
          </div>
        </div>
      </section>
    );
}
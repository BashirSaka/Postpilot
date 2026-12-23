import CommentSection from "../../assets/comment.png";
import Button from "../button/Button";
import TextType from "../TextType";
export default function Section5() {
    return (
      <section className="bg-white pt-12" id="Review">
        {/* Heading text */}
        <div className="flex items-center justify-center pt-4 pb-6 md:pb-12">
          <p className="text-3xl font-bold md:text-5xl">
            PostPilot is 🔥 for{" "}
            <TextType
              as="span"
              text={["DTC"]}
              className="font-grace text-[#009387]"
              typingSpeed={100}
              deletingSpeed={60}
              pauseDuration={1800}
              showCursor={true}
              cursorCharacter="|"
            />{" "}
          </p>
        </div>
        {/* Comment Section */}
        <div className="items-center flex flex-col justify-center px-6">
          <div className="w-full overflow-hidden">
            <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
              <img
                src={CommentSection}
                className="w-[700px] md:w-[1200px] max-w-none shrink-0 pr-6 md:pr-10"
                alt="Customer comments about PostPilot"
              />
              {/* Second copy makes the loop seamless */}
              <img
                src={CommentSection}
                className="w-[700px] md:w-[1200px] max-w-none shrink-0 pr-6 md:pr-10"
                alt=""
                aria-hidden="true"
              />
            </div>
          </div>
          <div className="mt-28">
            <Button
              className="bg-orange-500 text-white font-medium px-[46px] text-xs mb-6 md:mb-18"
              text="TRY IT RISK-FREE"
            />
          </div>
        </div>
      </section>
    );
}
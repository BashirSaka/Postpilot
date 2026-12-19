import CommentSection from "../../assets/comment.png";
import Button from "../button/Button";
export default function Section5() {
    return (
      <section className="bg-white pt-12" id="Review">
        {/* Heading text */}
        <div className="flex items-center justify-center pt-4 pb-6 md:pb-12">
          <p className="text-3xl font-bold md:text-5xl">
            PostPilot is 🔥 for{" "}
            <span className="font-grace font-normal text-[#009387]">
              DTC
            </span>{" "}
          </p>
        </div>
        {/* Comment Section */}
        <div className="items-center flex flex-col justify-center px-6">
          <img
            src={CommentSection}
            className="w-full  md:w-[2200px]"
            alt="Image with people comments"
          />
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
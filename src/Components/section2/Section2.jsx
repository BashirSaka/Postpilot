import Quote1 from "../../assets/Quote1.png";
import Quote2 from "../../assets/Quote2.png";
import Quote3 from "../../assets/Quote3.png";
import Button from "../button/Button";
export default function Section2(){
    return (
      <section className="bg-[#FDF3EA]">
        {/* Heading text */}
        <div className="">
          <h1 className="text-2xl flex-wrap pt-16 md:pt-20 md:text-5xl font-bold text-center md:leading-[50px]">
            PostPilot makes it a{" "}
            <span className="font-grace font-normal text-[#009387]">cinch</span>{" "}
            to <br />
            send personalized, profit- <br />
            generating postcards.
          </h1>
        </div>
        {/* Ist div */}
        <div className="w-full px-6 md:w-1/2 pt-12 md:pt-38 md:pl-[75px] md:pr-[75px]">
          <h2 className="font-bold text-5xl">
            <span className="font-grace font-normal text-[#009387]">
              Powerful
            </span>{" "}
            <br /> acquisition <br /> & retention
          </h2>
          <p className="text-[#58595D] pt-6">
            Send one-off or triggered campaigns to customers <br /> & prospects.
            Target email leads with MailMatch™.
          </p>
          <img
            src={Quote2}
            className="w-96 pt-6"
            alt="review from people in quotes surrounded with grey color borders"
          />
        </div>
        {/* 2nd div */}
        {/* Block sits on the right half on desktop, full width on mobile */}
        <div className="w-full px-6  md:w-1/2 md:ml-auto pt-8 md:pt-28 flex flex-col items-start">
          <h2 className="font-bold text-4xl md:text-5xl leading-tight">
            <span className="font-grace font-normal text-[#009387]">
              Fight back
            </span>{" "}
            against iOS updates, jacked-up <br /> CPCs &amp; spam folders
          </h2>

          <p className="text-[#58595D] pt-6 max-w-md">
            Deliver your message to all of your customers — for less than the
            cost of a click.
          </p>

          <img
            src={Quote1}
            className="w-full max-w-md pt-6"
            alt="review from people in quotes surrounded with grey color borders"
          />
        </div>
        {/* 3rd div */}
        <div className="w-full px-6 md:w-1/2 pt-12 md:pt-38 md:pl-[75px] md:pr-[75px]">
          <h2 className="font-bold text-5xl">
            Done for{" "}
            <span className="font-grace font-normal text-[#009387]">you</span>
          </h2>
          <p className="text-[#58595D] pt-6">
            From design & strategy to stamp-licking, our ecom experts help you
            every step of the way.
          </p>
          <img
            src={Quote3}
            className="w-96 pt-6"
            alt="review from people in quotes surrounded with grey color borders"
          />
          {/* Button */}
          <div className="pt-6 md:pt-12 pb-18">
            <Button text="TRYING IS RISK FREE" className="bg-[#FF6D2C]" />
          </div>
        </div>
      </section>
    );
}
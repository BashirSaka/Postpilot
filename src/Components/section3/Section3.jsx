import CardImage1 from "../../assets/CardImage1.png";
import CardImage2 from "../../assets/CardImage2.png";
import CardImage3 from "../../assets/CardImage3.png";
import CardImage4 from "../../assets/CardImage4.png";
import CardImage5 from "../../assets/CardImage5.png";
import CardImage6 from "../../assets/CardImage6.png";
import AnimatedContent from "../AnimatedContent"; // adjust path if needed
import TextType from "../TextType";
export default function Section3() {

  const cards = [
    {
      bg: "bg-[#FDF3EA]",
      image: CardImage1,
      alt: "Klaviyo, Shopify and another integration logo",
      title: (
        <>
          Plug-and-play with <br /> your stack
        </>
      ),
      text: (
        <>
          Native integrations provide seamless <br /> segmentation, automation &
          tracking. No <br /> clunky spreadsheets.
        </>
      ),
    },
    {
      bg: "bg-[#E0F8F2]",
      image: CardImage2,
      alt: "Abandoned cart campaign summary",
      title: (
        <>
          Run campaigns <br /> on autopilot
        </>
      ),
      text: (
        <>
          Ink profits while you sleep: Just set it and <br /> forget it.
        </>
      ),
    },
    {
      bg: "bg-[#EEECFF]",
      image: CardImage3,
      alt: "Dashboard showing revenue, orders and conversion rate",
      title: <>Real-time ROI dashboard</>,
      text: (
        <>
          Track performance of every postcard by <br /> customer or discount
          code. Your CFO will <br /> love it.
        </>
      ),
    },
    {
      bg: "bg-[#D9F2F7]",
      image: CardImage4,
      alt: "Handwritten thank-you card",
      title: (
        <>
          Deliver WOW with *real* <br /> handwritten cards
        </>
      ),
      text: (
        <>
          Our proprietary robots use real pens and <br /> ink for an
          unforgettable VIP touch.
        </>
      ),
    },
    {
      bg: "bg-[#FAEDED]",
      image: CardImage5,
      alt: "Postage stamp with postmark",
      title: <>Predictable pricing</>,
      text: (
        <>
          Unlike CPCs, postage rates don’t change <br /> based on competition or
          who you’re <br /> targeting.
        </>
      ),
    },
    {
      bg: "bg-[#F1F1F1]",
      image: CardImage6,
      alt: "Design, Strategy and Implementation services",
      title: (
        <>
          Complimentary <br /> concierge service
        </>
      ),
      text: (
        <>
          DTC is in our DNA. Our pros will build your <br /> strategy and custom
          designs using battle- <br /> tested best practices.
        </>
      ),
    },
  ];
  return (
    <section className="bg-white pt-18 px-4 md:px-12 md:pb-18" id="pricing">
      {/* Heading text */}
      <div className="text-center flex flex-wrap flex-col">
        <h1 className="font-bold text-5xl">Everything your brand needs to</h1>
        <TextType
          as="span"
          text={["make your brand unforgettable"]}
          className="font-grace text-[#009387] text-4xl"
          typingSpeed={100}
          deletingSpeed={60}
          pauseDuration={1800}
          showCursor={true}
          cursorCharacter="|"
        />{" "}
      </div>

      {/* Container hold the whole Div */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
        {cards.map((card, index) => (
          <AnimatedContent
            key={card.alt}
            distance={60}
            duration={0.8}
            delay={(index % 3) * 0.15}
          >
            <div
              className={`${card.bg} h-full flex flex-col text-center items-center py-10 px-4 w-full rounded-2xl transition duration-300 hover:-translate-y-2 hover:shadow-lg`}
            >
              <img
                className="pt-4 pb-10 w-64"
                src={card.image}
                alt={card.alt}
              />
              <h3 className="flex flex-wrap font-bold text-2xl p-2">
                {card.title}
              </h3>
              <p className="flex flex-wrap gap-4 text-[#58595D] leading-[28px]">
                {card.text}
              </p>
            </div>
          </AnimatedContent>
        ))}
      </div>
    </section>
  );
}
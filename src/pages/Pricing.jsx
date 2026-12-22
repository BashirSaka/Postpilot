import { Check, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";

const benefits = [
  "Postcard marketing for ecommerce",
  "Tools designed to simplify campaigns",
  "Ways to connect with customers",
  "Support for your marketing journey",
];

export default function Pricing() {
  return (
    <main>
      <section className="px-4 md:px-12 py-16 md:py-24 text-center">
        <p className="text-[#009387] font-semibold mb-4">PRICING</p>

        <h1 className="text-4xl md:text-6xl font-bold max-w-4xl mx-auto">
          The right solution for
          <span className="font-grace text-[#009387]"> your growth.</span>
        </h1>

        <p className="text-[#58595D] mt-6 max-w-2xl mx-auto leading-7">
          Explore how PostPilot can support your ecommerce marketing. Get in
          touch to discuss the right option for your business.
        </p>
      </section>

      <section className="bg-[#F5FAF9] px-4 md:px-12 py-16">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 items-stretch">
          <div className="bg-white rounded-3xl p-8 md:p-10">
            <p className="text-[#009387] font-semibold">GET STARTED</p>
            <h2 className="text-3xl font-bold mt-3">Explore PostPilot</h2>

            <p className="text-[#58595D] mt-4 leading-7">
              Find out how postcard marketing could fit into your customer
              engagement strategy.
            </p>

            <ul className="mt-8 space-y-4">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <Check className="text-[#009387] shrink-0" size={20} />
                  <span className="text-[#58595D]">{benefit}</span>
                </li>
              ))}
            </ul>

            <Link
              to="/contact"
              className="inline-block mt-9 border-2 border-[#009387] text-[#009387] px-6 py-3 rounded-xl font-semibold hover:bg-[#009387] hover:text-white transition"
            >
              Talk to us
            </Link>
          </div>

          <div className="bg-[#009387] text-white rounded-3xl p-8 md:p-10 flex flex-col justify-between">
            <div>
              <p className="text-white/80 font-semibold">LET'S TALK</p>
              <h2 className="text-3xl font-bold mt-3">Find your best fit.</h2>

              <p className="text-white/85 mt-4 leading-7">
                Tell us about your business and what you want to achieve. We'll
                help you explore the available options.
              </p>

              <div className="mt-8 border-t border-white/25 pt-6">
                <p className="text-sm text-white/80">Need help deciding?</p>
                <p className="text-xl font-semibold mt-2">
                  Let's discuss your goals.
                </p>
              </div>
            </div>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 mt-10 bg-orange-500 text-white px-6 py-3 rounded-xl font-semibold hover:-skew-x-3 transition w-fit"
            >
              <MessageCircle size={18} />
              Contact us
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4 md:px-12 py-16 md:py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold">
          Have questions about pricing?
        </h2>
        <p className="text-[#58595D] mt-4">
          Our team can help you understand the available options.
        </p>
        <Link
          to="/contact"
          className="inline-block mt-7 bg-orange-500 text-white px-7 py-3 rounded-xl font-semibold"
        >
          Get in touch
        </Link>
      </section>
    </main>
  );
}

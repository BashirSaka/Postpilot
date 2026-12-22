import { BookOpen, Target, Mail, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const guides = [
  {
    icon: Target,
    category: "GETTING STARTED",
    title: "Understanding direct mail marketing",
    description:
      "Learn the basics of direct mail and how it can support your marketing strategy.",
  },
  {
    icon: Mail,
    category: "CAMPAIGN STRATEGY",
    title: "Planning your first postcard campaign",
    description:
      "Explore the important considerations when planning a postcard campaign.",
  },
  {
    icon: BookOpen,
    category: "CUSTOMER EXPERIENCE",
    title: "Creating meaningful customer connections",
    description:
      "Discover ways to make your brand interactions more memorable.",
  },
];

export default function Guides() {
  return (
    <main>
      <section className="px-4 md:px-12 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#009387] font-semibold mb-4">POSTPILOT GUIDES</p>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Learn more.
            <span className="font-grace text-[#009387]"> Market smarter.</span>
          </h1>

          <p className="text-[#58595D] mt-6 max-w-2xl mx-auto leading-7">
            Explore practical resources and ideas to help you understand direct
            mail and build stronger customer relationships.
          </p>
        </div>
      </section>

      <section className="bg-[#F5FAF9] px-4 md:px-12 py-16 md:py-20">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10">
            <p className="text-[#009387] font-semibold mb-2">LEARNING CENTRE</p>
            <h2 className="text-3xl md:text-4xl font-bold">
              Explore our resources
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {guides.map((guide) => {
              const Icon = guide.icon;

              return (
                <article
                  key={guide.title}
                  className="bg-white rounded-2xl p-7 border border-gray-100 hover:-translate-y-1 transition-transform"
                >
                  <div className="w-14 h-14 rounded-xl bg-[#E4F5F2] flex items-center justify-center text-[#009387]">
                    <Icon size={26} />
                  </div>

                  <p className="text-xs tracking-widest text-[#009387] font-bold mt-6">
                    {guide.category}
                  </p>

                  <h3 className="text-xl font-bold mt-3">{guide.title}</h3>

                  <p className="text-[#58595D] text-sm mt-3 leading-6">
                    {guide.description}
                  </p>

                  <div className="mt-6 text-sm font-semibold text-[#009387] flex items-center gap-2">
                    Guide coming soon <ArrowRight size={16} />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 md:px-12 py-16 text-center">
        <h2 className="text-3xl md:text-4xl font-bold">
          Need more information?
        </h2>
        <p className="text-[#58595D] mt-4">
          Get in touch with us and tell us what you'd like to know.
        </p>
        <Link
          to="/contact"
          className="inline-block mt-7 bg-orange-500 text-white px-7 py-3 rounded-xl font-semibold"
        >
          Contact us
        </Link>
      </section>
    </main>
  );
}

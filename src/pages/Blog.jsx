import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { articles } from "../data/blogArticles";

export default function Blog() {
  return (
    <main>
      {/* Blog Hero */}
      <section className="px-4 md:px-12 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#009387] font-semibold mb-4">
            THE POSTPILOT BLOG
          </p>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Ideas that move your
            <span className="font-grace text-[#009387]"> brand forward.</span>
          </h1>

          <p className="text-[#58595D] mt-6 max-w-2xl mx-auto leading-7">
            Insights, ideas and perspectives on ecommerce, customer
            relationships and modern marketing.
          </p>
        </div>
      </section>

      {/* Article Cards */}
      <section className="bg-[#F5FAF9] px-4 md:px-12 py-16 md:py-20">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div>
              <p className="text-[#009387] font-semibold mb-2">EXPLORE</p>
              <h2 className="text-3xl md:text-4xl font-bold">
                Latest insights
              </h2>
            </div>

            <p className="text-sm text-[#58595D]">
              Explore our latest articles
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {articles.map((article) => (
              <article
                key={article.slug}
                className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow duration-300"
              >
                {/* Article Visual */}
                <div className="h-48 bg-[#E4F5F2] flex items-center justify-center">
                  <span className="text-6xl font-bold text-[#009387]/30">
                    {article.number}
                  </span>
                </div>

                {/* Article Information */}
                <div className="p-6">
                  <p className="text-xs tracking-widest text-[#009387] font-bold">
                    {article.category}
                  </p>

                  <h3 className="text-xl font-bold mt-3 leading-snug">
                    {article.title}
                  </h3>

                  <p className="text-[#58595D] text-sm mt-3 leading-6">
                    {article.description}
                  </p>

                  <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100">
                    <span className="text-xs text-[#58595D]">
                      {article.readTime}
                    </span>

                    <Link
                      to={`/blog/${article.slug}`}
                      className="text-[#009387] text-sm font-semibold inline-flex items-center gap-1 hover:text-orange-500 transition-colors"
                    >
                      Read article
                      <ArrowUpRight size={16} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Guides CTA */}
      <section className="px-4 md:px-12 py-16 text-center">
        <h2 className="text-3xl md:text-4xl font-bold">
          Want to learn more about PostPilot?
        </h2>

        <p className="text-[#58595D] mt-4">
          Explore our guides for practical marketing insights.
        </p>

        <Link
          to="/guides"
          className="inline-block mt-7 bg-orange-500 hover:bg-orange-600 text-white px-7 py-3 rounded-xl font-semibold transition-colors"
        >
          Explore guides
        </Link>
      </section>
    </main>
  );
}

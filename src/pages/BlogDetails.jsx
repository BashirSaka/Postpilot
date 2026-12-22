import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Clock3 } from "lucide-react";
import { articles } from "../data/blogArticles";

export default function BlogDetails() {
  const { slug } = useParams();

  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    return (
      <main className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
        <p className="text-[#009387] font-semibold">404 ERROR</p>

        <h1 className="text-3xl md:text-4xl font-bold mt-3">
          Article not found
        </h1>

        <p className="text-[#58595D] mt-3">
          Sorry, we couldn't find the article you're looking for.
        </p>

        <Link
          to="/blog"
          className="mt-7 bg-[#009387] text-white px-6 py-3 rounded-xl hover:bg-[#007d73] transition-colors"
        >
          Return to Blog
        </Link>
      </main>
    );
  }

  const relatedArticles = articles.filter(
    (item) => item.slug !== article.slug && item.category === article.category,
  );

  const displayedRelated =
    relatedArticles.length > 0
      ? relatedArticles
      : articles.filter((item) => item.slug !== article.slug);

  return (
    <main>
      {/* Article Header */}
      <section className="px-4 md:px-12 pt-12 pb-14">
        <div className="max-w-4xl mx-auto">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#009387] hover:text-orange-500 transition-colors"
          >
            <ArrowLeft size={17} />
            Back to Blog
          </Link>

          <div className="mt-10">
            <p className="text-sm font-bold tracking-widest text-[#009387]">
              {article.category}
            </p>

            <h1 className="text-3xl md:text-5xl font-bold leading-tight mt-4">
              {article.title}
            </h1>

            <p className="text-[#58595D] text-base md:text-lg leading-7 mt-5">
              {article.description}
            </p>

            {/* Author and Date */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-8 pt-6 border-t border-gray-200">
              <div>
                <p className="text-xs text-[#58595D]">Written by</p>
                <p className="text-sm font-semibold text-[#2E2F35]">
                  {article.author}
                </p>
              </div>

              <div>
                <p className="text-xs text-[#58595D]">Published</p>
                <p className="text-sm font-semibold text-[#2E2F35]">
                  {article.date}
                </p>
              </div>

              <div className="flex items-center gap-2 text-sm text-[#58595D]">
                <Clock3 size={16} />
                {article.readTime}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Article Cover */}
      <section className="px-4 md:px-12">
        <div className="max-w-5xl mx-auto h-56 md:h-[420px] rounded-3xl bg-[#E4F5F2] flex items-center justify-center overflow-hidden">
          <span className="text-8xl md:text-[150px] font-bold text-[#009387]/25">
            {article.number}
          </span>
        </div>
      </section>

      {/* Article Body */}
      <section className="px-4 md:px-12 py-16 md:py-20">
        <article className="max-w-3xl mx-auto">
          <p className="text-lg md:text-xl text-[#2E2F35] leading-8 font-medium mb-12">
            {article.introduction}
          </p>

          {article.sections.map((section) => (
            <section key={section.heading} className="mb-10">
              <h2 className="text-2xl md:text-3xl font-bold mb-5">
                {section.heading}
              </h2>

              {section.paragraphs.map((paragraph, paragraphIndex) => (
                <p
                  key={paragraphIndex}
                  className="text-[#58595D] leading-8 mb-5"
                >
                  {paragraph}
                </p>
              ))}

              {section.bullets && (
                <ul className="list-disc pl-6 space-y-3 text-[#58595D] leading-7 mt-5">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {/* Back to Blog */}
          <div className="mt-14 pt-8 border-t border-gray-200">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-[#009387] font-semibold hover:text-orange-500 transition-colors"
            >
              <ArrowLeft size={18} />
              Explore more articles
            </Link>
          </div>
        </article>
      </section>

      {/* Related Articles */}
      <section className="bg-[#F5FAF9] px-4 md:px-12 py-16 md:py-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#009387] font-semibold mb-2">KEEP EXPLORING</p>

          <h2 className="text-3xl md:text-4xl font-bold mb-10">
            Related articles
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {displayedRelated.map((item) => (
              <Link
                key={item.slug}
                to={`/blog/${item.slug}`}
                className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-shadow"
              >
                <p className="text-xs tracking-widest text-[#009387] font-bold">
                  {item.category}
                </p>

                <h3 className="text-xl font-bold mt-3">{item.title}</h3>

                <p className="text-sm text-[#58595D] mt-3 leading-6">
                  {item.description}
                </p>

                <span className="inline-flex items-center gap-1 text-sm text-[#009387] font-semibold mt-6">
                  Read article
                  <ArrowUpRight size={16} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

import Button from "../Components/button/Button";

export default function About() {
  return (
    <main className="overflow-hidden">
      {/* HERO SECTION */}
      <section className="px-4 md:px-12 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#009387] font-semibold mb-4">ABOUT POSTPILOT</p>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Making direct mail
            <span className="font-grace font-normal text-[#009387]">
              {" "}
               marketing
            </span> {" "}
              easier for ecommerce brands.
          </h1>

          <p className="text-[#58595D] mt-6 text-base md:text-lg max-w-2xl mx-auto">
            We believe connecting with customers should be simple, meaningful
            and effective. PostPilot brings modern ecommerce marketing and
            postcard experiences together.
          </p>

          <div className="mt-8 flex justify-center">
            <Button
              text="GET STARTED"
              href="/signup"
              className="bg-orange-500 text-white hover:-skew-x-6"
            />
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="bg-[#F5FAF9] px-4 md:px-12 py-16 md:py-24">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-[#009387] font-semibold mb-3">OUR STORY</p>

            <h2 className="text-3xl md:text-5xl font-bold leading-tight">
              Marketing should feel more
              <span className="font-grace text-[#009387]"> human.</span>
            </h2>

            <p className="text-[#58595D] mt-6 leading-8">
              In a world filled with digital messages, brands need meaningful
              ways to connect with their customers. PostPilot focuses on
              bringing postcard marketing into the modern ecommerce world.
            </p>

            <p className="text-[#58595D] mt-4 leading-8">
              Our goal is to make direct mail easier to use, more accessible and
              more effective for growing ecommerce businesses.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm">
            <div className="bg-[#E4F5F2] rounded-2xl p-8 text-center">
              <p className="text-5xl md:text-7xl font-bold text-[#009387]">
                PostPilot
              </p>
              <p className="text-[#58595D] mt-4">
                Modern postcard marketing for ecommerce brands.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OUR MISSION */}
      <section className="px-4 md:px-12 py-16 md:py-24 text-center">
        <div className="max-w-3xl mx-auto">
          <p className="text-[#009387] font-semibold mb-3">OUR MISSION</p>

          <h2 className="text-3xl md:text-5xl font-bold">
            Helping brands build
            <span className="font-grace text-[#009387]">
              {" "}
              stronger connections.
            </span>
          </h2>

          <p className="text-[#58595D] mt-6 leading-8">
            We aim to simplify postcard marketing so ecommerce businesses can
            create memorable customer experiences and build stronger
            relationships beyond the inbox.
          </p>
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="bg-[#F5FAF9] px-4 md:px-12 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[#009387] font-semibold mb-3">WHAT GUIDES US</p>

            <h2 className="text-3xl md:text-5xl font-bold">
              The values behind
              <span className="font-grace text-[#009387]"> what we do.</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-8">
              <div className="text-3xl text-[#009387] mb-5">01</div>
              <h3 className="text-xl font-bold mb-3">Simplicity</h3>
              <p className="text-[#58595D] leading-7">
                Making postcard marketing easier to understand and use.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8">
              <div className="text-3xl text-[#009387] mb-5">02</div>
              <h3 className="text-xl font-bold mb-3">Connection</h3>
              <p className="text-[#58595D] leading-7">
                Helping brands create meaningful relationships with their
                customers.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8">
              <div className="text-3xl text-[#009387] mb-5">03</div>
              <h3 className="text-xl font-bold mb-3">Innovation</h3>
              <p className="text-[#58595D] leading-7">
                Bringing fresh ideas and modern technology into direct mail
                marketing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-4 md:px-12 py-20">
        <div className="max-w-5xl mx-auto bg-[#009387] rounded-3xl px-6 py-14 md:p-16 text-center text-white">
          <h2 className="text-3xl md:text-5xl font-bold">
            Ready to connect with your customers differently?
          </h2>

          <p className="mt-5 text-white/90">
            Discover a more meaningful approach to ecommerce marketing.
          </p>

          <div className="mt-8 flex justify-center">
            <Button
              text="GET STARTED"
              href="/signup"
              className="bg-orange-500 text-white hover:-skew-x-6"
            />
          </div>
        </div>
      </section>
    </main>
  );
}

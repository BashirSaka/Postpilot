import { useState } from "react";
import { Mail, MessageCircle, Send, LoaderCircle } from "lucide-react";

const CONTACT_EMAIL = "messagesultandev3@gmail.com";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    _honey: "",
  });

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const [isSending, setIsSending] = useState(false);

  function handleChange(e) {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

    setStatus({ type: "", message: "" });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (isSending) return;

    if (
      !CONTACT_EMAIL ||
      CONTACT_EMAIL === "0ee1b07a85f058cec7b3aa186a60aedd"
    ) {
      setStatus({
        type: "error",
        message: "Contact form is not configured yet. Please try again later.",
      });
      return;
    }

    setIsSending(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${CONTACT_EMAIL}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            subject: form.subject,
            message: form.message,
            _subject: `PostPilot Contact: ${form.subject}`,
            _honey: form._honey,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok || data.success !== "true") {
        throw new Error(
          data.message || "Message could not be sent. Please try again.",
        );
      }

      setStatus({
        type: "success",
        message:
          "Your message has been sent successfully. Thank you for contacting us!",
      });

      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
        _honey: "",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error.message || "Something went wrong. Please try again later.",
      });
    } finally {
      setIsSending(false);
    }
  }

  return (
    <main>
      {/* Contact Hero */}
      <section className="px-4 md:px-12 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#009387] font-semibold mb-4">CONTACT US</p>

          <h1 className="text-4xl md:text-6xl font-bold">
            Let's start a
            <span className="font-grace text-[#009387]"> conversation.</span>
          </h1>

          <p className="text-[#58595D] mt-6 max-w-2xl mx-auto leading-7">
            Have a question about PostPilot? We'd love to hear from you. Send us
            a message and tell us how we can help.
          </p>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="bg-[#F5FAF9] px-4 md:px-12 py-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-10">
          {/* Contact Information */}
          <div className="md:col-span-2">
            <p className="text-[#009387] font-semibold mb-3">GET IN TOUCH</p>

            <h2 className="text-3xl md:text-4xl font-bold">
              We're here to help.
            </h2>

            <p className="text-[#58595D] mt-4 leading-7">
              Whether you're exploring postcard marketing or need help
              understanding the platform, use the form to reach out.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-4">
                <div className="bg-white rounded-xl p-3 text-[#009387]">
                  <Mail size={22} />
                </div>

                <div>
                  <h3 className="font-bold">Email</h3>
                  <p className="text-sm text-[#58595D] mt-1">
                    Send us a message using the form.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white rounded-xl p-3 text-[#009387]">
                  <MessageCircle size={22} />
                </div>

                <div>
                  <h3 className="font-bold">Support</h3>
                  <p className="text-sm text-[#58595D] mt-1">
                    Tell us what you need help with.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="md:col-span-3 bg-white rounded-3xl p-6 md:p-10 shadow-sm"
          >
            {/* Honeypot spam protection */}
            <input
              type="text"
              name="_honey"
              value={form._honey}
              onChange={handleChange}
              tabIndex="-1"
              autoComplete="off"
              aria-hidden="true"
              className="absolute opacity-0 -z-10 h-0 w-0"
            />

            <div className="grid sm:grid-cols-2 gap-5">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block font-semibold mb-2">
                  Your name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  required
                  autoComplete="name"
                  placeholder="Enter your name"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#009387] focus:ring-2 focus:ring-[#009387]/10 transition"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block font-semibold mb-2">
                  Email address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#009387] focus:ring-2 focus:ring-[#009387]/10 transition"
                />
              </div>
            </div>

            {/* Subject */}
            <div className="mt-5">
              <label htmlFor="subject" className="block font-semibold mb-2">
                Subject
              </label>

              <input
                id="subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange}
                required
                placeholder="What is this about?"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#009387] focus:ring-2 focus:ring-[#009387]/10 transition"
              />
            </div>

            {/* Message */}
            <div className="mt-5">
              <label htmlFor="message" className="block font-semibold mb-2">
                Your message
              </label>

              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                minLength={10}
                rows={5}
                placeholder="Write your message here..."
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none resize-y focus:border-[#009387] focus:ring-2 focus:ring-[#009387]/10 transition"
              />
            </div>

            {/* Submission Feedback */}
            {status.message && (
              <p
                role="status"
                aria-live="polite"
                className={`text-sm mt-5 p-3 rounded-xl ${
                  status.type === "success"
                    ? "bg-[#E0F8F2] text-[#08786F]"
                    : "bg-red-50 text-red-600"
                }`}
              >
                {status.message}
              </p>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSending}
              className="mt-6 inline-flex items-center justify-center gap-2 bg-orange-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-orange-600 disabled:opacity-60 disabled:cursor-not-allowed transition"
            >
              {isSending ? (
                <>
                  Sending...
                  <LoaderCircle size={17} className="animate-spin" />
                </>
              ) : (
                <>
                  Send message
                  <Send size={17} />
                </>
              )}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

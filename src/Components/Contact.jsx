import React from "react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative bg-white py-24 px-6 overflow-hidden pb-[90px]"
    >
      {/* Left Side Half Circle - Raised up */}
      <div className="absolute left-0 top-[10%] w-40 h-80 bg-[#007DFC]/10 rounded-r-full"></div>

      {/* Right Side Half Circle - Brought down */}
      <div className="absolute right-0 bottom-[10%] w-40 h-80 bg-[#007DFC]/10 rounded-l-full"></div>
      {/* Contact Form */}
      <div className="relative max-w-xl mx-auto bg-white border border-gray-200 shadow-md rounded-xl p-6">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-900 mb-3">
            Contact Us For A <span className="text-[#007DFC]">Free Quote</span>
          </h1>
          <p className="text-gray-600 text-base">
            It is a long established fact that a reader will be distracted.
          </p>
        </div>

        <form className="space-y-5">
          {/* Name */}
          <div>
            <label
              className="block text-gray-700 font-medium mb-2 text-sm"
              htmlFor="name"
            >
              Full Name
            </label>
            <input
              type="text"
              id="name"
              placeholder="Your name"
              className="w-full border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-[#007DFC]"
            />
          </div>

          {/* Email */}
          <div>
            <label
              className="block text-gray-700 font-medium mb-2 text-sm"
              htmlFor="email"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="Your email"
              className="w-full border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-[#007DFC]"
            />
          </div>

          {/* Message */}
          <div>
            <label
              className="block text-gray-700 font-medium mb-2 text-sm"
              htmlFor="message"
            >
              Your Message
            </label>
            <textarea
              id="message"
              rows="4"
              placeholder="Your message"
              className="w-full border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-[#007DFC]"
            ></textarea>
          </div>

          {/* Checkbox + Button */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
            <label className="flex items-center text-gray-700 text-sm space-x-2">
              <input type="checkbox" className="accent-[#007DFC] w-4 h-4" />
              <a>
                I agree to the{" "}
                <a href="#" className="text-[#007DFC] cursor-pointer">
                  Terms & Conditions
                </a>
              </a>
            </label>

            <button
              type="button"
              className="bg-[#007DFC] text-white px-5 py-2.5 rounded-lg text-sm hover:bg-[#005bb5] transition"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

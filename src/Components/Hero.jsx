import React from "react";
import mainImg from "../assets/heroimg.png";
import small1 from "../assets/small1.png";
import small2 from "../assets/small2.png";
import small3 from "../assets/small3.png";
import small4 from "../assets/small4.png";
import TrustedCompanies from "./TrustedCompanies";

export default function Hero() {
  return (
    <>
      <section id="hero" className="bg-white py-30 ">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 px-6">
          {/* Left Content */}
          <div className="md:w-1/2 text-center md:text-left space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold text-[#001A49] leading-tight">
              The Ultimate Solution for{" "}
              <span className="text-[#007DFC]">Managing your SaaS</span>
            </h1>
            <p className="text-gray-700 max-w-md mx-auto md:mx-0">
              Get the latest updates, tips, and resources delivered straight to
              your inbox.
            </p>

            {/* Email Subscription Form */}
            <form className="flex justify-center md:justify-start">
              <div className="relative w-full max-w-md">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#007DFC] pr-28"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1/2 transform -translate-y-1/2 bg-[#007DFC] text-white px-5 py-1.5 rounded-lg font-medium hover:bg-[#005FCC] transition"
                >
                  Subscribe
                </button>
              </div>
            </form>
            {/* Info Texts with Icons */}
            <div className="flex flex-col sm:flex-row gap-6 mt-3 justify-center md:justify-start text-gray-500 text-sm">
              <div className="flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-[#007DFC]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <p>No credit card needed</p>
              </div>
              <div className="flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-[#007DFC]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
                <p>Instant access</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="md:w-1/2 relative flex justify-center  h-[350px] mt-7 md:mt-0">
            {/* Main Image */}
            <img
              src={mainImg}
              alt="Main Hero"
              className="rounded-lg shadow-lg w-full max-w-md h-auto object-contain rounded-tl-3xl rounded-bl-3xl bg-[#E6F2FF] clip-left-curve "
            />

            {/* Small Images */}
            <img
              src={small4}
              alt="Decoration 1"
              className="absolute -top-3 -left-3 w-17 h-17  rounded-full shadow-md rotate-12"
            />
            <img
              src={small1}
              alt="Decoration 2"
              className="absolute -top-2 -right-3 w-17 h-17  rounded-full shadow-md -rotate-12 "
            />
            <img
              src={small2}
              alt="Decoration 3"
              className="absolute -bottom-3 top-0.4 -left-3 w-13 h-13 rounded-full shadow-md rotate-6"
            />
            <img
              src={small3}
              alt="Decoration 4"
              className="absolute -bottom-3 -right-3 w-10 h-10 rounded-full shadow-md -rotate-6"
            />
          </div>
        </div>
        {/* Trusted By Section */}
        <TrustedCompanies />
      </section>
    </>
  );
}

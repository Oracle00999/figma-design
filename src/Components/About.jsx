import React from "react";
import first from "../assets/first.png";
import second from "../assets/second.png";
import third from "../assets/third.png";
import aboutImg from "../assets/about-img.png";
import aboutImg1 from "../assets/about-img1.jpg";

export default function About() {
  return (
    <>
      <section id="about" className="relative bg-white ">
        {/* Left Side Half Circle - Raised up */}
        <div className="absolute left-0 top-[10%] w-40 h-80 bg-[#007DFC]/10 rounded-r-full"></div>

        {/* Right Side Half Circle - Brought down */}
        <div className="absolute right-0 top-[100%] bottom-[0%] w-40 h-80 bg-[#007DFC]/10 rounded-l-full"></div>
        {/* Content */}
        <div className="relative max-w-6xl mx-auto px-6 py-20 text-center">
          {/* Heading */}
          <h1 className="text-3xl md:text-4xl font-bold text-[#001A49] mb-4">
            This Is <span className="text-[#007DFC]">What</span> We Are About
          </h1>
          <p className="text-gray-700 max-w-2xl mx-auto mb-12">
            We are passionate about crafting modern digital experiences that
            help brands grow and connect with their audience.
          </p>

          {/* Feature Boxes */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
            {/* Mission */}
            <div className="relative bg-white border border-gray-300 rounded-lg shadow-md p-6 pt-12 text-center">
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-white p-2 rounded-lg shadow-md">
                <img
                  src={first}
                  alt="Mission"
                  className="w-16 h-16 object-cover rounded-lg"
                />
              </div>
              <h2 className="text-xl font-semibold text-[#001A49] mb-2 mt-2.5">
                Our Mission
              </h2>
              <p className="text-gray-700 mb-2">
                To empower businesses with innovative and reliable digital
                solutions.
              </p>
              <a
                href="#"
                className="text-[#007DFC] font-medium hover:underline text-sm"
              >
                Learn More →
              </a>
            </div>

            {/* Vision */}
            <div className="relative bg-white border border-gray-300 rounded-lg shadow-md p-6 pt-12 text-center">
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-white p-2 rounded-lg shadow-md">
                <img
                  src={second}
                  alt="Vision"
                  className="w-16 h-16 object-cover rounded-lg"
                />
              </div>
              <h2 className="text-xl font-semibold text-[#001A49] mb-2 mt-2.5">
                Our Vision
              </h2>
              <p className="text-gray-700 mb-2">
                We envision a world where technology simplifies everyday work
                and fuels creativity.
              </p>
              <a
                href="#"
                className="text-[#007DFC] font-medium hover:underline text-sm"
              >
                Learn More →
              </a>
            </div>

            {/* Values */}
            <div className="relative bg-white border border-gray-300 rounded-lg shadow-md p-6 pt-12 text-center">
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-white p-2 rounded-lg shadow-md">
                <img
                  src={third}
                  alt="Values"
                  className="w-16 h-16 object-cover rounded-lg"
                />
              </div>
              <h2 className="text-xl font-semibold text-[#001A49] mb-2 mt-2.5">
                Our Values
              </h2>
              <p className="text-gray-700 mb-2">
                We believe in innovation, integrity, and excellence in every
                project we take on.
              </p>
              <a
                href="#"
                className="text-[#007DFC] font-medium hover:underline text-sm"
              >
                Learn More →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Second Section (Image Right) */}
      <section className="bg-[#ffffff] py-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 px-6">
          {/* Left Text */}
          <div className="md:w-1/2 space-y-5">
            <h1 className="text-3xl md:text-4xl font-bold text-[#001A49]">
              Building <span className="text-[#007DFC]">Solutions</span> That
              Inspire Growth
            </h1>
            <p className="text-gray-700">
              Our team is dedicated to delivering scalable and creative
              solutions that transform your vision into reality. We blend design
              thinking with cutting-edge technologies to create products people
              love.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="bg-[#007DFC] text-white px-5 py-2 rounded-lg font-medium hover:bg-[#005FCC] transition"
              >
                Get Started
              </a>
              <a
                href="#"
                className="border border-[#007DFC] text-[#007DFC] px-5 py-2 rounded-lg font-medium hover:bg-[#007DFC] hover:text-white transition"
              >
                Learn More
              </a>
            </div>
          </div>

          {/* Right Image with Curved Border */}
          <div className="md:w-1/2 relative">
            <img
              src={aboutImg}
              alt="About"
              className="rounded-lg shadow-md object-cover w-full h-auto"
            />
            <div className="absolute left-0 top-0 bottom-0 w-2 bg-[#007DFC] rounded-tl-full rounded-bl-full"></div>
          </div>
        </div>
      </section>

      {/* Third Section (Image Left, Text Right) */}
      <section className="bg-white py-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row-reverse md:flex-row items-center gap-12 px-6 mb-15">
          {/* Right Text */}
          <div className="md:w-1/2 space-y-5">
            <h1 className="text-3xl md:text-4xl font-bold text-[#001A49]">
              Together We <span className="text-[#007DFC]">Create</span> Impact
            </h1>
            <p className="text-gray-700">
              Collaboration is at the heart of everything we do. We work closely
              with our partners and clients to design and build solutions that
              make a lasting difference in their industries.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="bg-[#007DFC] text-white px-5 py-2 rounded-lg font-medium hover:bg-[#005FCC] transition"
              >
                Get Started
              </a>
              <a
                href="#"
                className="border border-[#007DFC] text-[#007DFC] px-5 py-2 rounded-lg font-medium hover:bg-[#007DFC] hover:text-white transition"
              >
                Learn More
              </a>
            </div>
          </div>
          {/* Left Image */}
          <div className="md:w-1/2 relative order-1 md:order-none">
            <img
              src={aboutImg1}
              alt="Teamwork"
              className="rounded-lg shadow-md object-cover w-full h-auto"
            />
            <div className="absolute right-0 top-0 bottom-0 w-2 bg-[#007DFC] rounded-tr-full rounded-br-full"></div>
          </div>
        </div>
      </section>
    </>
  );
}

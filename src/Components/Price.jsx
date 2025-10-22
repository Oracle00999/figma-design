import React from "react";

export default function Pricing() {
  return (
    <section className="relative bg-white overflow-hidden">
      {/* Background split */}
      <div className="absolute inset-0">
        {/* Top blue half */}
        <div className="h-1/2 bg-[#007DFC]" />
        {/* Bottom white half */}
        <div className="h-1/2 bg-white" />
      </div>

      {/* Content */}
      <div id="pricing" className="relative max-w-6xl mx-auto px-6 py-25 z-10">
        {/* Heading */}
        <div className="text-center mb-40">
          <h1 className="text-3xl md:text-4xl font-bold text-white drop-shadow-md">
            Transparent Pricing Plans
          </h1>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 -mt-24">
          {/* Standard */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 text-center hover:-translate-y-2 transition h-[550px] flex flex-col">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">
              Standard
            </h2>
            <p className="text-4xl font-bold text-gray mb-9">
              $19 <span className="text-gray-400">/mo</span>
            </p>
            <p className="text-sm text-gray-500 mb-6">WHAT'S INCLUDED</p>
            <ul className="space-y-3 text-gray-700 mb-8 flex-grow whitespace-pre-line">
              <li>Basic Support</li>
              <li>10 Projects</li>
              <li>Community Access</li>
              <li>Email Reports</li>
            </ul>
            <button className="bg-[#007DFC] text-white px-2.5 py-2.5 rounded-lg hover:bg-[#00306d] transition w-full ">
              Get Started
            </button>
          </div>

          {/* Pro */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 text-center hover:-translate-y-2 transition h-full flex flex-col">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">Pro</h2>
            <p className="text-4xl font-bold text-gray mb-9">
              $99 <span className="text-gray-400">/mo</span>
            </p>
            <p className="text-sm text-gray-500 mb-6">WHAT'S INCLUDED</p>
            <ul className="space-y-3 text-gray-700 mb-8 flex-grow whitespace-pre-line">
              <li> Priority Support</li>
              <li>50 Projects</li>
              <li>Advanced Analytics</li>
              <li>Team Collaboration</li>
            </ul>
            <button className="bg-[#007DFC] text-white px-6 py-2.5 rounded-lg hover:bg-[#00306d] transition w-full">
              Get Started
            </button>
          </div>

          {/* Enterprise */}
          <div className="bg-[#001A49] text-white rounded-2xl shadow-lg p-8 text-center hover:-translate-y-2 transition h-full flex flex-col">
            <h2 className="text-xl font-semibold mb-6">Enterprise</h2>
            <p className="text-4xl font-bold mb-9">
              $199 <span className="text-gray-400">/mo</span>
            </p>
            <p className="text-sm text-gray-300 mb-6">WHAT'S INCLUDED</p>
            <ul className="space-y-3 mb-8 text-gray-200 flex-grow">
              <li> Dedicated Support</li>
              <li> Unlimited Projects</li>
              <li> Custom Integrations</li>
              <li> SLA & Uptime Guarantee</li>
            </ul>
            <button className="bg-[#FFFFFF] text-[#001A49] px-6 py-2.5 rounded-lg hover:bg-[#3399ff] transition w-full">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

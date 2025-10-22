import React from "react";

export default function TrustedCompanies() {
  return (
    <section className="bg-white py-16 w-full">
      <div className="max-w-full mx-auto px-6 text-center">
        {/* Description */}
        <p className="text-gray-700 text-lg mb-10">
          Trusted by leading companies worldwide
        </p>

        {/* Company Logos */}
        <div className="flex flex-wrap items-center justify-center gap-8">
          {/* Google */}
          <div className="flex flex-col items-center px-6 py-4 border border-gray-300 rounded-lg shadow-sm hover:shadow-md transition cursor-pointer w-36">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              className="w-10 h-10 mb-2 text-[#4285F4]"
            >
              <path
                d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"
                fill="#4285F4"
              />
            </svg>
            <p className="text-gray-800 font-medium">Google</p>
          </div>

          {/* Amazon */}
          <div className="flex flex-col items-center px-6 py-4 border border-gray-300 rounded-lg shadow-sm hover:shadow-md transition cursor-pointer w-36">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              className="w-10 h-10 mb-2 text-[#FF9900]"
            >
              <path
                d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"
                fill="#FF9900"
              />
            </svg>
            <p className="text-gray-800 font-medium">Amazon</p>
          </div>

          {/* Microsoft */}
          <div className="flex flex-col items-center px-6 py-4 border border-gray-300 rounded-lg shadow-sm hover:shadow-md transition cursor-pointer w-36">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              className="w-10 h-10 mb-2 text-[#00A4EF]"
            >
              <path
                d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"
                fill="#00A4EF"
              />
            </svg>
            <p className="text-gray-800 font-medium">Microsoft</p>
          </div>

          {/* Apple */}
          <div className="flex flex-col items-center px-6 py-4 border border-gray-300 rounded-lg shadow-sm hover:shadow-md transition cursor-pointer w-36">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              className="w-10 h-10 mb-2 text-[#A2AAAD]"
            >
              <path
                d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"
                fill="#A2AAAD"
              />
            </svg>
            <p className="text-gray-800 font-medium">Apple</p>
          </div>
        </div>
      </div>
    </section>
  );
}

import React from "react";
import { FaFacebookF, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import logo from "../assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-white text-gray-700 py-10 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand Section */}
        <div className="flex flex-col items-center md:items-start space-y-4">
          <div className="flex items-center space-x-3 group cursor-pointer">
            <img
              src={logo}
              alt="Logo"
              className="w-10 h-10 object-contain transition-transform group-hover:scale-105"
            />
            <span className="text-xl font-semibold text-gray-900 group-hover:text-gray-700 transition-colors">
              SDK Enterprise
            </span>
          </div>

          {/* Social Icons */}
          <div className="flex space-x-4 mt-2 ">
            <a
              href="#"
              className="text-gray-500 hover:text-gray-900 transition rounded-full border border-gray-300 hover:border-gray-400 p-2"
              aria-label="Facebook"
            >
              <FaFacebookF size={18} />
            </a>
            <a
              href="#"
              className="text-gray-500 hover:text-gray-900 transition rounded-full border border-gray-300 hover:border-gray-400 p-2"
              aria-label="X"
            >
              <FaXTwitter size={18} />
            </a>
            <a
              href="#"
              className="text-gray-500 hover:text-gray-900 transition rounded-full border border-gray-300 hover:border-gray-400 p-2"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn size={18} />
            </a>
          </div>
        </div>

        {/* Services Section */}
        <div className="text-center md:text-left">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Services</h3>
          <ul className="space-y-3 text-gray-600">
            <li className="flex items-center justify-center md:justify-start">
              <div className="w-1 h-1 bg-gray-400 rounded-full mr-3"></div>
              <a href="#" className="hover:text-gray-900 transition-colors">
                About
              </a>
            </li>
            <li className="flex items-center justify-center md:justify-start">
              <div className="w-1 h-1 bg-gray-400 rounded-full mr-3"></div>
              <a href="#" className="hover:text-gray-900 transition-colors">
                Services
              </a>
            </li>
            <li className="flex items-center justify-center md:justify-start">
              <div className="w-1 h-1 bg-gray-400 rounded-full mr-3"></div>
              <a href="#" className="hover:text-gray-900 transition-colors">
                Portfolio
              </a>
            </li>
          </ul>
        </div>

        {/* Community Section */}
        <div className="text-center md:text-left">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Community
          </h3>
          <ul className="space-y-3 text-gray-600">
            <li className="flex items-center justify-center md:justify-start">
              <div className="w-1 h-1 bg-gray-400 rounded-full mr-3"></div>
              <a href="#" className="hover:text-gray-900 transition-colors">
                Community
              </a>
            </li>
            <li className="flex items-center justify-center md:justify-start">
              <div className="w-1 h-1 bg-gray-400 rounded-full mr-3"></div>
              <a href="#" className="hover:text-gray-900 transition-colors">
                Blog
              </a>
            </li>
            <li className="flex items-center justify-center md:justify-start">
              <div className="w-1 h-1 bg-gray-400 rounded-full mr-3"></div>
              <a href="#" className="hover:text-gray-900 transition-colors">
                Forum
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Section */}
        <div className="text-center md:text-left">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact</h3>
          <ul className="space-y-3 text-gray-600">
            <li className="flex items-center justify-center md:justify-start">
              <div className="w-1 h-1 bg-gray-400 rounded-full mr-3"></div>
              <a href="#" className="hover:text-gray-900 transition-colors">
                Contact Us
              </a>
            </li>
            <li className="flex items-center justify-center md:justify-start">
              <div className="w-1 h-1 bg-gray-400 rounded-full mr-3"></div>
              <a href="#" className="hover:text-gray-900 transition-colors">
                Technical Assistance
              </a>
            </li>
            <li className="flex items-center justify-center md:justify-start">
              <div className="w-1 h-1 bg-gray-400 rounded-full mr-3"></div>
              <a href="#" className="hover:text-gray-900 transition-colors">
                Write A Review
              </a>
            </li>
            <li className="flex items-center justify-center md:justify-start">
              <div className="w-1 h-1 bg-gray-400 rounded-full mr-3"></div>
              <a href="#" className="hover:text-gray-900 transition-colors">
                Help
              </a>
            </li>
          </ul>
        </div>
      </div>
      <br />
      <hr className="border-gray-200" />

      {/* Footer Bottom */}
      <div className="text-center text-gray-500 text-sm mt-8 transition-colors hover:text-gray-600">
        © {new Date().getFullYear()} Anthony. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;

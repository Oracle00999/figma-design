import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "../assets/logo.png";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("hero"); // Default to "Home"

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const handleLinkClick = (link) => {
    setActiveLink(link);
    setMenuOpen(false);
  };
  const isActive = (link) => activeLink === link;

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-sm z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo and Name */}
        <div className="flex items-center space-x-2">
          <img src={logo} alt="Logo" className="w-8 h-8 object-contain" />
          <span className="text-xl font-semibold text-[#001A49]">
            <a href="#hero" onClick={() => handleLinkClick("hero")}>
              SDK Enterprise
            </a>
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {[
            { id: "hero", label: "Home" },
            { id: "about", label: "About" },
            { id: "pricing", label: "Prices" },
            { id: "contact", label: "Contact" },
          ].map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => handleLinkClick(link.id)}
              className={`relative text-gray-700 transition pb-1 ${
                isActive(link.id)
                  ? "text-[#007DFC] font-medium"
                  : "hover:text-[#007DFC]"
              }`}
            >
              {link.label}
              {isActive(link.id) && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#007DFC]"></span>
              )}
            </a>
          ))}
          <button className="bg-[#007DFC] text-white px-4 py-2 rounded-lg hover:bg-[#0062c4] transition">
            Get Started
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700 hover:text-[#007DFC] transition"
          onClick={toggleMenu}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-sm">
          <div className="flex flex-col px-6 py-4 space-y-4">
            {[
              { id: "hero", label: "Home" },
              { id: "about", label: "About" },
              { id: "pricing", label: "Prices" },
              { id: "contact", label: "Contact" },
            ].map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => handleLinkClick(link.id)}
                className={`relative text-gray-700 transition py-2 ${
                  isActive(link.id)
                    ? "text-[#007DFC] font-medium"
                    : "hover:text-[#007DFC]"
                }`}
              >
                {link.label}
                {isActive(link.id) && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#007DFC]"></span>
                )}
              </a>
            ))}
            <button
              onClick={toggleMenu}
              className="bg-[#007DFC] text-white px-4 py-2 rounded-lg hover:bg-[#0062c4] transition"
            >
              Get Started
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

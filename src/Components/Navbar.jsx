import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import logo from "../assets/logo.png";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("hero");
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll effect for opacity
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle auto-active navlinks on scroll
  useEffect(() => {
    const handleScrollActive = () => {
      const sections = ["hero", "about", "pricing", "contact"];
      const scrollY = window.pageYOffset;

      sections.forEach((sectionId) => {
        const element = document.getElementById(sectionId);
        if (!element) return;

        const sectionHeight = element.offsetHeight;
        const sectionTop = element.offsetTop - 100;
        const sectionBottom = sectionTop + sectionHeight;

        if (scrollY >= sectionTop && scrollY < sectionBottom) {
          setActiveLink(sectionId);
        }
      });
    };

    // Initial check
    handleScrollActive();

    window.addEventListener("scroll", handleScrollActive);
    return () => window.removeEventListener("scroll", handleScrollActive);
  }, []);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const handleLinkClick = (link) => {
    setActiveLink(link);
    setMenuOpen(false);

    // Smooth scroll to section
    const element = document.getElementById(link);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  };

  const isActive = (link) => activeLink === link;

  const navLinks = [
    { id: "hero", label: "Home" },
    { id: "about", label: "About" },
    { id: "pricing", label: "Prices" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <nav
      className="fixed top-0 left-0 w-full bg-white shadow-sm z-50 transition-all duration-300"
      style={{
        opacity: isScrolled ? 0.95 : 1,
        backgroundColor: isScrolled ? "rgba(255, 255, 255, 0.95)" : "#ffffff",
        backdropFilter: isScrolled ? "blur(10px)" : "none",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo and Name */}
        <div
          className="flex items-center space-x-2 cursor-pointer"
          onClick={() => handleLinkClick("hero")}
        >
          <img src={logo} alt="Logo" className="w-8 h-8 object-contain" />
          <span className="text-xl font-semibold text-[#001A49]">
            SDK Enterprise
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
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
            </button>
          ))}
          <button
            className="bg-[#007DFC] text-white px-4 py-2 rounded-lg hover:bg-[#0062c4] transition"
            onClick={() => handleLinkClick("pricing")}
          >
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
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`relative text-gray-700 transition py-2 text-left ${
                  isActive(link.id)
                    ? "text-[#007DFC] font-medium"
                    : "hover:text-[#007DFC]"
                }`}
              >
                {link.label}
                {isActive(link.id) && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#007DFC]"></span>
                )}
              </button>
            ))}
            <button
              onClick={() => handleLinkClick("pricing")}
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

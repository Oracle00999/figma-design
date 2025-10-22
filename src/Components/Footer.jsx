import React from "react";
import { motion } from "framer-motion";
import { FaFacebookF, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import logo from "../assets/logo.png";

const Footer = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const logoVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.7,
        ease: "easeOut",
      },
    },
  };

  const socialIconVariants = {
    initial: { scale: 1 },
    hover: {
      scale: 1.2,
      backgroundColor: "#007DFC",
      color: "white",
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
  };

  const linkItemVariants = {
    initial: { x: 0 },
    hover: {
      x: 5,
      color: "#007DFC",
      transition: {
        duration: 0.2,
        ease: "easeOut",
      },
    },
  };

  const dotVariants = {
    initial: { scale: 1 },
    hover: {
      scale: 1.5,
      backgroundColor: "#007DFC",
      transition: {
        duration: 0.2,
        ease: "easeOut",
      },
    },
  };

  const copyrightVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  const hrVariants = {
    hidden: { scaleX: 0 },
    visible: {
      scaleX: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.footer
      className="bg-white text-gray-700 py-10 border-t border-gray-200"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={containerVariants}
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand Section */}
        <motion.div
          className="flex flex-col items-center md:items-start space-y-4"
          variants={itemVariants}
        >
          <motion.div
            className="flex items-center space-x-3 group cursor-pointer"
            variants={logoVariants}
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <img src={logo} alt="Logo" className="w-10 h-10 object-contain" />
            <span className="text-xl font-semibold text-gray-900">
              SDK Enterprise
            </span>
          </motion.div>

          {/* Social Icons */}
          <div className="flex space-x-4 mt-2">
            <motion.a
              href="#"
              className="text-gray-500 rounded-full border border-gray-300 p-2"
              aria-label="Facebook"
              variants={socialIconVariants}
              initial="initial"
              whileHover="hover"
            >
              <FaFacebookF size={18} />
            </motion.a>
            <motion.a
              href="#"
              className="text-gray-500 rounded-full border border-gray-300 p-2"
              aria-label="X"
              variants={socialIconVariants}
              initial="initial"
              whileHover="hover"
            >
              <FaXTwitter size={18} />
            </motion.a>
            <motion.a
              href="#"
              className="text-gray-500 rounded-full border border-gray-300 p-2"
              aria-label="LinkedIn"
              variants={socialIconVariants}
              initial="initial"
              whileHover="hover"
            >
              <FaLinkedinIn size={18} />
            </motion.a>
          </div>
        </motion.div>

        {/* Services Section */}
        <motion.div
          className="text-center md:text-left"
          variants={itemVariants}
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Services</h3>
          <ul className="space-y-3 text-gray-600">
            <motion.li
              className="flex items-center justify-center md:justify-start"
              variants={linkItemVariants}
              initial="initial"
              whileHover="hover"
            >
              <motion.div
                className="w-1 h-1 bg-gray-400 rounded-full mr-3"
                variants={dotVariants}
                initial="initial"
                whileHover="hover"
              ></motion.div>
              <a href="#" className="transition-colors">
                About
              </a>
            </motion.li>
            <motion.li
              className="flex items-center justify-center md:justify-start"
              variants={linkItemVariants}
              initial="initial"
              whileHover="hover"
            >
              <motion.div
                className="w-1 h-1 bg-gray-400 rounded-full mr-3"
                variants={dotVariants}
                initial="initial"
                whileHover="hover"
              ></motion.div>
              <a href="#" className="transition-colors">
                Services
              </a>
            </motion.li>
            <motion.li
              className="flex items-center justify-center md:justify-start"
              variants={linkItemVariants}
              initial="initial"
              whileHover="hover"
            >
              <motion.div
                className="w-1 h-1 bg-gray-400 rounded-full mr-3"
                variants={dotVariants}
                initial="initial"
                whileHover="hover"
              ></motion.div>
              <a href="#" className="transition-colors">
                Portfolio
              </a>
            </motion.li>
          </ul>
        </motion.div>

        {/* Community Section */}
        <motion.div
          className="text-center md:text-left"
          variants={itemVariants}
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Community
          </h3>
          <ul className="space-y-3 text-gray-600">
            <motion.li
              className="flex items-center justify-center md:justify-start"
              variants={linkItemVariants}
              initial="initial"
              whileHover="hover"
            >
              <motion.div
                className="w-1 h-1 bg-gray-400 rounded-full mr-3"
                variants={dotVariants}
                initial="initial"
                whileHover="hover"
              ></motion.div>
              <a href="#" className="transition-colors">
                Community
              </a>
            </motion.li>
            <motion.li
              className="flex items-center justify-center md:justify-start"
              variants={linkItemVariants}
              initial="initial"
              whileHover="hover"
            >
              <motion.div
                className="w-1 h-1 bg-gray-400 rounded-full mr-3"
                variants={dotVariants}
                initial="initial"
                whileHover="hover"
              ></motion.div>
              <a href="#" className="transition-colors">
                Blog
              </a>
            </motion.li>
            <motion.li
              className="flex items-center justify-center md:justify-start"
              variants={linkItemVariants}
              initial="initial"
              whileHover="hover"
            >
              <motion.div
                className="w-1 h-1 bg-gray-400 rounded-full mr-3"
                variants={dotVariants}
                initial="initial"
                whileHover="hover"
              ></motion.div>
              <a href="#" className="transition-colors">
                Forum
              </a>
            </motion.li>
          </ul>
        </motion.div>

        {/* Contact Section */}
        <motion.div
          className="text-center md:text-left"
          variants={itemVariants}
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact</h3>
          <ul className="space-y-3 text-gray-600">
            <motion.li
              className="flex items-center justify-center md:justify-start"
              variants={linkItemVariants}
              initial="initial"
              whileHover="hover"
            >
              <motion.div
                className="w-1 h-1 bg-gray-400 rounded-full mr-3"
                variants={dotVariants}
                initial="initial"
                whileHover="hover"
              ></motion.div>
              <a href="#" className="transition-colors">
                Contact Us
              </a>
            </motion.li>
            <motion.li
              className="flex items-center justify-center md:justify-start"
              variants={linkItemVariants}
              initial="initial"
              whileHover="hover"
            >
              <motion.div
                className="w-1 h-1 bg-gray-400 rounded-full mr-3"
                variants={dotVariants}
                initial="initial"
                whileHover="hover"
              ></motion.div>
              <a href="#" className="transition-colors">
                Technical Assistance
              </a>
            </motion.li>
            <motion.li
              className="flex items-center justify-center md:justify-start"
              variants={linkItemVariants}
              initial="initial"
              whileHover="hover"
            >
              <motion.div
                className="w-1 h-1 bg-gray-400 rounded-full mr-3"
                variants={dotVariants}
                initial="initial"
                whileHover="hover"
              ></motion.div>
              <a href="#" className="transition-colors">
                Write A Review
              </a>
            </motion.li>
            <motion.li
              className="flex items-center justify-center md:justify-start"
              variants={linkItemVariants}
              initial="initial"
              whileHover="hover"
            >
              <motion.div
                className="w-1 h-1 bg-gray-400 rounded-full mr-3"
                variants={dotVariants}
                initial="initial"
                whileHover="hover"
              ></motion.div>
              <a href="#" className="transition-colors">
                Help
              </a>
            </motion.li>
          </ul>
        </motion.div>
      </div>
      <br />
      <motion.hr
        className="border-gray-200"
        variants={hrVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      />

      {/* Footer Bottom */}
      <motion.div
        className="text-center text-gray-500 text-sm mt-8"
        variants={copyrightVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        whileHover={{ color: "#007DFC" }}
        transition={{ duration: 0.3 }}
      >
        © {new Date().getFullYear()} Anthony. All rights reserved.
      </motion.div>
    </motion.footer>
  );
};

export default Footer;

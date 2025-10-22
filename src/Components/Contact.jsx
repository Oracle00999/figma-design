import React from "react";
import { motion } from "framer-motion";

export default function Contact() {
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

  const circleVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 1,
        ease: "easeOut",
      },
    },
  };

  const formVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const inputVariants = {
    focus: {
      scale: 1.02,
      boxShadow: "0 0 0 3px rgba(0, 125, 252, 0.1)",
      transition: {
        duration: 0.2,
        ease: "easeOut",
      },
    },
  };

  const buttonVariants = {
    initial: { scale: 1 },
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.2,
        ease: "easeOut",
      },
    },
    tap: {
      scale: 0.95,
    },
  };

  const titleVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const checkboxVariants = {
    hover: {
      scale: 1.1,
      transition: {
        duration: 0.2,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      id="contact"
      className="relative bg-white py-24 px-6 overflow-hidden pb-[90px]"
    >
      {/* Left Side Half Circle - Raised up */}
      <motion.div
        className="absolute left-0 top-[10%] w-40 h-80 bg-[#007DFC]/10 rounded-r-full"
        variants={circleVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      ></motion.div>

      {/* Right Side Half Circle - Brought down */}
      <motion.div
        className="absolute right-0 bottom-[10%] w-40 h-80 bg-[#007DFC]/10 rounded-l-full"
        variants={circleVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      ></motion.div>

      {/* Contact Form */}
      <motion.div
        className="relative max-w-xl mx-auto bg-white border border-gray-200 shadow-md rounded-xl p-6"
        variants={formVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        <motion.div
          className="text-center mb-10"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h1
            className="text-3xl font-bold text-gray-900 mb-3"
            variants={titleVariants}
          >
            Contact Us For A{" "}
            <motion.span
              className="text-[#007DFC]"
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              Free Quote
            </motion.span>
          </motion.h1>
          <motion.p className="text-gray-600 text-base" variants={itemVariants}>
            It is a long established fact that a reader will be distracted.
          </motion.p>
        </motion.div>

        <motion.form
          className="space-y-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Name */}
          <motion.div variants={itemVariants}>
            <label
              className="block text-gray-700 font-medium mb-2 text-sm"
              htmlFor="name"
            >
              Full Name
            </label>
            <motion.input
              type="text"
              id="name"
              placeholder="Your name"
              className="w-full border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-[#007DFC]"
              whileFocus="focus"
              variants={inputVariants}
            />
          </motion.div>

          {/* Email */}
          <motion.div variants={itemVariants}>
            <label
              className="block text-gray-700 font-medium mb-2 text-sm"
              htmlFor="email"
            >
              Email
            </label>
            <motion.input
              type="email"
              id="email"
              placeholder="Your email"
              className="w-full border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-[#007DFC]"
              whileFocus="focus"
              variants={inputVariants}
            />
          </motion.div>

          {/* Message */}
          <motion.div variants={itemVariants}>
            <label
              className="block text-gray-700 font-medium mb-2 text-sm"
              htmlFor="message"
            >
              Your Message
            </label>
            <motion.textarea
              id="message"
              rows="4"
              placeholder="Your message"
              className="w-full border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-[#007DFC]"
              whileFocus="focus"
              variants={inputVariants}
            ></motion.textarea>
          </motion.div>

          {/* Checkbox + Button */}
          <motion.div
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2"
            variants={itemVariants}
          >
            <motion.label
              className="flex items-center text-gray-700 text-sm space-x-2"
              whileHover="hover"
              variants={checkboxVariants}
            >
              <motion.input
                type="checkbox"
                className="accent-[#007DFC] w-4 h-4"
                whileHover="hover"
                variants={checkboxVariants}
              />
              <span>
                I agree to the{" "}
                <a href="#" className="text-[#007DFC] cursor-pointer">
                  Terms & Conditions
                </a>
              </span>
            </motion.label>

            <motion.button
              type="button"
              className="bg-[#007DFC] text-white px-5 py-2.5 rounded-lg text-sm hover:bg-[#005bb5] transition"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              Send Message
            </motion.button>
          </motion.div>
        </motion.form>
      </motion.div>
    </section>
  );
}

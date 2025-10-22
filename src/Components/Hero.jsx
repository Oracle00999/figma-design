import React from "react";
import { motion } from "framer-motion";
import mainImg from "../assets/heroimg.png";
import small1 from "../assets/small1.png";
import small2 from "../assets/small2.png";
import small3 from "../assets/small3.png";
import small4 from "../assets/small4.png";
import TrustedCompanies from "./TrustedCompanies";

export default function Hero() {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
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

  const leftContentVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const rightContentVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const floatingVariants = {
    initial: { y: 0 },
    float: {
      y: [-10, 10, -10],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  const pulseVariants = {
    initial: { scale: 1 },
    pulse: {
      scale: [1, 1.05, 1],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  const buttonVariants = {
    initial: { scale: 1, boxShadow: "0 4px 6px -1px rgba(0, 125, 252, 0.1)" },
    hover: {
      scale: 1.05,
      boxShadow: "0 10px 25px rgba(0, 125, 252, 0.3)",
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
    tap: {
      scale: 0.98,
      boxShadow: "0 2px 4px rgba(0, 125, 252, 0.2)",
    },
  };

  const imageHoverVariants = {
    initial: {
      clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
      y: 0,
    },
    hover: {
      clipPath: "polygon(0 0, 100% 0, 90% 100%, 0 100%)",
      y: -10,
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
  };

  const inputVariants = {
    focus: {
      y: -2,
      boxShadow: "0 8px 20px rgba(0, 125, 252, 0.15)",
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
  };

  // Small image positions and rotations
  const smallImages = [
    { src: small4, position: "top-3 left-3", rotation: 12, delay: 0.5 },
    { src: small1, position: "top-2 right-3", rotation: -12, delay: 0.7 },
    { src: small2, position: "bottom-3 left-3", rotation: 6, delay: 0.9 },
    { src: small3, position: "bottom-3 right-3", rotation: -6, delay: 1.1 },
  ];

  return (
    <>
      <section id="hero" className="bg-white py-30">
        <motion.div
          className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 px-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={containerVariants}
        >
          {/* Left Content */}
          <motion.div
            className="md:w-1/2 text-center md:text-left space-y-6"
            variants={leftContentVariants}
          >
            <motion.h1
              className="text-4xl md:text-5xl font-bold text-[#001A49] leading-tight"
              variants={itemVariants}
            >
              The Ultimate Solution for{" "}
              <motion.span
                className="text-[#007DFC]"
                variants={pulseVariants}
                initial="initial"
                animate="pulse"
              >
                Managing your SaaS
              </motion.span>
            </motion.h1>

            <motion.p
              className="text-gray-700 max-w-md mx-auto md:mx-0"
              variants={itemVariants}
            >
              Get the latest updates, tips, and resources delivered straight to
              your inbox.
            </motion.p>

            {/* Email Subscription Form */}
            <motion.form
              className="flex justify-center md:justify-start"
              variants={itemVariants}
            >
              <div className="relative w-full max-w-md">
                <motion.input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#007DFC] pr-28"
                  whileFocus="focus"
                  variants={inputVariants}
                />
                <motion.button
                  type="submit"
                  className="absolute right-1 top-1/2 transform -translate-y-1/2 bg-[#007DFC] text-white px-5 py-1.5 rounded-lg font-medium"
                  variants={buttonVariants}
                  initial="initial"
                  whileHover="hover"
                  whileTap="tap"
                >
                  Subscribe
                </motion.button>
              </div>
            </motion.form>

            {/* Info Texts with Icons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-6 mt-3 justify-center md:justify-start text-gray-500 text-sm"
              variants={containerVariants}
            >
              <motion.div
                className="flex items-center gap-2"
                variants={itemVariants}
              >
                <motion.svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-[#007DFC]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 20,
                    delay: 0.8,
                  }}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </motion.svg>
                <p>No credit card needed</p>
              </motion.div>
              <motion.div
                className="flex items-center gap-2"
                variants={itemVariants}
              >
                <motion.svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-[#007DFC]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 20,
                    delay: 1,
                  }}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </motion.svg>
                <p>Instant access</p>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            className="md:w-1/2 relative flex justify-center h-[350px] mt-7 md:mt-0"
            variants={rightContentVariants}
          >
            {/* Main Image */}
            <motion.img
              src={mainImg}
              alt="Main Hero"
              className="rounded-lg shadow-lg w-full max-w-md h-auto object-contain rounded-tl-3xl rounded-bl-3xl bg-[#E6F2FF]"
              variants={imageHoverVariants}
              initial="initial"
              whileHover="hover"
            />

            {/* Small Images */}
            {smallImages.map((image, index) => (
              <motion.img
                key={index}
                src={image.src}
                alt={`Decoration ${index + 1}`}
                className={`absolute w-17 h-17 rounded-full shadow-md ${image.position}`}
                style={{ rotate: image.rotation }}
                variants={floatingVariants}
                initial="initial"
                animate="float"
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: image.delay,
                }}
              />
            ))}
          </motion.div>
        </motion.div>

        {/* Trusted By Section */}
        <TrustedCompanies />
      </section>
    </>
  );
}

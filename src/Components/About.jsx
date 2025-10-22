import React from "react";
import { motion } from "framer-motion";
import first from "../assets/first.png";
import second from "../assets/second.png";
import third from "../assets/third.png";
import aboutImg from "../assets/about-img.png";
import aboutImg1 from "../assets/about-img1.jpg";

export default function About() {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.7,
        ease: "easeOut",
      },
    },
  };

  const imageVariants = {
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

  const textVariants = {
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

  const hoverCardVariants = {
    initial: { y: 0 },
    hover: {
      y: -10,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 25,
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

  const linkVariants = {
    hover: {
      x: 5,
      transition: {
        duration: 0.2,
        ease: "easeOut",
      },
    },
  };

  return (
    <>
      <section id="about" className="relative bg-white ">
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
          className="absolute right-0 top-[100%] bottom-[0%] w-40 h-80 bg-[#007DFC]/10 rounded-l-full"
          variants={circleVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        ></motion.div>

        {/* Content */}
        <motion.div
          className="relative max-w-6xl mx-auto px-6 py-15 text-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {/* Heading */}
          <motion.h1
            className="text-3xl md:text-4xl font-bold text-[#001A49] mb-4"
            variants={itemVariants}
          >
            This Is{" "}
            <motion.span
              className="text-[#007DFC]"
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              What
            </motion.span>{" "}
            We Are About
          </motion.h1>
          <motion.p
            className="text-gray-700 max-w-2xl mx-auto mb-12"
            variants={itemVariants}
          >
            We are passionate about crafting modern digital experiences that
            help brands grow and connect with their audience.
          </motion.p>

          {/* Feature Boxes */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10"
            variants={containerVariants}
          >
            {/* Mission */}
            <motion.div
              className="relative bg-white border border-gray-300 rounded-lg shadow-md p-6 pt-12 text-center"
              variants={cardVariants}
              whileHover="hover"
              initial="initial"
              variants={hoverCardVariants}
            >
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
              <motion.a
                href="#"
                className="text-[#007DFC] font-medium hover:underline text-sm"
                variants={linkVariants}
                whileHover="hover"
              >
                Learn More →
              </motion.a>
            </motion.div>

            {/* Vision */}
            <motion.div
              className="relative bg-white border border-gray-300 rounded-lg shadow-md p-6 pt-12 text-center"
              variants={cardVariants}
              whileHover="hover"
              initial="initial"
              variants={hoverCardVariants}
            >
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
              <motion.a
                href="#"
                className="text-[#007DFC] font-medium hover:underline text-sm"
                variants={linkVariants}
                whileHover="hover"
              >
                Learn More →
              </motion.a>
            </motion.div>

            {/* Values */}
            <motion.div
              className="relative bg-white border border-gray-300 rounded-lg shadow-md p-6 pt-12 text-center"
              variants={cardVariants}
              whileHover="hover"
              initial="initial"
              variants={hoverCardVariants}
            >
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
              <motion.a
                href="#"
                className="text-[#007DFC] font-medium hover:underline text-sm"
                variants={linkVariants}
                whileHover="hover"
              >
                Learn More →
              </motion.a>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Second Section (Image Right) */}
      <section className="bg-[#ffffff] py-8">
        <motion.div
          className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 px-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={containerVariants}
        >
          {/* Left Text */}
          <motion.div className="md:w-1/2 space-y-5" variants={textVariants}>
            <motion.h1
              className="text-3xl md:text-4xl font-bold text-[#001A49]"
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: -30 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Building{" "}
              <motion.span
                className="text-[#007DFC]"
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                Solutions
              </motion.span>{" "}
              That Inspire Growth
            </motion.h1>
            <motion.p className="text-gray-700" variants={itemVariants}>
              Our team is dedicated to delivering scalable and creative
              solutions that transform your vision into reality. We blend design
              thinking with cutting-edge technologies to create products people
              love.
            </motion.p>
            <motion.div className="flex gap-4" variants={containerVariants}>
              <motion.a
                href="#"
                className="bg-[#007DFC] text-white px-5 py-2 rounded-lg font-medium hover:bg-[#005FCC] transition"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
              >
                Get Started
              </motion.a>
              <motion.a
                href="#"
                className="border border-[#007DFC] text-[#007DFC] px-5 py-2 rounded-lg font-medium hover:bg-[#007DFC] hover:text-white transition"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
              >
                Learn More
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Image with Curved Border */}
          <motion.div className="md:w-1/2 relative" variants={imageVariants}>
            <img
              src={aboutImg}
              alt="About"
              className="rounded-lg shadow-md object-cover w-full h-auto"
            />
            <motion.div
              className="absolute left-0 top-0 bottom-0 w-2 bg-[#007DFC] rounded-tl-full rounded-bl-full"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 }}
            ></motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Third Section (Image Left, Text Right) */}
      <section className="bg-white py-10">
        <motion.div
          className="max-w-6xl mx-auto flex flex-col md:flex-row-reverse md:flex-row items-center gap-12 px-6 mb-15"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={containerVariants}
        >
          {/* Right Text */}
          <motion.div className="md:w-1/2 space-y-5" variants={textVariants}>
            <motion.h1
              className="text-3xl md:text-4xl font-bold text-[#001A49]"
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: 30 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Together We{" "}
              <motion.span
                className="text-[#007DFC]"
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                Create
              </motion.span>{" "}
              Impact
            </motion.h1>
            <motion.p className="text-gray-700" variants={itemVariants}>
              Collaboration is at the heart of everything we do. We work closely
              with our partners and clients to design and build solutions that
              make a lasting difference in their industries.
            </motion.p>
            <motion.div className="flex gap-4" variants={containerVariants}>
              <motion.a
                href="#"
                className="bg-[#007DFC] text-white px-5 py-2 rounded-lg font-medium hover:bg-[#005FCC] transition"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
              >
                Get Started
              </motion.a>
              <motion.a
                href="#"
                className="border border-[#007DFC] text-[#007DFC] px-5 py-2 rounded-lg font-medium hover:bg-[#007DFC] hover:text-white transition"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
              >
                Learn More
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Left Image */}
          <motion.div
            className="md:w-1/2 relative order-1 md:order-none"
            variants={imageVariants}
          >
            <img
              src={aboutImg1}
              alt="Teamwork"
              className="rounded-lg shadow-md object-cover w-full h-auto"
            />
            <motion.div
              className="absolute right-0 top-0 bottom-0 w-2 bg-[#007DFC] rounded-tr-full rounded-br-full"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 }}
            ></motion.div>
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}

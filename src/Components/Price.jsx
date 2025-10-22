import React from "react";
import { motion } from "framer-motion";

export default function Pricing() {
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
    hidden: { opacity: 0, y: 50, scale: 0.9 },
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

  const hoverCardVariants = {
    initial: { y: 0 },
    hover: {
      y: -10,
      scale: 1.02,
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

  const backgroundVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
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

  const listItemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="pricing" className="relative bg-white overflow-hidden">
      {/* Background split */}
      <motion.div
        className="absolute inset-0"
        variants={backgroundVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* Top blue half */}
        <div className="h-1/2 bg-[#007DFC]" />
        {/* Bottom white half */}
        <div className="h-1/2 bg-white" />
      </motion.div>

      {/* Content */}
      <div id="pricing" className="relative max-w-6xl mx-auto px-6 py-25 z-10">
        {/* Heading */}
        <motion.div
          className="text-center mb-40"
          variants={titleVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h1 className="text-3xl md:text-4xl font-bold text-white drop-shadow-md">
            Transparent Pricing Plans
          </h1>
        </motion.div>

        {/* Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 -mt-24"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {/* Standard */}
          <motion.div
            className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 text-center h-[550px] flex flex-col"
            variants={cardVariants}
            whileHover="hover"
            initial="initial"
            variants={hoverCardVariants}
          >
            <h2 className="text-xl font-semibold text-gray-800 mb-6">
              Standard
            </h2>
            <p className="text-4xl font-bold text-gray mb-9">
              $19 <span className="text-gray-400">/mo</span>
            </p>
            <p className="text-sm text-gray-500 mb-6">WHAT'S INCLUDED</p>
            <ul className="space-y-3 text-gray-700 mb-8 flex-grow whitespace-pre-line">
              <motion.li variants={listItemVariants}>Basic Support</motion.li>
              <motion.li variants={listItemVariants}>10 Projects</motion.li>
              <motion.li variants={listItemVariants}>
                Community Access
              </motion.li>
              <motion.li variants={listItemVariants}>Email Reports</motion.li>
            </ul>
            <motion.button
              className="bg-[#007DFC] text-white px-2.5 py-2.5 rounded-lg hover:bg-[#00306d] transition w-full"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              Get Started
            </motion.button>
          </motion.div>

          {/* Pro */}
          <motion.div
            className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 text-center h-full flex flex-col"
            variants={cardVariants}
            whileHover="hover"
            initial="initial"
            variants={hoverCardVariants}
          >
            <h2 className="text-xl font-semibold text-gray-800 mb-6">Pro</h2>
            <p className="text-4xl font-bold text-gray mb-9">
              $99 <span className="text-gray-400">/mo</span>
            </p>
            <p className="text-sm text-gray-500 mb-6">WHAT'S INCLUDED</p>
            <ul className="space-y-3 text-gray-700 mb-8 flex-grow whitespace-pre-line">
              <motion.li variants={listItemVariants}>
                Priority Support
              </motion.li>
              <motion.li variants={listItemVariants}>50 Projects</motion.li>
              <motion.li variants={listItemVariants}>
                Advanced Analytics
              </motion.li>
              <motion.li variants={listItemVariants}>
                Team Collaboration
              </motion.li>
            </ul>
            <motion.button
              className="bg-[#007DFC] text-white px-6 py-2.5 rounded-lg hover:bg-[#00306d] transition w-full"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              Get Started
            </motion.button>
          </motion.div>

          {/* Enterprise */}
          <motion.div
            className="bg-[#001A49] text-white rounded-2xl shadow-lg p-8 text-center hover:-translate-y-2 transition h-full flex flex-col"
            variants={cardVariants}
            whileHover="hover"
            initial="initial"
            variants={hoverCardVariants}
          >
            <h2 className="text-xl font-semibold mb-6">Enterprise</h2>
            <p className="text-4xl font-bold mb-9">
              $199 <span className="text-gray-400">/mo</span>
            </p>
            <p className="text-sm text-gray-300 mb-6">WHAT'S INCLUDED</p>
            <ul className="space-y-3 mb-8 text-gray-200 flex-grow">
              <motion.li variants={listItemVariants}>
                Dedicated Support
              </motion.li>
              <motion.li variants={listItemVariants}>
                Unlimited Projects
              </motion.li>
              <motion.li variants={listItemVariants}>
                Custom Integrations
              </motion.li>
              <motion.li variants={listItemVariants}>
                SLA & Uptime Guarantee
              </motion.li>
            </ul>
            <motion.button
              className="bg-[#FFFFFF] text-[#001A49] px-6 py-2.5 rounded-lg hover:bg-[#3399ff] transition w-full"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              Get Started
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

import React from "react";
import { motion } from "framer-motion";

export default function TrustedCompanies() {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 30,
      scale: 0.8,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  const logoVariants = {
    hidden: {
      opacity: 0,
      scale: 0,
      rotate: -180,
    },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: {
        duration: 0.8,
        ease: "backOut",
      },
    },
  };

  const cardHoverVariants = {
    initial: {
      y: 0,
      boxShadow:
        "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
    },
    hover: {
      y: -8,
      scale: 1.05,
      boxShadow:
        "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 25,
      },
    },
    tap: {
      scale: 0.95,
      y: -2,
    },
  };

  const iconHoverVariants = {
    hover: {
      scale: 1.2,
      rotate: 360,
      transition: {
        duration: 0.6,
        ease: "easeInOut",
      },
    },
  };

  const textHoverVariants = {
    hover: {
      color: "#007DFC",
      transition: {
        duration: 0.3,
      },
    },
  };

  // Company data
  const companies = [
    {
      name: "Google",
      color: "#4285F4",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
        >
          <path
            d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"
            fill="#4285F4"
          />
        </svg>
      ),
    },
    {
      name: "Amazon",
      color: "#FF9900",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
        >
          <path
            d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"
            fill="#FF9900"
          />
        </svg>
      ),
    },
    {
      name: "Microsoft",
      color: "#00A4EF",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
        >
          <path
            d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"
            fill="#00A4EF"
          />
        </svg>
      ),
    },
    {
      name: "Apple",
      color: "#A2AAAD",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
        >
          <path
            d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"
            fill="#A2AAAD"
          />
        </svg>
      ),
    },
  ];

  return (
    <section className="bg-white py-16 w-full">
      <div className="max-w-full mx-auto px-6 text-center">
        {/* Description */}
        <motion.p
          className="text-gray-700 text-lg mb-10"
          variants={textVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          Trusted by leading companies worldwide
        </motion.p>

        {/* Company Logos */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {companies.map((company, index) => (
            <motion.div
              key={company.name}
              className="flex flex-col items-center px-6 py-4 border border-gray-300 rounded-lg cursor-pointer w-36 bg-white"
              variants={itemVariants}
              initial="initial"
              whileHover="hover"
              whileTap="tap"
              custom={index}
              variants={cardHoverVariants}
            >
              <motion.div
                className="w-10 h-10 mb-2"
                variants={iconHoverVariants}
                whileHover="hover"
              >
                {company.icon}
              </motion.div>
              <motion.p
                className="text-gray-800 font-medium"
                variants={textHoverVariants}
                whileHover="hover"
              >
                {company.name}
              </motion.p>
            </motion.div>
          ))}
        </motion.div>

        {/* Optional: Animated background elements */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          {/* Animated dots pattern */}
          <motion.div
            className="absolute top-10 left-10 w-2 h-2 bg-blue-100 rounded-full"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: 0,
            }}
          />
          <motion.div
            className="absolute bottom-10 right-10 w-2 h-2 bg-blue-100 rounded-full"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: 1.5,
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}

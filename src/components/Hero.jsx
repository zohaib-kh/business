import React from "react";
import { motion } from "framer-motion";
import bgImage from "../assets/4791.jpg"; // ✅ Add your image path here

export default function Hero() {
  return (
    <motion.section
      id="home"
      className="relative min-h-screen flex flex-col justify-center px-6 md:px-20 bg-cover bg-center text-white"
      style={{ backgroundImage: `url(${bgImage})` }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      {/* Dark overlay for background */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl">
        {/* Main Heading - Centered */}
        <motion.h1
          className="text-4xl md:text-6xl font-extrabold mb-16 leading-tight drop-shadow-lg text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Welcome to <span className="text-yellow-300">Swati Group</span>
        </motion.h1>

        {/* Paragraph + Button - Centered */}
        <div className="flex flex-col items-center text-center">
          <motion.p
            className="text-base md:text-lg max-w-xl mb-6 opacity-90"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            We help businesses grow with modern solutions and responsive design.
          </motion.p>

        </div>

        {/* About Us - Lighter Shading + Smaller Text */}
        <motion.div
          className="mt-16 relative w-full md:w-1/2 -ml-6"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {/* Softer shading */}
          <div className="absolute inset-0 bg-black/20 rounded-2xl blur-lg -z-10" />

          {/* Actual Content */}
          <div className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl shadow-lg text-white">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">
              About <span className="text-yellow-300">Us</span>
            </h2>
            <p className="text-sm md:text-base leading-relaxed opacity-80">
              Since 1991, we have grown from Computer Data Management into a
              global group serving energy, security, IT, investments,
              construction, and real estate. Our focus is renewable energy,
              electrical transmission, and grid infrastructure — with
              contributions to projects like Burj Khalifa, Gwadar–Jacobabad
              Railway, and over 90% of Pakistan’s wind power installations.
              With offices in Pakistan, UAE, Singapore, Turkey, and Hong Kong,
              we deliver global expertise with local impact. Partnering with
              PowerChina, CCeCC-CRCC, Goldwind, GE, Siemens Gamesa, and Vertiv,
              we aim to power sustainable growth and exceed customer
              expectations worldwide.
            </p>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}

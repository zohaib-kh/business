// src/pages/SwatiiCorporation.jsx
import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Banner from "../assets/swatii-corporation-banner.png"; // ✅ Ensure this exists

const SwatiiCorporation = () => {
  return (
    <div className="w-full min-h-screen bg-gray-50 flex flex-col">
      {/* Top Banner */}
      <div
        className="h-[60vh] bg-cover bg-center relative"
        style={{ backgroundImage: `url(${Banner})` }}
      >
        <div className="absolute inset-0 bg-blue-900/60 flex items-center justify-center">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-bold text-white text-center"
          >
            Swatii Corporation
          </motion.h1>
        </div>
      </div>

      {/* Intro Section */}
      <div className="flex-1 py-12 px-6 md:px-12 bg-white">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-lg md:text-xl text-gray-700 max-w-4xl mx-auto text-center"
        >
          Swati Corporation is committed to empowering businesses through
          innovative solutions, sustainable investments, and operational
          excellence across diverse industries.
        </motion.p>

        {/* Services / Focus Areas */}
        <div className="grid md:grid-cols-3 gap-8 mt-16 max-w-6xl mx-auto">
          {[
            "Business Consulting",
            "Financial Advisory",
            "Strategic Investments",
            "Technology Solutions",
            "Logistics & Operations",
            "Corporate Training",
          ].map((service, index) => (
            <motion.div
              key={service}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
              className="p-6 bg-white border border-blue-100 rounded-xl shadow hover:shadow-md hover:scale-[1.02] transition-all text-center"
            >
              <h3 className="text-xl font-semibold text-blue-900">
                {service}
              </h3>
            </motion.div>
          ))}
        </div>

        {/* Visit Website Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-12 text-center"
        >
          <a
            href="https://swaticorporation.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-blue-900 hover:bg-blue-800 text-white font-semibold px-8 py-3 rounded-full shadow-md transition text-lg"
          >
            Visit Website <ArrowRight size={22} />
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default SwatiiCorporation;

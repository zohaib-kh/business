// src/pages/SwatiiTech.jsx
import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Banner from "../assets/swatii-tech-banner.jpg"; // ✅ Replace with Swati Group style banner if available

const SwatiiTech = () => {
  return (
    <div className="w-full min-h-screen bg-gray-50 flex flex-col">
      {/* Top Banner Section */}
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
            Swati Technologies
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
          Swatii Tech is a forward-thinking software company delivering
          innovative solutions in web development, mobile apps, AI, cybersecurity,
          blockchain, and digital transformation.
        </motion.p>

        {/* Services */}
        <div className="grid md:grid-cols-3 gap-8 mt-16 max-w-6xl mx-auto">
          {[
            "Web & Mobile Development",
            "AI & Machine Learning",
            "Cybersecurity Solutions",
            "UI/UX Design",
            "Blockchain Development",
            "Cloud & DevOps Services",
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

        {/* Tools & Technologies Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.6 }}
          className="mt-20 max-w-6xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6">
            Tools & Technologies We Use
          </h2>
          <p className="text-gray-600 mb-10 text-lg max-w-3xl mx-auto">
            At Swatii Tech, we leverage modern technologies and tools to build reliable, scalable, and intelligent solutions across domains.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {[
              "React",
              "Tailwind CSS",
              "Node.js",
              "Express.js",
              "MongoDB",
              "P",
              "Angular",
              "Flutter",
              "TensorFlow",
              "OpenAI API",
              "GitHub Actions",
              "Next.js",
            ].map((tool, index) => (
              <motion.div
                key={tool}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 + index * 0.05 }}
                className="bg-white border border-blue-100 rounded-lg py-4 px-6 shadow text-blue-900 font-medium hover:shadow-md hover:scale-[1.02] transition text-center"
              >
                {tool}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Visit Website Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8 }}
          className="mt-12 text-center"
        >
          <a
            href="http://www.swatitech.com/"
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

export default SwatiiTech;

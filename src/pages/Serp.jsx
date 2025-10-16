// src/pages/Serp.jsx
import React from "react";
import { motion } from "framer-motion";
import { Search, BarChart2, Settings } from "lucide-react";
import Banner from "../assets/erp.webp"; // ✅ Your uploaded banner

export default function serp() {
  const features = [
    {
      title: "Real-Time Keyword Tracking",
      desc: "Monitor your website keywords and rankings in real-time to make data-driven decisions.",
    },
    {
      title: "Competitor Insights",
      desc: "Analyze competitor strategies, discover gaps, and identify opportunities to improve your SEO.",
    },
    {
      title: "SEO Recommendations",
      desc: "Get actionable suggestions to optimize your website content and improve rankings.",
    },
    {
      title: "Custom Reports",
      desc: "Generate detailed, easy-to-read reports for stakeholders and clients.",
    },
  ];

  const steps = [
    {
      icon: <Search size={36} className="text-sky-700" />,
      title: "Track Keywords",
      desc: "Monitor your target keywords and SERP positions in real-time.",
    },
    {
      icon: <BarChart2 size={36} className="text-sky-700" />,
      title: "Analyze Data",
      desc: "Visualize competitor insights and performance metrics effortlessly.",
    },
    {
      icon: <Settings size={36} className="text-sky-700" />,
      title: "Optimize Strategy",
      desc: "Get AI-driven recommendations to improve your SEO strategy.",
    },
  ];

  return (
    <div className="w-full min-h-screen bg-slate-50 flex flex-col">
      {/* Banner Section */}
      <div
        className="h-[60vh] bg-cover bg-center relative"
        style={{ backgroundImage: `url(${Banner})` }}
      >
        <div className="absolute inset-0 bg-sky-900/60 flex items-center justify-center">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-bold text-white text-center"
          >
            ERP
          </motion.h1>
        </div>
      </div>

      {/* Intro Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto px-6 py-16 text-center"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-sky-800 mb-6">
          Boost Your Search Engine Rankings
        </h2>
        <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
          SERP is an AI-integrated Search Engine Ranking Platform that helps businesses track, optimize,
          and improve their SEO performance with real-time insights and actionable recommendations.
        </p>
      </motion.div>

      {/* Features Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-8"
      >
        {features.map((feature, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.03 }}
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition"
          >
            <h3 className="text-xl font-bold text-sky-800 mb-3">{feature.title}</h3>
            <p className="text-gray-600">{feature.desc}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* How It Works Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative max-w-6xl mx-auto px-6 py-16 text-center"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-sky-50 via-white to-sky-50 rounded-3xl -z-10" />
        <h2 className="text-3xl md:text-4xl font-bold text-sky-800 mb-12 relative z-10">
          How It Works
        </h2>
        <div className="grid md:grid-cols-3 gap-8 relative z-10">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.03 }}
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition text-center"
            >
              <div className="mb-4 flex justify-center">{step.icon}</div>
              <h3 className="text-xl font-semibold text-sky-800 mb-3">{step.title}</h3>
              <p className="text-gray-600">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center py-16"
      >
        <a
          href="http://www.swatitech.com/serp"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-sky-700 hover:bg-sky-800 text-white font-semibold px-8 py-4 rounded-full shadow-xl transition-all text-lg"
        >
          Request Demo
        </a>
      </motion.div>
    </div>
  );
}

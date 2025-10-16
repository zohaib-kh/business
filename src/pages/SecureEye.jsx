// src/pages/SecureEye.jsx
import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Activity, FileSearch, Eye, AlertTriangle, BarChart2 } from "lucide-react";
import Banner from "../assets/secureeye.webp"; // ✅ Make sure this image exists

const SecureEye = () => {
  const features = [
    {
      icon: <ShieldCheck className="text-blue-900" size={28} />,
      title: "Realtime Threat Detection",
      desc: "AI-powered monitoring detects threats instantly to keep your environment secure.",
    },
    {
      icon: <Activity className="text-blue-900" size={28} />,
      title: "Automated Scans & Reports",
      desc: "Regular automated scanning ensures compliance and generates detailed reports.",
    },
    {
      icon: <FileSearch className="text-blue-900" size={28} />,
      title: "SIEM Integrations",
      desc: "Seamlessly integrate with your existing Security Information & Event Management system.",
    },
  ];

  const steps = [
    {
      icon: <Eye size={36} className="text-blue-900" />,
      title: "Monitor",
      desc: "Continuously watch your network and systems using AI-driven cameras and sensors.",
    },
    {
      icon: <AlertTriangle size={36} className="text-blue-900" />,
      title: "Detect",
      desc: "Receive instant alerts for any suspicious activity or anomalies in your system.",
    },
    {
      icon: <BarChart2 size={36} className="text-blue-900" />,
      title: "Analyze & Report",
      desc: "Generate actionable insights and reports to improve your security posture.",
    },
  ];

  return (
    <div className="w-full min-h-screen bg-gray-50 flex flex-col">
      {/* Banner Section */}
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
            SecureEye
          </motion.h1>
        </div>
      </div>

      {/* Intro Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="max-w-4xl mx-auto px-6 py-16 text-center"
      >
        <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
          SecureEye uses AI and ML to monitor operations, detect threats, and enhance transaction verification. 
          Integrated with SERP, it ensures security while providing actionable insights in real-time.
        </p>
      </motion.div>

      {/* Features Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="max-w-6xl mx-auto px-6 pb-16 grid md:grid-cols-3 gap-8"
      >
        {features.map((feature, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center bg-white border border-blue-100 rounded-xl p-8 shadow hover:shadow-md transition text-center"
          >
            <div className="mb-4">{feature.icon}</div>
            <h3 className="text-xl font-semibold text-blue-900 mb-3">{feature.title}</h3>
            <p className="text-gray-600">{feature.desc}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* How It Works Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="relative max-w-6xl mx-auto px-6 py-16 text-center"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-12">
          How It Works
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.3 }}
              className="bg-white border border-blue-100 p-8 rounded-xl shadow hover:shadow-md transition text-center"
            >
              <div className="mb-4 flex justify-center">{step.icon}</div>
              <h3 className="text-xl font-semibold text-blue-900 mb-3">{step.title}</h3>
              <p className="text-gray-600">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="text-center py-16"
      >
        <a
          href="http://www.swatitech.com/secureeye"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-blue-900 hover:bg-blue-800 text-white font-semibold px-8 py-4 rounded-full shadow-lg transition-all text-lg"
        >
          Visit Product <ArrowRight size={20} />
        </a>
      </motion.div>
    </div>
  );
};

export default SecureEye;

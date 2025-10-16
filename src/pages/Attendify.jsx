import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, CalendarCheck, BarChart2, Settings } from "lucide-react";

export default function Attendify() {
  const features = [
    {
      title: "Simplified Registration",
      desc: "Quickly register students, staff, or employees with minimal effort.",
    },
    {
      title: "QR Check-In & Badge Printing",
      desc: "Effortless check-in with QR codes and printable attendance badges.",
    },
    {
      title: "Engagement Analytics",
      desc: "Track attendance trends and engagement metrics with detailed reports.",
    },
    {
      title: "Integration with SERP",
      desc: "Sync attendance data with SERP for KPI analysis or use independently.",
    },
  ];

  const steps = [
    {
      icon: <CalendarCheck size={36} className="text-blue-800" />,
      title: "Mark Attendance",
      desc: "Easy QR check-in or manual marking for students and staff.",
    },
    {
      icon: <BarChart2 size={36} className="text-blue-800" />,
      title: "Analyze Data",
      desc: "View attendance trends and engagement analytics instantly.",
    },
    {
      icon: <Settings size={36} className="text-blue-800" />,
      title: "Optimize Scheduling",
      desc: "Use insights to improve attendance tracking and operational efficiency.",
    },
  ];

  return (
    <motion.main
      className="min-h-screen bg-white text-gray-800 font-sans"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Section */}
      <div className="w-full h-80 md:h-96 bg-blue-800 rounded-b-3xl flex items-center justify-center shadow-md">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-white text-4xl md:text-6xl font-extrabold text-center"
        >
          Attendify
        </motion.h1>
      </div>

      {/* Intro Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto px-6 py-16 text-center"
      >
        <p className="text-gray-700 text-lg md:text-xl leading-relaxed mb-12">
          Attendify is an AI-driven attendance system for schools and institutions. 
          Track hours worked, monitor attendance, and integrate with SERP or use independently.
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
            whileHover={{ scale: 1.02 }}
            className="bg-white border rounded-2xl shadow-sm p-6 hover:shadow-md transition text-left"
          >
            <h3 className="text-xl font-bold text-blue-800 mb-2">{feature.title}</h3>
            <p className="text-gray-600">{feature.desc}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* How It Works Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto px-6 py-16 text-center"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-blue-800 mb-12">
          How It Works
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.02 }}
              className="bg-white border rounded-2xl p-6 shadow-sm hover:shadow-md transition text-center"
            >
              <div className="mb-4 flex justify-center">{step.icon}</div>
              <h3 className="text-xl font-bold text-blue-800 mb-2">{step.title}</h3>
              <p className="text-gray-600">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* CTA Section */}
      <motion.div className="text-center py-16">
        <motion.a
          href="http://www.swatitech.com/attendify"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center gap-3 bg-blue-800 hover:bg-blue-900 text-white font-semibold px-8 py-4 rounded-2xl shadow transition-all text-lg"
        >
          Visit Product <ArrowRight size={20} />
        </motion.a>
      </motion.div>
    </motion.main>
  );
}

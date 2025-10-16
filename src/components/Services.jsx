// src/components/Services.jsx
import React from "react";
import { motion } from "framer-motion";
import { Wind, Building2, ShieldCheck, Globe } from "lucide-react";

const services = [
  {
    title: "Renewable Energy",
    desc: "Powering Pakistan with over 90% of wind energy installations and leading solar projects for a sustainable future.",
    icon: <Wind className="w-10 h-10 text-white" />,
    bg: "bg-sky-600",
    gradient: "from-sky-500 to-sky-700",
  },
  {
    title: "Infrastructure & Mega Projects",
    desc: "Delivering world-class infrastructure, including iconic projects like the Gwadar-Jacobabad Railway and global landmarks.",
    icon: <Building2 className="w-10 h-10 text-white" />,
    bg: "bg-green-600",
    gradient: "from-green-500 to-green-700",
  },
  {
    title: "IT & Security Solutions",
    desc: "Providing secure IT infrastructure, surveillance systems, and data center solutions for enterprises worldwide.",
    icon: <ShieldCheck className="w-10 h-10 text-white" />,
    bg: "bg-purple-600",
    gradient: "from-purple-500 to-purple-700",
  },
  {
    title: "Global Investments & Real Estate",
    desc: "Developing high-value residential, commercial, and industrial projects across Pakistan, UAE, Turkey, and beyond.",
    icon: <Globe className="w-10 h-10 text-white" />,
    bg: "bg-amber-500",
    gradient: "from-amber-400 to-amber-600",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-gray-50">
      {/* Section Title */}
      <motion.h2
        className="text-4xl md:text-5xl font-extrabold text-center text-blue-900 mb-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Our Core Expertise
      </motion.h2>

      {/* Services Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 max-w-6xl mx-auto px-6">
        {services.map((service, index) => (
          <motion.div
            key={index}
            className="p-8 bg-white rounded-3xl shadow-lg cursor-pointer overflow-hidden relative z-0"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            viewport={{ once: true }}
          >
            {/* Hover Gradient Overlay */}
            <motion.div
              className={`absolute inset-0 rounded-3xl opacity-0 z-0 bg-gradient-to-br ${service.gradient}`}
              whileHover={{ opacity: 0.15 }}
              transition={{ duration: 0.3 }}
            />

            {/* Icon */}
            <motion.div
              className={`flex items-center justify-center w-16 h-16 rounded-full mx-auto mb-6 relative z-10 ${service.bg}`}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {service.icon}
            </motion.div>

            {/* Title */}
            <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 relative z-10">
              {service.title}
            </h3>

            {/* Description */}
            <p className="text-gray-600 text-sm md:text-base leading-relaxed relative z-10">
              {service.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Services;

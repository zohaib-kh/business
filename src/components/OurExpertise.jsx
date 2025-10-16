// src/components/OurExpertise.jsx
import React from "react";
import { motion } from "framer-motion";
import { Code, Palette, Megaphone, Database } from "lucide-react";

const services = [
  {
    title: "Web Development",
    desc: "We build scalable, fast, and secure web apps tailored to your business.",
    icon: <Code className="h-10 w-10 text-white" />,
    bg: "bg-sky-600",
  },
  {
    title: "UI/UX Design",
    desc: "Crafting intuitive, beautiful designs that boost user engagement.",
    icon: <Palette className="h-10 w-10 text-white" />,
    bg: "bg-pink-500",
  },
  {
    title: "Marketing & Branding",
    desc: "Grow your audience and build trust with data-driven strategies.",
    icon: <Megaphone className="h-10 w-10 text-white" />,
    bg: "bg-green-500",
  },
  {
    title: "Cloud & Data",
    desc: "Optimize your workflows with cloud-native and data solutions.",
    icon: <Database className="h-10 w-10 text-white" />,
    bg: "bg-purple-500",
  },
];

export default function OurExpertise() {
  return (
    <section className="bg-white py-24" id="our-expertise">
      {/* Section Title */}
      <motion.h2
        className="text-4xl md:text-5xl font-extrabold text-center text-blue-900 mb-16"
        initial={{ opacity: 0, y: -20 }}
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
            className="p-8 bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all text-center cursor-pointer"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            viewport={{ once: true }}
          >
            <div className={`flex items-center justify-center w-16 h-16 rounded-full mb-6 mx-auto ${service.bg}`}>
              {service.icon}
            </div>
            <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-4">
              {service.title}
            </h3>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
              {service.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

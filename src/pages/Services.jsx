// src/components/Services.jsx
import React from "react";
import { motion } from "framer-motion";
import { Code, Brain, Shield, Palette, Blocks, Cloud } from "lucide-react";

const services = [
  { title: "Web & Mobile Development", icon: Code, color: "from-pink-500 to-rose-400" },
  { title: "AI & Machine Learning", icon: Brain, color: "from-purple-500 to-indigo-400" },
  { title: "Cybersecurity & Audits", icon: Shield, color: "from-red-500 to-orange-400" },
  { title: "UI/UX Design", icon: Palette, color: "from-blue-500 to-sky-400" },
  { title: "Blockchain & Smart Contracts", icon: Blocks, color: "from-emerald-500 to-green-400" },
  { title: "Cloud & DevOps Services", icon: Cloud, color: "from-yellow-500 to-amber-400" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

export default function Services() {
  return (
    <section className="pt-20 px-6 max-w-7xl mx-auto text-center">
      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-4xl font-extrabold bg-gradient-to-r from-sky-700 to-sky-400 bg-clip-text text-transparent mb-6"
      >
        Our Services
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="text-lg text-gray-700 mb-12 max-w-2xl mx-auto"
      >
        At <span className="font-semibold text-sky-600">Swatii Group</span>, we
        deliver innovative solutions to help businesses grow, adapt, and thrive
        in today’s fast-paced digital world.
      </motion.p>

      {/* Services Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="grid sm:grid-cols-2 md:grid-cols-3 gap-8"
      >
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{
                scale: 1.07,
                y: -5,
                boxShadow: "0px 15px 30px rgba(0, 0, 0, 0.15)",
              }}
              className={`relative p-8 rounded-2xl shadow-lg bg-gradient-to-br ${service.color} text-white transition duration-300 cursor-pointer group`}
            >
              {/* Animated Glow Border */}
              <span className="absolute inset-0 rounded-2xl bg-white/10 opacity-0 group-hover:opacity-100 transition duration-300 blur-lg"></span>

              {/* Icon Container */}
              <motion.div
                whileHover={{ rotate: 10, scale: 1.2 }}
                className="flex justify-center items-center w-14 h-14 mx-auto mb-4 bg-white/20 backdrop-blur-lg rounded-full shadow-md"
              >
                <Icon size={28} />
              </motion.div>

              {/* Service Title */}
              <h3 className="text-xl font-semibold">{service.title}</h3>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}

import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.section
      id="about"
      className="py-20 bg-slate-50 text-gray-800"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-4">About Us</h2>
          <p className="text-gray-600 mb-4">
           Since 1991, we have grown from Computer Data Management into a global group serving energy, security, IT, investments, construction, and real estate.
Our focus is renewable energy, electrical transmission, and grid infrastructure — with contributions to projects like Burj Khalifa, Gwadar–Jacobabad Railway, and over 90% of Pakistan’s wind power installations.
With offices in Pakistan, UAE, Singapore, Turkey, and Hong Kong, we deliver global expertise with local impact.Partnering with PowerChina, CCeCC-CRCC, Goldwind, GE, Siemens Gamesa, and Vertiv, we aim to power sustainable growth and exceed customer expectations worldwide.
          </p>
        </div>

        <div className="w-full h-64 rounded-2xl bg-gradient-to-br from-sky-300 to-indigo-400 shadow-inner flex items-center justify-center text-white font-bold">
          Image / Illustration
        </div>
      </div>
    </motion.section>
  );
}

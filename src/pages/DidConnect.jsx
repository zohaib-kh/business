import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Users, Lock, ClipboardCheck } from "lucide-react";

export default function DidConnect() {
  const highlights = [
    { title: "OAuth2 + DID Support", desc: "Seamless identity integration for modern applications.", icon: <Users className="text-sky-600" size={28} /> },
    { title: "SSO for Enterprise Apps", desc: "Single sign-on support for secure enterprise access.", icon: <Lock className="text-sky-600" size={28} /> },
    { title: "Audit Logging & Compliance", desc: "Track and monitor actions to stay compliant.", icon: <ClipboardCheck className="text-sky-600" size={28} /> },
  ];

  return (
    <motion.main
      className="min-h-screen bg-white font-sans relative overflow-hidden"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Section */}
      <div className="relative w-full h-80 md:h-96 bg-gradient-to-tr from-sky-600 via-sky-500 to-sky-700 rounded-b-3xl flex items-center justify-center overflow-hidden shadow-lg">
        <motion.div
          className="absolute w-60 h-60 bg-white/10 rounded-full top-[-40px] left-[-60px] animate-spin-slow"
        />
        <motion.div
          className="absolute w-80 h-80 bg-white/5 rounded-full bottom-[-50px] right-[-80px] animate-spin-slow-reverse"
        />
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-white text-4xl md:text-6xl font-extrabold text-center drop-shadow-2xl"
        >
          D-iD Connect
        </motion.h1>
      </div>

      {/* Description Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-5xl mx-auto px-6 py-16 text-center"
      >
        <p className="text-gray-700 text-lg md:text-xl leading-relaxed mb-12">
          D-iD Connect is a blockchain-based ID system linking individuals and corporations instantly. 
          Secure identity verification, document management, and instant authentication—all in one platform.
        </p>

        {/* Highlights Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {highlights.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.03 }}
              className="bg-white border-l-4 border-sky-600 rounded-3xl shadow-lg p-6 hover:shadow-2xl transition text-left"
            >
              <div className="mb-4">{item.icon}</div>
              <h3 className="font-bold text-xl mb-2 text-sky-600">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Call-to-Action Button */}
        <motion.a
          href="http://www.swatitech.com/d-idconnect"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center gap-3 bg-sky-600 hover:bg-sky-700 text-white font-semibold px-8 py-4 rounded-3xl shadow-xl transition-all text-lg"
        >
          Visit Product <ArrowRight size={20} />
        </motion.a>
      </motion.div>
    </motion.main>
  );
}

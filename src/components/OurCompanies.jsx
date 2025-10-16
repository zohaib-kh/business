import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Companies() {
  const companies = [
    { name: "Swati Technologies", desc: "Enterprise software & IT services.", link: "/companies/swati-technologies" },
    { name: "Swati Energy", desc: "Renewables & grid infrastructure.", link: "/companies/swati-energy" },
    { name: "Swati Construction", desc: "Large civil & construction projects.", link: "/companies/swati-construction" },
    { name: "Swati Investments", desc: "Asset management & investments.", link: "/companies/swati-investments" },
  ];

  return (
    <motion.section
      className="min-h-screen bg-gray-50 flex flex-col items-center justify-start px-6 md:px-20 pt-24"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-12">
        Our <span className="text-yellow-500">Companies</span>
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl w-full">
        {companies.map((c, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.02 }}
            className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all cursor-pointer"
          >
            {/* Make entire card clickable */}
            <Link to={c.link}>
              <h2 className="text-xl font-bold text-gray-800 mb-2">{c.name}</h2>
              <p className="text-gray-600">{c.desc}</p>
            </Link>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}

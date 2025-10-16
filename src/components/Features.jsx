import React from "react";
import { motion } from "framer-motion";
import { Zap, Globe, ShieldCheck, Building2 } from "lucide-react";

const items = [
  {
    title: "Renewable Energy Leaders",
    body: "Delivering over 90% of Pakistan's wind energy installations with cutting-edge technology.",
    icon: <Zap className="w-8 h-8 text-yellow-500 mb-3" />,
  },
  {
    title: "Global-Scale Projects",
    body: "Trusted partner in iconic projects like Burj Khalifa, power plants, and railway networks.",
    icon: <Globe className="w-8 h-8 text-blue-500 mb-3" />,
  },
  {
    title: "Secure IT & Grid Solutions",
    body: "Providing robust IT infrastructure, surveillance, and grid security solutions for industries.",
    icon: <ShieldCheck className="w-8 h-8 text-green-500 mb-3" />,
  },
  {
    title: "Infrastructure & Real Estate",
    body: "Building roads, bridges, and real estate developments that shape modern cities.",
    icon: <Building2 className="w-8 h-8 text-indigo-500 mb-3" />,
  },
];

export default function Features() {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-white text-gray-800">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12 text-sky-800">
          Why Choose Swati Group
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((it, idx) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="p-6 rounded-2xl shadow-md hover:shadow-xl hover:scale-105 transition-transform bg-white text-center"
            >
              {it.icon}
              <h3 className="text-lg font-semibold mb-2 text-sky-700">
                {it.title}
              </h3>
              <p className="text-gray-600 text-sm">{it.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


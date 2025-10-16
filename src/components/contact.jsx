// src/components/Contact.jsx
import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden"
    >
      {/* Decorative Background Blur */}
      <div className="absolute top-10 left-10 w-48 h-48 bg-sky-100 rounded-full blur-3xl opacity-30 pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-48 h-48 bg-sky-200 rounded-full blur-3xl opacity-30 pointer-events-none"></div>

      {/* Heading */}
      <motion.h2
        className="text-4xl font-extrabold text-center mb-4 text-gray-900"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        Contact Us
      </motion.h2>

      <motion.p
        className="text-center text-gray-600 max-w-xl mx-auto mb-12 text-lg"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        viewport={{ once: true }}
      >
        Get in touch with our team — we’d love to discuss your project and
        explore new opportunities with you.
      </motion.p>

      {/* Main Content Grid */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 px-6 relative z-10">
        {/* Left: Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          {[
            {
              icon: <Mail className="w-6 h-6 text-sky-600" />,
              text: "contact@swatigroup.com",
            },
            {
              icon: <Phone className="w-6 h-6 text-green-600" />,
              text: "+92 300 1234567",
            },
            {
              icon: <MapPin className="w-6 h-6 text-rose-600" />,
              text: "Lahore, Pakistan",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 bg-white shadow-lg p-5 rounded-xl hover:shadow-xl hover:-translate-y-1 transition"
            >
              {item.icon}
              <p className="text-gray-700">{item.text}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Right: Contact Form */}
        <motion.form
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
          className="bg-white shadow-xl p-8 rounded-2xl space-y-5"
        >
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">
              Name
            </label>
            <input
              type="text"
              placeholder="Your name"
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">
              Email
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">
              Message
            </label>
            <textarea
              rows="4"
              placeholder="Write your message..."
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition"
            ></textarea>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full bg-sky-600 text-white font-semibold py-3 rounded-lg shadow-md hover:bg-sky-700 transition"
          >
            Send Message
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}

// src/components/Navbar.jsx
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "../assets/logo2.png";

const links = [
  { name: "Home", href: "/" },
  {
    name: "Our Companies",
    href: "/companies",
    subLinks: [
      { name: "Swati Technologies", href: "/companies/swatii-tech" },
      { name: "Swati Corporation", href: "/companies/swatii-corporation" },
      { name: "Swati Holding", href: "/companies/swatii-holding" },
    ],
  },
  {
    name: "Our Products",
    href: "#products",
    subLinks: [
      { name: "ERP", href: "/products/serp" },
      { name: "D-iD Connect", href: "/products/did-connect" },
      { name: "Attendify", href: "/products/attendify" },
      { name: "SecureEye", href: "/products/secureeye" },
    ],
  },
  { name: "Our Services", href: "/services" }, // ✅ fixed link
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white shadow-md fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <img src={Logo} alt="SwatiGroup Logo" className="h-10 w-10 object-contain" />
          <motion.span
            className="text-xl font-extrabold text-sky-700"
            whileHover={{ color: "#0369a1" }}
          >
            Swati Group
          </motion.span>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          {links.map((link) => (
            <li key={link.name} className="relative">
              {link.subLinks ? (
                <div
                  onMouseEnter={() => setOpenDropdown(link.name)}
                  onMouseLeave={() => setOpenDropdown(null)}
                  className="cursor-pointer"
                >
                  <span
                    className={`transition ${
                      isActive(link.href) ? "text-sky-600 font-bold" : "hover:text-sky-600"
                    }`}
                  >
                    {link.name}
                  </span>
                  <AnimatePresence>
                    {openDropdown === link.name && (
                      <motion.ul
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-0 mt-2 bg-white shadow-md rounded-md py-2 w-52"
                      >
                        {link.subLinks.map((sub) => (
                          <li key={sub.name}>
                            <Link
                              to={sub.href}
                              onClick={() => setOpenDropdown(null)}
                              className="block px-4 py-2 hover:bg-sky-50 hover:text-sky-600 transition"
                            >
                              {sub.name}
                            </Link>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  to={link.href}
                  className={`transition ${
                    isActive(link.href)
                      ? "text-sky-600 font-bold border-b-2 border-sky-600 pb-1"
                      : "hover:text-sky-600"
                  }`}
                >
                  {link.name}
                </Link>
              )}
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-md text-gray-700"
          onClick={() => setIsOpen((v) => !v)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden bg-white shadow-inner"
          >
            <ul className="flex flex-col gap-2 px-6 py-6 text-gray-800 font-semibold">
              {links.map((link) => (
                <li key={link.name}>
                  {link.subLinks ? (
                    <details>
                      <summary className="cursor-pointer py-2">{link.name}</summary>
                      <ul className="pl-4 mt-2 space-y-2">
                        {link.subLinks.map((sub) => (
                          <li key={sub.name}>
                            <Link
                              to={sub.href}
                              onClick={() => setIsOpen(false)}
                              className="block py-1 text-sm"
                            >
                              {sub.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </details>
                  ) : (
                    <Link
                      to={link.href}
                      onClick={() => setIsOpen(false)}
                      className={`block py-2 ${
                        isActive(link.href) ? "text-sky-600 font-bold" : ""
                      }`}
                    >
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

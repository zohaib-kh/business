import React from "react";
import { Mail, Phone, MapPin, MapPinPlusInside } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-blue-900 to-indigo-900 text-gray-200">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 py-6 grid md:grid-cols-4 gap-4">
        
        {/* Company Info */}
        <div>
          <h4 className="text-white font-bold text-lg mb-2">Swati Group</h4>
          <p className="text-xs leading-relaxed opacity-80">
            Delivering modern digital solutions, renewable energy, and infrastructure 
            projects worldwide — powering sustainable growth since 1991.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h5 className="text-white font-semibold mb-2 text-sm">Quick Links</h5>
          <ul className="space-y-1 text-xs">
            <li><a href="#home" className="hover:text-white transition">Home</a></li>
            <li><a href="#about" className="hover:text-white transition">About Us</a></li>
            <li><a href="#services" className="hover:text-white transition">Services</a></li>
            <li><a href="#contact" className="hover:text-white transition">Contact</a></li>
          </ul>
        </div>

        {/* Locations */}
        <div>
          <h5 className="text-white font-bold text-sm mb-3">Locations</h5>
          <ul className="space-y-3 text-xs">
            <li className="flex flex-col gap-0.5">
              <span className="font-bold flex items-center gap-1">
                <MapPinPlusInside size={14} /> United States
              </span>
              <span>📞 +1 (603) 765-2094</span>
              <span>📧 usa.office@swatigroup.com</span>
            </li>
            <li className="flex flex-col gap-0.5">
              <span className="font-bold flex items-center gap-1">
                <MapPinPlusInside size={14} /> Dubai, UAE
              </span>
              <span>📞 +971 4 885-4062</span>
              <span>📧 dubai.office@swatigroup.com</span>
            </li>
            <li className="flex flex-col gap-0.5">
              <span className="font-bold flex items-center gap-1">
                <MapPinPlusInside size={14} /> Pakistan, Lahore
              </span>
              <span>📞 +92 321 8312111</span>
              <span>📧 pakistan.office@swatigroup.com</span>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h5 className="text-white font-semibold mb-2 text-sm">Get in Touch</h5>
          <ul className="space-y-1 text-xs">
            <li className="flex items-center gap-1">
              <Mail size={12} /> contact@swatigroup.com
            </li>
            <li className="flex items-center gap-1">
              <Phone size={12} /> +92 300 1234567
            </li>
            <li className="flex items-center gap-1">
              <MapPin size={12} /> Lahore, Pakistan
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 text-center text-xs py-3">
        © {new Date().getFullYear()} Swati Group — All rights reserved.
      </div>
    </footer>
  );
}

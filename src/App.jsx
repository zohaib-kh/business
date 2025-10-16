// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// ✅ Components
import Navbar from "./components/Navbar.jsx";
import Home from "./components/Home.jsx";
import OurCompanies from "./components/OurCompanies.jsx";
import OurExpertise from "./components/OurExpertise.jsx";

// ✅ Pages
import Companies from "./pages/Companies.jsx";
import SwatiiTech from "./pages/SwatiiTech.jsx";
import SwatiiCorporation from "./pages/SwatiiCorporation.jsx";
import SwatiiHolding from "./pages/SwatiiHolding.jsx";
import Services from "./pages/Services.jsx";

// ✅ Product Pages (NEW)
import Serp from "./pages/Serp.jsx";
import DidConnect from "./pages/DidConnect.jsx";
import Attendify from "./pages/Attendify.jsx";
import SecureEye from "./pages/SecureEye.jsx";

export default function App() {
  return (
    <Router>
      <div className="overflow-x-hidden">
        <Navbar />
        <main className="pt-20">
          <Routes>
            {/* Main Pages */}
            <Route path="/" element={<Home />} />
            <Route path="/companies" element={<Companies />} />
            <Route path="/expertise" element={<OurExpertise />} />
            <Route path="/services" element={<Services />} />

            {/* Company-Specific Pages */}
            <Route path="/companies/swatii-tech" element={<SwatiiTech />} />
            <Route path="/companies/swatii-corporation" element={<SwatiiCorporation />} />
            <Route path="/companies/swatii-holding" element={<SwatiiHolding />} />

            {/* Product Pages */}
            <Route path="/products/serp" element={<Serp />} />
            <Route path="/products/did-connect" element={<DidConnect />} />
            <Route path="/products/attendify" element={<Attendify />} />
            <Route path="/products/secureeye" element={<SecureEye />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

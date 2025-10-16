import React from "react";
import Hero from "./Hero.jsx";
import Features from "./Features.jsx";
import About from "./About.jsx";
import Services from "./Services.jsx";
import Contact from "./Contact.jsx";
import Footer from "./Footer.jsx";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <About />
      <Services />
      <Contact />
      <Footer />
    </>
  );
}

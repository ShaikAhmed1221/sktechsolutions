import React from "react";
import Hero from "../sections/Hero";
import ServicesSection from "../sections/ServicesSection";
import AboutSection from "../sections/AboutSection";
import Footer from "../components/Footer";
const Home = () => {
  return (
    <div>
      <Hero />
      <ServicesSection />
      <AboutSection />
      <Footer />
    </div>
  );
};

export default Home;

import React, { useState, useEffect } from "react";
import Homeimage from "../assets/Homeimage.webp";
import Navbar from "../components/Navbar";

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div>
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <div
        className="relative min-h-screen w-full bg-cover bg-center overflow-hidden flex flex-col justify-between"
        style={{ backgroundImage: `url(${Homeimage})` }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Content Wrapper */}
        <div className="relative flex flex-col lg:flex-row items-center justify-between text-white px-4 md:px-8 py-20 md:py-28 z-10 max-w-7xl mx-auto w-full">
          {/* Left Text Section */}
          <div className="lg:w-1/2 mb-16 lg:mb-0">
            {/* Main Heading */}
            <h1
              className={`text-5xl md:text-7xl lg:text-8xl font-black mb-6 mt-10 leading-none transition-all duration-1000 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: "200ms" }}
            >
              Engineering <br />
              <span className="text-blue-400">Excellence</span> <br />
              Daily
            </h1>

            {/* Description */}
            <p
              className={`text-base md:text-lg lg:text-xl text-gray-200 max-w-xl leading-relaxed font-medium transition-all duration-700 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: "400ms" }}
            >
              Partner with us to power the future of industry with cutting-edge
              technology and unmatched expertise.
            </p>

            {/* Right Text - Simple Highlighted Version */}
            <div className="flex lg:items-center ">
              <h2
                className={`text-7xl md:text-8xl lg:text-[10rem] font-black tracking-tighter transition-all duration-1000 ${
                  isVisible
                    ? "opacity-100 scale-100 text-yellow-400"
                    : "opacity-0 scale-50 text-white"
                }`}
                style={{ transitionDelay: "800ms" }}
              >
                ELECTRO POLISHING
              </h2>
            </div>

            {/* Contact Button */}
            <a href="/contact">
              <button
                className={`bg-blue-600 hover:bg-blue-700 text-white font-black py-4 px-12 rounded-lg text-lg uppercase tracking-wider transition-all duration-700 mt-10 ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                } hover:scale-105`}
                style={{ transitionDelay: "600ms" }}
              >
                Contact
              </button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

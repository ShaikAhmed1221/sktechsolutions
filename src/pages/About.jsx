import React, { useState, useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

// Import your service images
import electropolishing1 from "../assets/electropolishing/electropolishing1.jpg";
import buffing from "../assets/buffing/buffing.jpg";
import pickling from "../assets/pickiling&passivation/pickiling1.jpg";
import roughnesstesting from "../assets/RoughnessTesting/roughnesstesting1.jpg";

// Custom Hover Expand Component
const HoverExpand = ({ images, className = "" }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div
      className={`flex h-[400px] md:h-[500px] lg:h-[600px] gap-2 md:gap-4 ${className}`}
    >
      {images.map((image, index) => (
        <motion.div
          key={image.code}
          className="relative rounded-xl md:rounded-2xl overflow-hidden cursor-pointer group"
          initial={{ flex: index === 0 ? 1 : 0.1 }}
          animate={{
            flex: index === activeIndex ? 1 : 0.1,
          }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          onMouseEnter={() => setActiveIndex(index)}
          onMouseLeave={() => setActiveIndex(0)}
        >
          {/* Image */}
          <motion.img
            src={image.src}
            alt={image.alt}
            className="w-full h-full object-cover"
            animate={{
              scale: index === activeIndex ? 1.1 : 1,
            }}
            transition={{ duration: 0.5 }}
          />

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-500" />

          {/* Content */}
          <div className="absolute inset-0 flex items-end p-4 md:p-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: index === activeIndex ? 1 : 0,
                y: index === activeIndex ? 0 : 20,
              }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="text-white"
            >
              <div className="text-sm md:text-base font-mono text-blue-300 mb-1">
                {image.code}
              </div>
              <h3 className="text-lg md:text-2xl font-bold mb-2">
                {image.title}
              </h3>
              <p className="text-xs md:text-sm text-gray-200 max-w-md">
                {image.description}
              </p>
            </motion.div>
          </div>

          {/* Collapsed State Title */}
          {index !== activeIndex && (
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.8 }}
                className="text-white text-xs md:text-sm font-bold rotate-90 whitespace-nowrap"
              >
                {image.title}
              </motion.div>
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
};

const About = () => {
  const [activeTab, setActiveTab] = useState("about");
  const sectionRef = useRef(null);
  const statsRef = useRef(null);
  const valuesRef = useRef(null);
  const ctaRef = useRef(null);

  const isInView = useInView(sectionRef, { once: true, threshold: 0.1 });
  const isStatsInView = useInView(statsRef, { once: true, threshold: 0.2 });
  const isValuesInView = useInView(valuesRef, { once: true, threshold: 0.1 });
  const isCtaInView = useInView(ctaRef, { once: true, threshold: 0.3 });

  // Images for HoverExpand component
  const serviceImages = [
    {
      src: electropolishing1,
      description:
        "Advanced electrochemical process for superior corrosion resistance and mirror-like finishes on stainless steel and alloys",
      code: "# 01",
      title: "Electropolishing",
    },
    {
      src: buffing,
      description:
        "Professional mechanical polishing services for brilliant, high-luster finishes on various metal surfaces",
      code: "# 02",
      title: "Buffing & Polishing",
    },
    {
      src: pickling,
      description:
        "Chemical treatments to remove impurities and restore protective oxide layers on stainless steel components",
      code: "# 03",
      title: "Pickling & Passivation",
    },
    {
      src: roughnesstesting,
      description:
        "Precision surface measurement and quality control services for comprehensive quality assurance",
      code: "# 04",
      title: "Roughness Testing",
    },
  ];

  const values = [
    {
      icon: "⚡",
      title: "Innovation",
      description:
        "Embracing cutting-edge technology for superior surface treatment solutions",
    },
    {
      icon: "🎯",
      title: "Precision",
      description:
        "Uncompromising attention to detail in every electropolishing process",
    },
    {
      icon: "🛡️",
      title: "Quality",
      description:
        "Commitment to delivering exceptional results that exceed industry standards",
    },
    {
      icon: "🤝",
      title: "Partnership",
      description:
        "Building lasting relationships through reliable service and trust",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const statVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 pt-16 md:pt-20">
        {/* Hero Section with Custom HoverExpand Component */}
        <section className="relative py-8 md:py-12 lg:py-16 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-8 md:mb-12"
            >
              <motion.h1
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-4 md:mb-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Our <span className="text-blue-600">Expertise</span>
              </motion.h1>
              <motion.p
                className="text-lg sm:text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed px-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Explore our comprehensive surface treatment services through
                interactive visualization
              </motion.p>
            </motion.div>

            {/* Custom HoverExpand Component */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="w-full"
            >
              <HoverExpand images={serviceImages} className="w-full" />
            </motion.div>

            {/* Services Description */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="text-center mt-8 md:mt-12"
            >
              <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
                Hover over each service to explore our advanced surface
                treatment capabilities and see how we deliver precision results
                for every project.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Content Tabs Section */}
        <section ref={sectionRef} className="py-12 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Tab Navigation */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-8 md:mb-12"
            >
              {["about", "mission", "vision", "services"].map((tab) => (
                <motion.button
                  key={tab}
                  variants={itemVariants}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 sm:px-6 sm:py-3 rounded-full font-semibold text-sm sm:text-base transition-all duration-300 ${
                    activeTab === tab
                      ? "bg-blue-600 text-white shadow-lg"
                      : "bg-white text-gray-600 hover:bg-gray-50 shadow-md"
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </motion.button>
              ))}
            </motion.div>

            {/* Tab Content */}
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-4xl mx-auto"
            >
              {activeTab === "about" && (
                <motion.div
                  className="text-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6 }}
                >
                  <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4 sm:mb-6">
                    Our Story
                  </h2>
                  <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-4 sm:mb-6 px-2">
                    SKTECH SOLUTIONS has been at the forefront of industrial
                    surface treatment for over 15 years. We specialize in
                    advanced electropolishing, buffing, pickling, and surface
                    testing services that transform metal components into
                    high-performance assets.
                  </p>
                  <p className="text-base sm:text-lg text-gray-600 leading-relaxed px-2">
                    Our journey began with a simple vision: to provide
                    unparalleled surface treatment solutions that enhance
                    corrosion resistance, improve aesthetics, and extend the
                    lifespan of industrial components across various sectors.
                  </p>
                </motion.div>
              )}

              {activeTab === "mission" && (
                <motion.div
                  className="text-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6 }}
                >
                  <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4 sm:mb-6">
                    Our Mission
                  </h2>
                  <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-4 sm:mb-6 px-2">
                    To deliver precision surface treatment solutions that exceed
                    client expectations through innovative technology,
                    uncompromising quality, and expert craftsmanship in every
                    electropolishing and surface enhancement process.
                  </p>
                  <p className="text-base sm:text-lg text-gray-600 leading-relaxed px-2">
                    We are committed to advancing industrial standards while
                    maintaining environmental responsibility and sustainable
                    practices in all our surface treatment operations.
                  </p>
                </motion.div>
              )}

              {activeTab === "vision" && (
                <motion.div
                  className="text-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6 }}
                >
                  <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4 sm:mb-6">
                    Our Vision
                  </h2>
                  <p className="text-base sm:text-lg text-gray-600 leading-relaxed px-2">
                    To be the global leader in innovative surface treatment
                    solutions, setting new benchmarks in electropolishing
                    technology and transforming how industries approach
                    corrosion protection and surface finishing.
                  </p>
                </motion.div>
              )}

              {activeTab === "services" && (
                <motion.div
                  className="text-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6 }}
                >
                  <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-6 sm:mb-8">
                    Service Details
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 text-left">
                    {serviceImages.map((service, index) => (
                      <motion.div
                        key={service.code}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-white p-4 sm:p-6 rounded-xl shadow-lg border border-gray-100"
                        whileHover={{
                          scale: 1.02,
                          transition: { duration: 0.2 },
                        }}
                      >
                        <h3 className="text-lg sm:text-xl font-bold text-blue-600 mb-2 sm:mb-3">
                          {service.title}
                        </h3>
                        <p className="text-sm sm:text-base text-gray-600">
                          {service.description}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </motion.div>
          </div>
        </section>

        {/* Values Section */}
        <section ref={valuesRef} className="py-12 md:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={
                isValuesInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }
              }
              transition={{ duration: 0.8 }}
              className="text-center mb-12 md:mb-16"
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-4">
                Our <span className="text-blue-600">Values</span>
              </h2>
              <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto px-4">
                The principles that guide our work and define our commitment to
                excellence
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              animate={isValuesInView ? "visible" : "hidden"}
              variants={containerVariants}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
            >
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  variants={itemVariants}
                  whileHover={{
                    scale: 1.05,
                    rotateY: 10,
                    transition: { duration: 0.3 },
                  }}
                  className="bg-gradient-to-br from-blue-50 to-white p-6 sm:p-8 rounded-2xl shadow-lg border border-blue-100 relative overflow-hidden group cursor-pointer"
                >
                  {/* Hover Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 via-blue-600/10 to-blue-600/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />

                  <div className="relative z-10">
                    <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">
                      {value.icon}
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">
                      {value.title}
                    </h3>
                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section
          ref={ctaRef}
          className="py-12 md:py-20 bg-gradient-to-r from-blue-600 to-blue-700"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={
                isCtaInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
              }
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4 sm:mb-6">
                Ready to Transform Your Surfaces?
              </h2>
              <p className="text-lg sm:text-xl text-blue-100 mb-6 sm:mb-8 max-w-2xl mx-auto px-4">
                Partner with SKTECH SOLUTIONS for precision surface treatment
                that exceeds expectations.
              </p>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/contact"
                  className="inline-block bg-white text-blue-600 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold text-base sm:text-lg hover:bg-gray-100 transition-colors duration-300 shadow-2xl"
                >
                  Get Started Today
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default About;

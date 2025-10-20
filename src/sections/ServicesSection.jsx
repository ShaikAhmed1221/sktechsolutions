import React, { useState, useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { useNavigate } from "react-router-dom";
import electropolishing1 from "../assets/electropolishing/electropolishing1.jpg";
import buffing from "../assets/buffing/buffing.jpg";
import pickling from "../assets/pickiling&passivation/Pickiling1.jpg";
import roughnesstesting from "../assets/RoughnessTesting/roughnesstesting1.jpg";

const ServicesSection = () => {
  const [hoveredCard, setHoveredCard] = useState(null);
  const navigate = useNavigate();

  // Refs for scroll animations
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const cardRefs = useRef([]);

  const isSectionInView = useInView(sectionRef, { once: true, threshold: 0.1 });
  const isHeaderInView = useInView(headerRef, { once: true, threshold: 0.3 });

  const services = [
    {
      id: 1,
      title: "ELECTROPOLISHING",
      shortDescription:
        "Advanced electrochemical process for superior surface finishing",
      longDescription:
        "Our electropolishing services utilize state-of-the-art electrochemical technology to remove surface imperfections, enhance corrosion resistance, and achieve mirror-like finishes on stainless steel and other alloys. This process improves surface smoothness while maintaining material integrity.",
      image: electropolishing1,
      features: [
        "Enhanced corrosion resistance",
        "Improved surface smoothness",
        "Deburring capabilities",
        "Micro-inch improvement",
      ],
      route: "/services/electropolishing",
    },
    {
      id: 2,
      title: "BUFFING & POLISHING",
      shortDescription:
        "Professional mechanical polishing for brilliant finishes",
      longDescription:
        "Expert buffing services that transform metal surfaces into high-luster finishes. Using specialized compounds and precision equipment, we deliver consistent results for various industrial applications and aesthetic requirements.",
      image: buffing,
      features: [
        "Mirror finishes",
        "Scratch removal",
        "Surface preparation",
        "Consistent results",
      ],
      route: "/services/buffing",
    },
    {
      id: 3,
      title: "PICKLING & PASSIVATION",
      shortDescription:
        "Chemical treatments for optimal stainless steel performance",
      longDescription:
        "Comprehensive pickling and passivation services that remove impurities and restore the protective oxide layer on stainless steel. Our chemical treatments ensure maximum corrosion resistance and extended component lifespan.",
      image: pickling,
      features: [
        "Corrosion protection",
        "Scale removal",
        "Oxide layer restoration",
        "Weld discoloration removal",
      ],
      route: "/services/pickling",
    },
    {
      id: 4,
      title: "ROUGHNESS TESTING",
      shortDescription: "Precision surface measurement and quality control",
      longDescription:
        "Advanced roughness testing services using calibrated equipment to measure surface texture, waviness, and profile. We provide detailed analysis and certification for quality assurance and compliance with industry standards.",
      image: roughnesstesting,
      features: [
        "Surface texture analysis",
        "Quality certification",
        "Precision measurement",
        "Standards compliance",
      ],
      route: "/services/testing",
    },
  ];

  // Handle learn more click
  const handleLearnMore = (route) => {
    navigate(route);
  };

  // Handle card click (for mobile)
  const handleCardClick = (service) => {
    navigate(service.route);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const headerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 60,
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      ref={sectionRef}
      className="min-h-screen py-12 md:py-20 px-4 bg-gradient-to-br from-slate-50 to-blue-50"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          ref={headerRef}
          variants={headerVariants}
          initial="hidden"
          animate={isHeaderInView ? "visible" : "hidden"}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-4 md:mb-6 text-gray-800">
            <span className="text-blue-600">INDUSTRIAL SOLUTIONS</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed px-4">
            Precision surface treatment and quality assurance services for
            industrial excellence
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isSectionInView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              ref={(el) => (cardRefs.current[index] = el)}
              variants={cardVariants}
              className={`relative bg-white rounded-xl md:rounded-2xl overflow-hidden border border-gray-200 transition-all duration-500 cursor-pointer ${
                hoveredCard === service.id
                  ? "shadow-2xl scale-105 border-blue-400/50"
                  : "shadow-lg hover:shadow-xl"
              }`}
              onMouseEnter={() => setHoveredCard(service.id)}
              onMouseLeave={() => setHoveredCard(null)}
              onClick={() => handleCardClick(service)}
            >
              {/* Image Container */}
              <div className="relative h-48 md:h-64 overflow-hidden">
                <motion.img
                  src={service.image}
                  alt={service.title}
                  className={`w-full h-full object-cover transition-all duration-700 ${
                    hoveredCard === service.id ? "scale-110" : "scale-100"
                  }`}
                  whileHover={{ scale: 1.1 }}
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                {/* Title Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                  <motion.h3
                    className="text-xl md:text-2xl font-black text-white mb-1 md:mb-2"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    {service.title}
                  </motion.h3>
                  <motion.p
                    className="text-blue-200 font-medium text-sm md:text-base"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                  >
                    {service.shortDescription}
                  </motion.p>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 md:p-6">
                <p className="text-gray-600 text-sm md:text-base mb-4 md:mb-6 leading-relaxed">
                  {service.longDescription}
                </p>

                {/* Action Button */}
                <motion.button
                  variants={buttonVariants}
                  initial="hidden"
                  animate={isSectionInView ? "visible" : "hidden"}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className=" bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 md:py-3 px-4 md:px-6 rounded-lg transition-all duration-300 flex items-center justify-center space-x-2 group"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={(e) => {
                    e.stopPropagation(); // Prevent card click event
                    handleLearnMore(service.route);
                  }}
                >
                  <span className="text-sm md:text-base">Learn More</span>
                  <motion.svg
                    className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </motion.svg>
                </motion.button>
              </div>

              {/* Glow Effect */}
              <div
                className={`absolute inset-0 rounded-2xl bg-blue-500/5 blur-xl transition-opacity duration-500 ${
                  hoveredCard === service.id ? "opacity-100" : "opacity-0"
                }`}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;

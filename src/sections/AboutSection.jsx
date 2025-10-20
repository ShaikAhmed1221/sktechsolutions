import React, { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";

import electropolishingImage from "../assets/ElectroPolishing/electropolishing2.jpg";
import electropolishingImage5 from "../assets/ElectroPolishing/electropolishing5.jpg";
import buffingImage from "../assets/buffing/buffing.jpg";
import picklingImage from "../assets/pickiling&passivation/pickiling2.jpg";
import testingImage from "../assets/RoughnessTesting/roughnesstesting2.jpg";

const AboutSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, threshold: 0.1 });

  const stats = [
    { number: "10", label: "Years of Excellence", suffix: "+" },
    { number: "150", label: "Projects Completed", suffix: "+" },
    { number: "60", label: "Client Satisfaction", suffix: "%" },
    { number: "35", label: "Global Clients", suffix: "+" },
    { number: "77", label: "Successful Initiatives", suffix: "+" },
    { number: "24", label: "Industry Awards", suffix: "" },
  ];

  const features = [
    {
      title: "Precision Electropolishing",
      description:
        "Advanced electrochemical surface treatment for superior corrosion resistance and mirror-like finishes on stainless steel and alloys.",
      image: electropolishingImage,
      service: "Electropolishing",
    },
    {
      title: "Professional Buffing & Polishing",
      description:
        "Expert mechanical polishing services that transform metal surfaces into high-luster finishes for various industrial applications.",
      image: buffingImage,
      service: "Buffing & Polishing",
    },
    {
      title: "Chemical Surface Treatment",
      description:
        "Comprehensive pickling and passivation services to restore protective oxide layers and ensure maximum corrosion resistance.",
      image: picklingImage,
      service: "Pickling & Passivation",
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

  return (
    <section ref={sectionRef} className="py-12 md:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Image Section */}
        <motion.div
          className="mb-12 md:mb-16 rounded-xl md:rounded-2xl overflow-hidden shadow-lg md:shadow-2xl"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative h-48 sm:h-64 md:h-96 lg:h-[500px]">
            <div className="absolute inset-0 bg-black/30 md:bg-black/20 flex items-end">
              <div className="p-4 sm:p-6 md:p-8 lg:p-12 text-white">
                <motion.h2
                  className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black mb-3 md:mb-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={
                    isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                  }
                  transition={{ duration: 0.8, delay: 0.3 }}
                >
                  ABOUT US
                </motion.h2>
                <motion.p
                  className="text-base sm:text-lg md:text-xl lg:text-2xl font-light max-w-2xl"
                  initial={{ opacity: 0, y: 20 }}
                  animate={
                    isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                  }
                  transition={{ duration: 0.8, delay: 0.5 }}
                >
                  Leading the future of industrial surface treatment with
                  precision and innovation
                </motion.p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Main About Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 mb-16 md:mb-20">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-4 md:space-y-6"
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">
              SK TECH SOLUTIONS is a premier industrial surface treatment
              company specializing in advanced solutions for metal finishing.
            </h3>
            <div className="space-y-3 md:space-y-4 text-gray-600">
              <p className="text-base sm:text-lg leading-relaxed">
                We provide innovative surface treatment solutions including
                electropolishing, buffing, pickling, and precision testing for
                various industries including automotive, aerospace, medical
                devices, and architectural applications.
              </p>
              <p className="text-base sm:text-lg leading-relaxed">
                Our mission focuses on delivering superior corrosion resistance,
                enhanced aesthetics, and extended component lifespan through
                cutting-edge technology and sustainable practices.
              </p>
              <p className="text-base sm:text-lg leading-relaxed">
                With over a decade of experience, we drive industrial progress
                through precision engineering, innovative solutions, and
                unmatched expertise in surface treatment.
              </p>
            </div>

            {/* Services Quick Overview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="bg-blue-50 p-4 md:p-6 rounded-lg md:rounded-xl border border-blue-200"
            >
              <h4 className="text-lg sm:text-xl font-bold text-blue-900 mb-3">
                Our Core Services
              </h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span className="text-sm sm:text-base text-blue-800">
                    Electropolishing
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span className="text-sm sm:text-base text-blue-800">
                    Buffing & Polishing
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span className="text-sm sm:text-base text-blue-800">
                    Pickling & Passivation
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span className="text-sm sm:text-base text-blue-800">
                    Roughness Testing
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Features with Actual Images */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-4 md:space-y-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-lg md:rounded-xl overflow-hidden shadow-md md:shadow-lg border border-gray-200 group hover:shadow-xl transition-all duration-300"
                whileHover={{
                  scale: 1.02,
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                }
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              >
                <div className="flex flex-col sm:flex-row h-full">
                  {/* Image Section */}
                  <div className="sm:w-2/5">
                    <div className="h-48 sm:h-full relative overflow-hidden">
                      <motion.img
                        src={feature.image}
                        alt={feature.title}
                        className="w-full h-full object-cover"
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.5 }}
                      />
                      <div className="absolute inset-0 bg-blue-600/10 group-hover:bg-transparent transition-colors duration-300" />
                      {/* Service Badge */}
                      <div className="absolute top-3 left-3 bg-blue-600 text-white px-2 py-1 rounded text-xs font-semibold">
                        {feature.service}
                      </div>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="sm:w-3/5 p-4 sm:p-6 flex flex-col justify-center">
                    <h4 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">
                      {feature.title}
                    </h4>
                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Quality Testing Showcase */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 mb-16 md:mb-20 items-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          {/* Image */}
          <div className="relative rounded-xl md:rounded-2xl overflow-hidden shadow-lg">
            <img
              src={testingImage}
              alt="Precision Roughness Testing"
              className="w-full h-64 md:h-80 object-cover"
            />
            <div className="absolute inset-0 bg-blue-600/10"></div>
          </div>

          {/* Content */}
          <div className="space-y-4 md:space-y-6">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Precision Quality Assurance
            </h3>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              Our advanced roughness testing services ensure every component
              meets the highest quality standards with comprehensive surface
              measurement and detailed analysis.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-700">
                  ISO Standards Compliant
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-700">
                  Detailed Reporting
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-700">
                  Calibrated Equipment
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-700">
                  Quality Certification
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Testimonial Section */}
        <motion.div
          className="bg-blue-600 text-white rounded-xl md:rounded-2xl p-6 md:p-8 lg:p-12 mb-16 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="max-w-3xl mx-auto text-center">
            <motion.svg
              className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-blue-300 mx-auto mb-4 sm:mb-6"
              fill="currentColor"
              viewBox="0 0 24 24"
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : { scale: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z" />
            </motion.svg>
            <motion.p
              className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-light italic mb-4 sm:mb-6 leading-relaxed"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              "Exceptional quality and reliability! Their electropolishing
              expertise has significantly improved our product durability and
              appearance. The precision in their surface treatment is
              unmatched."
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
            >
              <p className="text-base sm:text-lg md:text-xl font-semibold">
                Michael Rodriguez
              </p>
              <p className="text-blue-200 text-sm sm:text-base">
                Production Manager, Industrial Components Inc.
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <div className="text-center mb-8 md:mb-12">
            <motion.h3
              className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 mb-3 md:mb-4"
              variants={itemVariants}
            >
              Our Track Record
            </motion.h3>
            <motion.p
              className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4"
              variants={itemVariants}
            >
              SK TECH SOLUTIONS is committed to delivering high-quality surface
              treatment that enhances performance and sustainability across
              industries.
            </motion.p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 md:gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="text-center group bg-white p-3 sm:p-4 md:p-6 rounded-lg md:rounded-xl shadow-sm md:shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <AnimatedCounter value={stat.number} suffix={stat.suffix} />
                <p className="text-gray-600 mt-2 text-xs sm:text-sm md:text-base group-hover:text-gray-900 transition-colors duration-300 leading-tight">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Animated Counter Component for Stats
const AnimatedCounter = ({ value, suffix }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.3 });

  useEffect(() => {
    if (isInView) {
      const target = parseInt(value);
      const duration = 1500;
      const steps = 60;
      const step = target / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <div ref={ref} className="flex justify-center items-baseline">
      <motion.span
        className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black text-gray-900"
        initial={{ scale: 0.5 }}
        animate={isInView ? { scale: 1 } : { scale: 0.5 }}
        transition={{ duration: 0.5 }}
      >
        {count}
      </motion.span>
      {suffix && (
        <motion.span
          className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-black text-gray-900 ml-1"
          initial={{ scale: 0.5 }}
          animate={isInView ? { scale: 1 } : { scale: 0.5 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {suffix}
        </motion.span>
      )}
    </div>
  );
};

export default AboutSection;

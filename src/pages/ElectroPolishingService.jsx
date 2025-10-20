import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import electropolishing1 from "../assets/electropolishing/electropolishing1.jpg";
import electropolishing2 from "../assets/electropolishing/electropolishing2.jpg";
import electropolishing3 from "../assets/electropolishing/electropolishing3.jpg";
import electropolishing4 from "../assets/electropolishing/electropolishing4.jpg";
import electropolishing5 from "../assets/electropolishing/electropolishing5.jpg";

const ElectropolishingService = () => {
  const features = [
    "Superior corrosion resistance",
    "Mirror-like surface finish",
    "Micro-inch surface improvement",
    "Deburring capabilities",
    "Enhanced cleanability",
    "Improved biocompatibility",
    "Passivation enhancement",
    "Stress relief",
  ];

  const benefits = [
    {
      title: "Extended Component Life",
      description:
        "Increase lifespan by up to 5x through superior corrosion protection and surface hardening",
    },
    {
      title: "Aesthetic Excellence",
      description:
        "Achieve brilliant, mirror-like finishes that enhance product value and appearance",
    },
    {
      title: "Hygienic Surfaces",
      description:
        "Create ultra-smooth surfaces that resist bacterial growth and are easy to clean",
    },
    {
      title: "Improved Performance",
      description:
        "Reduce friction, improve fluid flow, and enhance overall component functionality",
    },
  ];

  const applications = [
    {
      title: "Medical Devices",
      description: "Surgical instruments, implants, and medical equipment",
      icon: "🏥",
    },
    {
      title: "Aerospace Components",
      description: "Critical aircraft parts and precision components",
      icon: "✈️",
    },
    {
      title: "Food Processing",
      description: "Processing equipment and food-grade surfaces",
      icon: "🍴",
    },
    {
      title: "Automotive",
      description: "Fuel systems, exhaust components, and precision parts",
      icon: "🚗",
    },
    {
      title: "Semiconductor",
      description: "Wafer processing equipment and cleanroom components",
      icon: "🔬",
    },
    {
      title: "Architectural",
      description: "Decorative metalwork and structural components",
      icon: "🏛️",
    },
  ];

  const galleryImages = [
    {
      src: electropolishing5,
      title: "Custom Applications",
      description: "Specialized electropolishing for unique requirements",
    },
    {
      src: electropolishing1,
      title: "Before & After Comparison",
      description: "Dramatic surface improvement showing mirror finish",
    },
    {
      src: electropolishing2,
      title: "Industrial Components",
      description: "Precision parts with enhanced corrosion resistance",
    },
    {
      src: electropolishing3,
      title: "Medical Instruments",
      description: "Surgical tools with biocompatible surface finish",
    },
    {
      src: electropolishing4,
      title: "Aerospace Parts",
      description: "Critical components with superior surface quality",
    },
  ];

  const processSteps = [
    {
      step: 1,
      title: "Surface Preparation",
      description:
        "Thorough cleaning and degreasing to remove contaminants and ensure optimal surface condition for electropolishing",
    },
    {
      step: 2,
      title: "Electrochemical Treatment",
      description:
        "Controlled removal of surface layer in specialized electrolyte bath with precise temperature and current control",
    },
    {
      step: 3,
      title: "Rinsing & Neutralization",
      description:
        "Complete removal of electrolytes and chemical neutralization to prevent any residual contamination",
    },
    {
      step: 4,
      title: "Quality Inspection",
      description:
        "Comprehensive testing including surface roughness measurement, corrosion testing, and visual inspection",
    },
  ];

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 pt-20">
        {/* Hero Section */}
        <section className="py-12 md:py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-8 md:mb-12"
            >
              <h1 className="text-3xl sm:text-4xl md:text-6xl font-black text-gray-900 mb-4">
                <span className="text-blue-600">Electropolishing</span>
              </h1>
              <p className="text-lg sm:text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto px-4">
                Advanced electrochemical surface treatment for superior
                corrosion resistance and mirror-like finishes
              </p>
            </motion.div>

            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
              {/* Image with Unique Border - Hidden on mobile */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative hidden md:block"
              >
                <div className="border-l-2 border-t-2 border-b-2 border-blue-500 rounded-l-2xl rounded-r-none p-2">
                  <img
                    src={electropolishing1}
                    alt="Electropolishing Process"
                    className="w-full h-64 md:h-96 object-cover rounded-xl"
                  />
                </div>
                <div className="absolute -right-4 top-1/2 transform -translate-y-1/2">
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                    <div className="w-4 h-4 bg-white rounded-full"></div>
                  </div>
                </div>
              </motion.div>

              {/* Content */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="space-y-4 md:space-y-6 px-4 sm:px-0"
              >
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                  Precision Electrochemical Finishing
                </h2>
                <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                  Our electropolishing process utilizes state-of-the-art
                  electrochemical technology to remove surface imperfections,
                  enhance corrosion resistance, and achieve mirror-like finishes
                  on stainless steel and other alloys.
                </p>
                <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                  This advanced surface treatment improves material integrity
                  while providing exceptional aesthetic appeal and functional
                  performance for industrial applications.
                </p>

                {/* Features Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 mt-6 md:mt-8">
                  {features.map((feature, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center space-x-3"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                    >
                      <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                      <span className="text-gray-700 font-medium text-sm md:text-base">
                        {feature}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section className="py-12 md:py-16 bg-black">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-8 md:mb-12"
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-4">
                Our <span className="text-blue-400">Electropolishing</span>{" "}
                Gallery
              </h2>
              <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto px-4">
                Witness the transformation from raw metal to mirror-like
                perfection
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
              {galleryImages.map((image, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9, y: 30 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="group relative overflow-hidden rounded-xl md:rounded-2xl bg-gray-900 shadow-lg md:shadow-2xl"
                >
                  <img
                    src={image.src}
                    alt={image.title}
                    className="w-full h-48 sm:h-56 md:h-64 object-cover transition-all duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                    <div className="p-4 md:p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <h3 className="text-lg sm:text-xl font-bold mb-2">
                        {image.title}
                      </h3>
                      <p className="text-gray-300 text-xs sm:text-sm">
                        {image.description}
                      </p>
                    </div>
                  </div>
                  <div className="absolute top-3 right-3 md:top-4 md:right-4">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ duration: 0.5, delay: index * 0.2 }}
                      className="w-8 h-8 md:w-10 md:h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm md:text-base"
                    >
                      {index + 1}
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-12 md:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-8 md:mb-12"
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 mb-4">
                Key <span className="text-blue-600">Benefits</span>
              </h2>
              <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-4">
                Discover how electropolishing can transform your components with
                superior surface enhancement
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  className="bg-gradient-to-br from-blue-50 to-white p-4 md:p-6 rounded-lg md:rounded-xl shadow-lg border border-blue-100"
                >
                  <motion.div
                    className="text-2xl md:text-3xl mb-3 md:mb-4"
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.5,
                    }}
                  >
                    🎯
                  </motion.div>
                  <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-12 md:py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-8 md:mb-12"
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 mb-4">
                Our <span className="text-blue-600">4-Step</span> Process
              </h2>
              <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-4">
                Precision electropolishing through carefully controlled stages
                for consistent quality
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-start">
              {/* Process Steps */}
              <div className="space-y-4 md:space-y-8 order-2 lg:order-1">
                {processSteps.map((step, index) => (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    className="flex items-start space-x-4 md:space-x-6 p-4 md:p-6 bg-white rounded-xl md:rounded-2xl shadow-lg border border-gray-200 hover:border-blue-300 transition-all duration-300"
                  >
                    <motion.div
                      className="w-10 h-10 md:w-12 md:h-12 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold text-base md:text-lg flex-shrink-0"
                      whileHover={{ scale: 1.1, rotate: 360 }}
                      transition={{ duration: 0.3 }}
                    >
                      {step.step}
                    </motion.div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-1 md:mb-2">
                        {step.title}
                      </h3>
                      <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Image with Unique Border */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative order-1 lg:order-2 mb-8 lg:mb-0"
              >
                <div className="border-2 md:border-4 border-blue-500 rounded-xl md:rounded-2xl p-3 md:p-4 shadow-xl md:shadow-2xl">
                  <img
                    src={electropolishing3}
                    alt="Electropolishing Quality Control"
                    className="w-full h-64 md:h-96 object-cover rounded-lg md:rounded-xl"
                  />
                </div>
                <motion.div
                  className="absolute -top-3 -right-3 md:-top-4 md:-right-4 bg-blue-500 text-white px-3 py-1 md:px-6 md:py-2 rounded-full font-bold shadow-lg text-sm md:text-base"
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                >
                  Quality Assured
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Applications Section */}
        <section className="py-12 md:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-8 md:mb-12"
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 mb-4">
                Industry <span className="text-blue-600">Applications</span>
              </h2>
              <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-4">
                Electropolishing serves diverse industries with precision
                surface enhancement solutions
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {applications.map((app, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{
                    scale: 1.02,
                    y: -2,
                    transition: { duration: 0.2 },
                  }}
                  className="bg-gradient-to-br from-slate-50 to-white p-4 md:p-6 rounded-lg md:rounded-xl shadow-lg border border-slate-200 hover:border-blue-300 transition-all duration-300"
                >
                  <motion.div
                    className="text-3xl md:text-4xl mb-3 md:mb-4"
                    animate={{ y: [0, -3, 0] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.3,
                    }}
                  >
                    {app.icon}
                  </motion.div>
                  <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-3">
                    {app.title}
                  </h3>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                    {app.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Technical Specifications */}
        <section className="py-12 md:py-16 bg-gradient-to-r from-blue-50 to-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-8 md:mb-12"
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 mb-4">
                Technical <span className="text-blue-600">Specifications</span>
              </h2>
              <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-4">
                Precision metrics that define our electropolishing excellence
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {[
                { spec: "Surface Roughness", value: "Ra < 0.1 µm", icon: "📐" },
                {
                  spec: "Corrosion Resistance",
                  value: "500+ hrs Salt Spray",
                  icon: "🛡️",
                },
                {
                  spec: "Material Removal",
                  value: "10-40 µm per side",
                  icon: "⚡",
                },
                { spec: "Lead Time", value: "3-5 Business Days", icon: "⏱️" },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9, y: 30 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white p-4 md:p-6 rounded-lg md:rounded-xl shadow-lg text-center border border-blue-100"
                >
                  <div className="text-2xl md:text-3xl mb-2 md:mb-3">
                    {item.icon}
                  </div>
                  <h3 className="text-base md:text-lg font-bold text-gray-900 mb-1 md:mb-2">
                    {item.spec}
                  </h3>
                  <p className="text-xl md:text-2xl font-black text-blue-600">
                    {item.value}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 md:py-16 bg-gradient-to-r from-blue-600 to-blue-800">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.h2
                className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-4 md:mb-6"
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Ready for Superior Surface Finishing?
              </motion.h2>
              <p className="text-lg sm:text-xl text-blue-100 mb-6 md:mb-8 max-w-2xl mx-auto px-4">
                Contact us today to discuss your electropolishing requirements
                and get a custom quote. Our experts are ready to help you
                achieve the perfect finish for your components.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    to="/contact"
                    className="inline-block bg-white text-blue-600 px-6 py-3 md:px-8 md:py-4 rounded-lg font-bold text-base md:text-lg hover:bg-gray-100 transition-colors duration-300 shadow-xl md:shadow-2xl w-full sm:w-auto"
                  >
                    Get Electropolishing Quote
                  </Link>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                ></motion.div>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default ElectropolishingService;

import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import pickling1 from "../assets/pickiling&passivation/pickiling2.jpg";
import pickling2 from "../assets/pickiling&passivation/pickiling1.jpg";
import pickling3 from "../assets/pickiling&passivation/pickiling3.jpg";

const PicklingService = () => {
  const benefits = [
    "Restores corrosion resistance",
    "Removes welding scale",
    "Eliminates surface contamination",
    "Enhances material longevity",
    "Improves surface appearance",
    "Compliant with industry standards",
  ];

  const processSteps = [
    {
      title: "Surface Preparation",
      description:
        "Thorough cleaning and degreasing of stainless steel surfaces to remove oils, dirt, and loose contaminants before chemical treatment.",
      image: pickling1,
    },
    {
      title: "Pickling Treatment",
      description:
        "Application of acid solution to remove heat tint, weld scale, and oxide layers, revealing clean base metal and restoring chromium levels.",
      image: pickling2,
    },
    {
      title: "Passivation Process",
      description:
        "Chemical treatment that promotes formation of a protective chromium oxide layer, maximizing corrosion resistance and material performance.",
      image: pickling3,
    },
  ];

  const applications = [
    "Pharmaceutical equipment",
    "Food processing machinery",
    "Chemical processing tanks",
    "Marine components",
    "Architectural stainless steel",
    "Medical instruments",
    "Welded assemblies",
    "Heat-treated parts",
  ];

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 pt-16 sm:pt-20">
        {/* Hero Section */}
        <section className="py-12 sm:py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-8 sm:mb-12"
            >
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-3 sm:mb-4 px-2">
                <span className="text-blue-600">Pickling & Passivation</span>
              </h1>
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-600 max-w-3xl mx-auto px-4">
                Chemical treatments for optimal stainless steel performance and
                corrosion protection
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
              {/* Content */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-4 sm:space-y-6"
              >
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                  Chemical Surface Treatment
                </h2>
                <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                  Our pickling and passivation services remove impurities and
                  restore the protective oxide layer on stainless steel
                  components, ensuring maximum corrosion resistance and extended
                  lifespan.
                </p>
                <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                  We use specialized chemical treatments to eliminate weld
                  discoloration, heat tint, and surface contaminants while
                  enhancing the natural corrosion resistance of stainless steel.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mt-6 sm:mt-8">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                      <span className="text-sm sm:text-base text-gray-700 font-medium">
                        {benefit}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Image with Unique Border */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative mt-8 lg:mt-0"
              >
                <div className="border-r-2 border-t-2 border-b-2 border-blue-500 rounded-r-2xl rounded-l-none p-2">
                  <img
                    src={pickling1}
                    alt="Pickling Process"
                    className="w-full h-56 sm:h-64 md:h-80 lg:h-96 object-cover rounded-xl"
                  />
                </div>
                <div className="absolute -left-3 sm:-left-4 top-1/2 transform -translate-y-1/2">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-blue-500 rounded-full flex items-center justify-center">
                    <div className="w-3 h-3 sm:w-4 sm:h-4 bg-white rounded-full"></div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Process Steps Section */}
        <section className="py-12 sm:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-8 sm:mb-12"
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 mb-3 sm:mb-4">
                Our Treatment Process
              </h2>
              <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-4">
                A systematic approach to restoring and protecting stainless
                steel surfaces
              </p>
            </motion.div>

            <div className="space-y-8 sm:space-y-12">
              {processSteps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center"
                >
                  <div
                    className={`${index % 2 === 1 ? "lg:order-2" : ""} order-1`}
                  >
                    <div className="flex items-start sm:items-center space-x-3 sm:space-x-4 mb-3 sm:mb-4">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-lg sm:text-xl font-bold flex-shrink-0">
                        {index + 1}
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                  <div
                    className={`${index % 2 === 1 ? "lg:order-1" : ""} order-2`}
                  >
                    <div className="relative overflow-hidden rounded-xl shadow-lg">
                      <img
                        src={step.image}
                        alt={step.title}
                        className="w-full h-56 sm:h-64 md:h-72 lg:h-80 object-cover transform hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Section */}
        <section className="py-12 sm:py-16 bg-gradient-to-br from-blue-50 to-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-8 sm:mb-12"
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 mb-3 sm:mb-4 px-2">
                Why Pickling & Passivation Matter
              </h2>
              <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto px-4">
                Essential treatments for maintaining the integrity and
                performance of stainless steel
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-5 sm:p-6 shadow-lg"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-3 sm:mb-4">
                  <div className="w-5 h-5 sm:w-6 sm:h-6 bg-blue-600 rounded-full"></div>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">
                  Removes Contamination
                </h3>
                <p className="text-sm sm:text-base text-gray-600">
                  Pickling eliminates iron contamination, welding scale, and
                  heat tint that compromise the protective chromium oxide layer
                  on stainless steel surfaces.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-5 sm:p-6 shadow-lg"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-3 sm:mb-4">
                  <div className="w-5 h-5 sm:w-6 sm:h-6 bg-blue-600 rounded-full"></div>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">
                  Restores Protection
                </h3>
                <p className="text-sm sm:text-base text-gray-600">
                  Passivation forms a uniform chromium-rich oxide layer that
                  provides superior corrosion resistance and extends the service
                  life of stainless steel components.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-5 sm:p-6 shadow-lg"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-3 sm:mb-4">
                  <div className="w-5 h-5 sm:w-6 sm:h-6 bg-blue-600 rounded-full"></div>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">
                  Ensures Compliance
                </h3>
                <p className="text-sm sm:text-base text-gray-600">
                  Our treatments meet ASTM A380, A967, and industry standards
                  for pharmaceutical, food processing, and critical applications
                  requiring certified surface preparation.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Applications Section */}
        <section className="py-12 sm:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-8 sm:mb-12"
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 mb-3 sm:mb-4 px-2">
                Industry Applications
              </h2>
              <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-4">
                Trusted solutions across demanding industries and critical
                applications
              </p>
            </motion.div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
              {applications.map((app, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-br from-blue-50 to-white border-2 border-blue-100 rounded-lg p-3 sm:p-4 text-center hover:border-blue-300 transition-colors duration-300"
                >
                  <p className="text-xs sm:text-sm md:text-base text-gray-800 font-semibold">
                    {app}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 sm:py-16 bg-gradient-to-r from-blue-600 to-blue-700">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-4 sm:mb-6 px-2">
                Restore Your Stainless Steel
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-blue-100 mb-6 sm:mb-8 max-w-2xl mx-auto px-4">
                Protect your investment with professional pickling and
                passivation services that ensure long-lasting corrosion
                resistance.
              </p>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/contact"
                  className="inline-block bg-white text-blue-600 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold text-base sm:text-lg hover:bg-gray-100 transition-colors duration-300 shadow-2xl"
                >
                  Get Surface Treatment Quote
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

export default PicklingService;

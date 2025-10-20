import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import testing1 from "../assets/RoughnessTesting/roughnesstesting1.jpg";
import testing2 from "../assets/RoughnessTesting/roughnesstesting2.jpg";

const TestingService = () => {
  const services = [
    "Surface roughness measurement",
    "Waviness and profile analysis",
    "3D surface topography scanning",
    "Calibration and quality certification",
    "Standards compliance evaluation",
    "Detailed technical reporting",
  ];

  const standards = ["ISO 4287 & 4288", "ASME B46.1", "DIN 4760", "JIS B 0601"];

  const process = [
    {
      step: "1. Sample Preparation",
      desc: "The component surface is cleaned and positioned accurately to avoid any measurement errors caused by debris or misalignment.",
    },
    {
      step: "2. Equipment Calibration",
      desc: "Our instruments are calibrated using certified reference specimens to ensure precise measurement of Ra, Rz, and other parameters.",
    },
    {
      step: "3. Surface Scanning",
      desc: "High-resolution stylus or optical sensors trace the surface, capturing minute irregularities and generating a digital profile.",
    },
    {
      step: "4. Data Analysis & Reporting",
      desc: "Collected data is analyzed using industry-standard software, and a comprehensive report with graphical representation is generated.",
    },
  ];

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 pt-20">
        {/* Hero Section */}
        <section className="py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-4">
                <span className="text-blue-600">Roughness Testing</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
                Precision surface measurement and quality control for
                manufacturing excellence
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Image */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <div className="border-l-2 border-t-2 border-b-2 border-blue-500 rounded-l-2xl rounded-r-none p-2">
                  <img
                    src={testing1}
                    alt="Roughness Testing"
                    className="w-full h-64 md:h-96 object-cover rounded-xl"
                  />
                </div>
                <div className="absolute -right-4 top-1/2 transform -translate-y-1/2">
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                    <div className="w-4 h-4 bg-white rounded-full"></div>
                  </div>
                </div>
              </motion.div>

              {/* Text Content */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="space-y-6"
              >
                <h2 className="text-3xl font-bold text-gray-900">
                  Precision Surface Characterization
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Our roughness testing services utilize calibrated stylus and
                  non-contact optical instruments to measure micro-level surface
                  irregularities. We analyze parameters such as Ra, Rz, Rt, and
                  Rq to assess manufacturing precision and component
                  performance.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Whether for machined parts, coatings, or polished surfaces,
                  our testing ensures compliance with international standards
                  and provides detailed reports with 2D and 3D profile
                  visualizations.
                </p>

                <div className="grid grid-cols-2 gap-4 mt-8">
                  {services.map((service, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-gray-700 font-medium">
                        {service}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
                Surface Measurement in Action
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Our advanced roughness testers capture high-precision data to
                ensure every component meets design and performance criteria.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[testing1, testing2].map((img, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6 }}
                  className="overflow-hidden rounded-2xl shadow-lg"
                >
                  <img
                    src={img}
                    alt={`Testing Process ${index + 1}`}
                    className="w-full h-80 object-cover hover:scale-105 transition-transform duration-500"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-16 bg-gradient-to-br from-blue-50 to-slate-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-3xl md:text-4xl font-black text-gray-900 text-center mb-12"
            >
              Testing <span className="text-blue-600">Process Workflow</span>
            </motion.h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {process.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-shadow"
                >
                  <h3 className="text-xl font-semibold text-blue-700 mb-2">
                    {step.step}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Standards Section */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-8">
                Compliance with{" "}
                <span className="text-blue-600">International Standards</span>
              </h2>
              <div className="flex flex-wrap justify-center gap-6">
                {standards.map((standard, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-blue-100 px-6 py-3 rounded-lg"
                  >
                    <span className="text-blue-700 font-bold">{standard}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-700">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-black text-white mb-6">
                Ensure Surface Quality
              </h2>
              <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                Get professional roughness testing and certification to maintain
                consistency, precision, and reliability in every manufactured
                component.
              </p>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/contact"
                  className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors duration-300 shadow-2xl"
                >
                  Schedule Testing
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

export default TestingService;

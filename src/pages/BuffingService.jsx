import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";  
import Footer from "../components/Footer";
import buffing1 from "../assets/buffing/buffing.jpg";

const BuffingService = () => {
  const techniques = [
    "Mirror finishing",
    "Satin finishing",
    "Brush finishing",
    "Color buffing",
    "Scratch removal",
    "Surface restoration",
  ];

  const applications = [
    {
      industry: "Automotive",
      uses: ["Wheel rims", "Trim components", "Exhaust systems"],
    },
    {
      industry: "Aerospace",
      uses: ["Turbine components", "Structural parts", "Interior fittings"],
    },
    {
      industry: "Architectural",
      uses: ["Handrails", "Elevator panels", "Decorative elements"],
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
                <span className="text-blue-600">Buffing & Polishing</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
                Professional mechanical polishing for brilliant, high-luster
                finishes on metal surfaces
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Image with Unique Border */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <div className="border-l-2 border-t-2 border-b-2 border-blue-500 rounded-l-2xl rounded-r-none p-2">
                  <img
                    src={buffing1}
                    alt="Buffing Process"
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
                className="space-y-6"
              >
                <h2 className="text-3xl font-bold text-gray-900">
                  Expert Mechanical Finishing
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Our buffing and polishing services transform metal surfaces
                  into high-luster finishes using specialized compounds,
                  precision equipment, and expert craftsmanship.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  We deliver consistent results for various industrial
                  applications and aesthetic requirements, from mirror finishes
                  to satin textures.
                </p>

                <div className="grid grid-cols-2 gap-4 mt-8">
                  {techniques.map((technique, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-gray-700 font-medium">
                        {technique}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Applications Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
                Industry <span className="text-blue-600">Applications</span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {applications.map((app, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="bg-blue-50 p-6 rounded-xl"
                >
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    {app.industry}
                  </h3>
                  <ul className="space-y-2">
                    {app.uses.map((use, useIndex) => (
                      <li
                        key={useIndex}
                        className="flex items-center space-x-2"
                      >
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                        <span className="text-gray-700">{use}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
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
                Need Professional Polishing?
              </h2>
              <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                Get expert buffing and polishing services for your metal
                components.
              </p>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/contact"
                  className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors duration-300 shadow-2xl"
                >
                  Get Polishing Quote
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

export default BuffingService;

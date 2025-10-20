import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const Footer = () => {
  const [isVisible, setIsVisible] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Contact", path: "/contact" },
  ];

  const contactInfo = [
    {
      icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z",
      text: "Apuroopa Colony Near Prashanth Nagar—\nPhase - V Doolapally, Jeedimetla\nHyderabad 500055",
      delay: 500,
    },
    {
      icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
      text: "sktechsolutions38@gmail.com",
      delay: 600,
      type: "email",
    },
    {
      icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z",
      text: "+91 9849496552",
      delay: 700,
      type: "phone",
    },
  ];

  const handleContactClick = (item) => {
    if (item.type === "email") {
      window.location.href = `mailto:${item.text}`;
    } else if (item.type === "phone") {
      window.location.href = `tel:${item.text.replace(/\s/g, "")}`;
    }
  };

  const legalLinks = [
    { name: "Privacy Policy", path: "/privacy-policy" },
    { name: "Terms of Service", path: "/terms" },
    { name: "Cookie Policy", path: "/cookies" },
  ];

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div
              className={`transform transition-all duration-700 ease-out ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
            >
              <h3 className="text-3xl font-bold text-white mb-4">
                SK TECH SOLUTIONS
              </h3>
              <p className="text-gray-300 leading-relaxed max-w-md transition-all duration-500 hover:text-gray-200">
                Professional industrial surface treatment and quality assurance
                services with precision engineering and cutting-edge technology
                for superior results and customer satisfaction.
              </p>
            </div>
          </div>

          {/* Office Section */}
          <div>
            <h4
              className="text-lg font-semibold mb-6 text-white transition-all duration-500 ease-out"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateX(0)" : "translateX(-20px)",
                transitionDelay: "400ms",
              }}
            >
              OFFICE
            </h4>
            <div className="space-y-3 text-gray-300">
              {contactInfo.map((item, index) => (
                <div
                  key={index}
                  className={`flex items-start transition-all duration-500 ease-out transform hover:translate-x-2 ${
                    item.type ? "cursor-pointer hover:text-white" : ""
                  }`}
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible
                      ? "translateX(0)"
                      : "translateX(-20px)",
                    transitionDelay: `${item.delay}ms`,
                  }}
                  onClick={() => item.type && handleContactClick(item)}
                >
                  <svg
                    className="w-5 h-5 mr-3 mt-1 flex-shrink-0 transition-all duration-300 ease-out hover:scale-110"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d={item.icon}
                    />
                  </svg>
                  <span className="transition-all duration-300 ease-out">
                    {item.text.split("\n").map((line, i) => (
                      <span key={i}>
                        {line}
                        {i < item.text.split("\n").length - 1 && <br />}
                      </span>
                    ))}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links Section */}
          <div>
            <h4
              className="text-lg font-semibold mb-6 text-white transition-all duration-500 ease-out"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateX(0)" : "translateX(20px)",
                transitionDelay: "400ms",
              }}
            >
              QUICK LINKS
            </h4>
            <div className="space-y-3">
              {quickLinks.map((link, index) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`block text-gray-300 hover:text-white transition-all duration-500 ease-out transform hover:translate-x-3 group ${
                    location.pathname === link.path
                      ? "text-blue-400 font-medium"
                      : ""
                  }`}
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? "translateX(0)" : "translateX(20px)",
                    transitionDelay: `${500 + index * 100}ms`,
                  }}
                >
                  <span className="flex items-center">
                    <span
                      className={`w-0 h-0.5 bg-blue-500 transition-all duration-300 ease-out group-hover:w-3 group-hover:mr-2 opacity-0 group-hover:opacity-100 ${
                        location.pathname === link.path
                          ? "w-3 mr-2 opacity-100"
                          : ""
                      }`}
                    ></span>
                    {link.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="border-t border-gray-700 pt-8 transition-all duration-700 ease-out"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(20px)",
            transitionDelay: "800ms",
          }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0 transition-all duration-300 ease-out hover:text-gray-300">
              © 2024 SK Tech Solutions. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm text-gray-400">
              {legalLinks.map((link, index) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="hover:text-white transition-all duration-300 ease-out transform hover:scale-105"
                  style={{
                    transitionDelay: `${900 + index * 100}ms`,
                  }}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

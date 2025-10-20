import React, { useState, useEffect, useRef } from "react";
import { NavLink, useLocation, Link } from "react-router-dom";
import { HiMenu, HiX, HiChevronDown } from "react-icons/hi";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  {
    name: "Services",
    path: "/services",
    dropdown: [
      { name: "Electropolishing", path: "/services/electropolishing" },
      { name: "Buffing & Polishing", path: "/services/buffing" },
      { name: "Pickling & Passivation", path: "/services/pickling" },
      { name: "Roughness Testing", path: "/services/testing" },
    ],
  },
  { name: "Contact Us", path: "/contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const location = useLocation();
  const menuRef = useRef(null);
  const servicesDropdownRef = useRef(null);
  const closeButtonRef = useRef(null);

  const isLightPage = location.pathname !== "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
    setIsMobileServicesOpen(false);
  }, [location.pathname]);

  // Close services dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        servicesDropdownRef.current &&
        !servicesDropdownRef.current.contains(event.target)
      ) {
        setIsServicesOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close menu when clicking outside on mobile
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        isMenuOpen &&
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        !closeButtonRef.current?.contains(event.target)
      ) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMenuOpen]);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  // Handle Escape key to close menu
  useEffect(() => {
    const handleEscapeKey = (event) => {
      if (event.key === "Escape") {
        if (isMenuOpen) setIsMenuOpen(false);
        if (isServicesOpen) setIsServicesOpen(false);
        if (isMobileServicesOpen) setIsMobileServicesOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscapeKey);
    return () => document.removeEventListener("keydown", handleEscapeKey);
  }, [isMenuOpen, isServicesOpen, isMobileServicesOpen]);

  const handleCloseMenu = () => {
    setIsMenuOpen(false);
    setIsMobileServicesOpen(false);
  };

  // Navbar background and text colors based on scroll and page
  const navbarBackground =
    isScrolled || isLightPage ? "bg-blue-600 shadow-lg" : "bg-transparent";

  const textColor = isScrolled || isLightPage ? "text-white" : "text-white";

  return (
    <>
      <nav
        className={`flex justify-between items-center py-4 px-5 fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 ${navbarBackground}`}
      >
        {/* Logo */}
        <div className="flex items-center space-x-3 ml-2 sm:ml-6">
          <Link to="/" className="text-2xl font-bold">
            <span className={`text-xl ${textColor}`}>SK TECH SOLUTIONS</span>
          </Link>
        </div>

        {/* Desktop Menu */}
        <ul
          className={`hidden md:flex items-center space-x-8 font-medium ${textColor}`}
        >
          {navLinks.map((link) => (
            <li key={link.name} className="relative">
              {link.dropdown ? (
                // Services Dropdown
                <div
                  ref={servicesDropdownRef}
                  className="relative"
                  onMouseEnter={() => setIsServicesOpen(true)}
                  onMouseLeave={() => setIsServicesOpen(false)}
                >
                  <button className="flex items-center space-x-1 px-2 py-1 transition-colors duration-300 hover:text-blue-200">
                    <span>{link.name}</span>
                    <HiChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isServicesOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Dropdown Menu */}
                  <div
                    className={`absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl py-2 transition-all duration-300 ${
                      isServicesOpen
                        ? "opacity-100 visible translate-y-0"
                        : "opacity-0 invisible -translate-y-2"
                    }`}
                  >
                    {link.dropdown.map((dropdownItem) => (
                      <Link
                        key={dropdownItem.name}
                        to={dropdownItem.path}
                        className="block px-4 py-3 text-gray-800 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200 font-medium"
                        onClick={() => setIsServicesOpen(false)}
                      >
                        {dropdownItem.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                // Regular Link
                <NavLink
                  to={link.path}
                  end
                  className={({ isActive }) =>
                    `px-2 py-1 transition-colors duration-300 ${
                      isActive
                        ? "text-blue-200 font-semibold"
                        : `${textColor} hover:text-blue-200`
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              )}
            </li>
          ))}
        </ul>

        {/* Mobile Hamburger */}
        <button
          className={`md:hidden text-3xl focus:outline-none cursor-pointer z-60 ${textColor} transition-all duration-300`}
          onClick={() => setIsMenuOpen(true)}
        >
          <HiMenu />
        </button>
      </nav>

      {/* Full Screen Mobile Menu Overlay */}
      <div
        ref={menuRef}
        className={`md:hidden fixed inset-0 z-40 transition-all duration-500 ease-in-out ${
          isMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none delay-300"
        }`}
      >
        {/* Background Overlay with Blur Effect */}
        <div
          className={`absolute inset-0 bg-blue-600 backdrop-blur-sm transition-all duration-500 ${
            isMenuOpen ? "scale-100" : "scale-110"
          }`}
          onClick={handleCloseMenu}
        />

        {/* Menu Content - Centered */}
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center transform transition-all duration-500 ease-out ${
            isMenuOpen
              ? "translate-y-0 opacity-100"
              : "-translate-y-10 opacity-0"
          }`}
        >
          {/* Close Button - Moved Down and Blue Color */}
          <button
            ref={closeButtonRef}
            onClick={handleCloseMenu}
            className="absolute top-20 right-5 w-14 h-14 bg-white text-blue-600 rounded-full flex items-center justify-center text-3xl p-2 hover:bg-blue-50 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-white/50 shadow-2xl border-2 border-white/20"
          >
            <HiX />
          </button>

          {/* Navigation Links */}
          <div className="w-full max-w-md px-8">
            <ul className="flex flex-col space-y-6">
              {navLinks.map((link) => (
                <li key={link.name} className="w-full">
                  {link.dropdown ? (
                    // Mobile Services Dropdown
                    <div className="w-full">
                      <button
                        onClick={() =>
                          setIsMobileServicesOpen(!isMobileServicesOpen)
                        }
                        className="flex items-center justify-between w-full text-2xl px-6 py-4 font-bold text-white hover:bg-white/10 rounded-2xl transition-all duration-300 focus:outline-none focus:bg-white/10 group"
                      >
                        <span className="group-hover:translate-x-2 transition-transform duration-300">
                          {link.name}
                        </span>
                        <HiChevronDown
                          className={`w-6 h-6 transition-transform duration-500 ${
                            isMobileServicesOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {/* Mobile Dropdown Content */}
                      <div
                        className={`overflow-hidden transition-all duration-500 ${
                          isMobileServicesOpen
                            ? "max-h-96 opacity-100 mt-4"
                            : "max-h-0 opacity-0"
                        }`}
                      >
                        <div className="flex flex-col space-y-3 ml-8 border-l-2 border-white/30 pl-6">
                          {link.dropdown.map((dropdownItem) => (
                            <NavLink
                              key={dropdownItem.name}
                              to={dropdownItem.path}
                              className={({ isActive }) =>
                                `text-xl px-4 py-3 transition-all duration-300 rounded-xl focus:outline-none focus:bg-white/10 transform hover:translate-x-2 ${
                                  isActive
                                    ? "bg-white/20 text-white font-bold scale-105"
                                    : "text-white/80 hover:bg-white/10 hover:text-white"
                                }`
                              }
                              onClick={handleCloseMenu}
                            >
                              {dropdownItem.name}
                            </NavLink>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    // Regular Mobile Link
                    <NavLink
                      to={link.path}
                      end
                      className={({ isActive }) =>
                        `block text-2xl px-6 py-4 transition-all duration-300 font-bold w-full rounded-2xl focus:outline-none focus:bg-white/10 transform hover:translate-x-2 ${
                          isActive
                            ? "bg-white/20 text-white scale-105"
                            : "text-white hover:bg-white/10"
                        }`
                      }
                      onClick={handleCloseMenu}
                    >
                      {link.name}
                    </NavLink>
                  )}
                </li>
              ))}
            </ul>

            {/* Company Info */}
            <div className="mt-12 pt-8 border-t border-white/30 text-center">
              <div className="text-white/80">
                <p className="text-2xl font-bold mb-3">SK TECH SOLUTIONS</p>
                <p className="text-lg mb-2">Professional Surface Treatment</p>
                <p className="text-sm">Precision • Quality • Innovation</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

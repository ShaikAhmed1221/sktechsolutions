import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import ScrollToTop from "./components/ScrollToTop";
import ScrollToTopOnRouteChange from "./components/ScrollToTopOnRouteChange";
import About from "./pages/About";
import ElectropolishingService from "./pages/ElectroPolishingService";
import BuffingService from "./pages/BuffingService";
import PicklingService from "./pages/PicklingService";
import TestingService from "./pages/TestingService";
import WhatsAppFloat from "./components/WhatsAppFloat";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route
          path="/services/electropolishing"
          element={<ElectropolishingService />}
        />
        <Route path="/services/buffing" element={<BuffingService />} />
        <Route path="/services/pickling" element={<PicklingService />} />
        <Route path="/services/testing" element={<TestingService />} />
      </Routes>
      <ScrollToTop />
      <WhatsAppFloat />
      <ScrollToTopOnRouteChange />
    </>
  );
};

export default App;

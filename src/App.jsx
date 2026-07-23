import React from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./Components/Header";
import Footer from "./Components/Footer";
// import Enquiry from "./Components/Enquiry";
import ScrollToTop from "./Components/ScrollToTop";

import Hero from "./Pages/Home/Hero";
import About from "./Pages/About/About";
import Gallery from "./Pages/Gallery/Gallery";
import OurServices from "./Pages/OurEvents/OurServices";
import Packages from "./Pages/Packages/Packages";
import Testimonials from "./Pages/Testimonials/Testimonials";
import Faq from "./Pages/About/Faq";
import Contact from "./Pages/Contact/Contact";

const App = () => {
  return (
    <>
      <ScrollToTop />
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<OurServices />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/packages" element={<Packages />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      {/* <Enquiry /> */}
      <Footer />
    </>
  );
};

export default App;
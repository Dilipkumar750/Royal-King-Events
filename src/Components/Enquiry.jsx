import React from "react";
import { Link } from "react-router-dom";

const Enquiry = () => {
  return (
    <section className="relative bg-black py-16 overflow-hidden border-t border-[#ffd700]/20">
      {/* Glow effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-32 bg-[#ffd700]/10 blur-3xl rounded-full" />
      </div>
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#ffd700]/40 to-transparent absolute top-0" />
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#ffd700]/40 to-transparent absolute bottom-0" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-[#ffd700] text-sm font-semibold tracking-[0.3em] uppercase mb-3">
          ✦ Make It Royal ✦
        </p>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4 leading-tight">
          Ready to Plan Your{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffd700] to-[#b8860b]">
            Dream Event?
          </span>
        </h2>
        <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8">
          Let our expert team craft an unforgettable experience tailored to your vision. Get a free consultation today.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/contact"
            className="px-8 py-3.5 bg-gradient-to-r from-[#ffd700] to-[#b8860b] text-black font-bold rounded-full hover:from-[#fcf4a3] hover:to-[#ffd700] transform hover:scale-105 transition-all duration-300 shadow-xl shadow-[#ffd700]/25 text-sm tracking-wide"
          >
            Send an Enquiry
          </Link>
          <Link
            to="/packages"
            className="px-8 py-3.5 border border-[#ffd700]/60 text-[#ffd700] font-bold rounded-full hover:bg-[#ffd700]/10 hover:border-[#ffd700] transform hover:scale-105 transition-all duration-300 text-sm tracking-wide"
          >
            View Packages
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Enquiry;
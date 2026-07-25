import React, { useState } from "react";
import { Link } from "react-router-dom";

// Import real event assets
import birthdayImg from "../../assets/event2.jpg";
import galaImg from "../../assets/corporate-event.jpg";
import weddingImg from "../../assets/hero2.png";


const testimonials = [
  {
    name: "Priya & Arjun Sharma",
    event: "Royal Wedding — December 2024",
    rating: 5,
    text: "Royal King Events transformed our wedding into a fairy tale. Every detail was beyond perfect — from the floral arrangements to the lighting. We are still getting compliments from our guests!",
    city: "Coimbatore",
    initial: "P",
    color: "from-yellow-400 to-yellow-600",
  },
  {
    name: "Ramesh Gupta",
    event: "Corporate Gala — November 2024",
    rating: 5,
    text: "We hired Royal King Events for our company's annual gala and the results were outstanding. Professional, punctual, and extraordinarily creative. Our employees were thoroughly impressed.",
    city: "Madurai",
    initial: "R",
    color: "from-yellow-400 to-yellow-600",
  },
  {
    name: "Meera & Vijay Nair",
    event: "25th Anniversary — October 2024",
    rating: 5,
    text: "Our 25th anniversary was everything we ever dreamed of and more. The team's attention to detail was phenomenal. They created an atmosphere of pure magic and romance.",
    city: "Trichy",
    initial: "M",
    color: "from-yellow-400 to-yellow-600",
  },
  {
    name: "Sunita Agarwal",
    event: "50th Birthday Gala — September 2024",
    rating: 5,
    text: "I wanted my mother's 50th birthday to be unforgettable and Royal King Events exceeded every expectation. The décor was regal, the food was exceptional, and the experience was priceless.",
    city: "Salem",
    initial: "S",
    color: "from-yellow-400 to-yellow-600",
  },
  {
    name: "Karthik Reddy",
    event: "Product Launch — August 2024",
    rating: 5,
    text: "Royal King Events managed our flagship product launch flawlessly. The stage setup, audio-visual production, and guest management were world-class. Highly recommend for corporate events!",
    city: "Chennai",
    initial: "K",
    color: "from-yellow-400 to-yellow-600",
  },
  {
    name: "Deepa & Rahul Joshi",
    event: "Destination Wedding — July 2024",
    rating: 5,
    text: "We had a destination wedding in Goa, and these guys made it absolutely stress-free. From coordinating with vendors across two cities to managing 400+ guests — they handled everything perfectly.",
    city: "Tirupur",
    initial: "D",
    color: "from-yellow-400 to-yellow-600",
  },
];

const stats = [
  { value: "500+", label: "Happy Clients" },
  { value: "4.9/5", label: "Average Rating" },
  { value: "98%", label: "Would Recommend" },
  { value: "12+", label: "Years of Trust" },
];

const Testimonials = () => {
  const [active, setActive] = useState(0);

  return (
    <div style={{ background: "#000000", color: "#fff" }}>

      {/* ── Page Banner — Full Clarity Image, No Words ── */}
      <section className="relative w-full overflow-hidden" style={{ height: "70vh", minHeight: "400px" }}>
        <img
          src={birthdayImg}
          alt="Testimonials Banner"
          className="w-full h-full object-cover object-center"
          style={{ display: "block" }}
        />
      </section>

      {/* ── Page Title (below banner) ── */}
      <section style={{ background: "#000000", padding: "72px 0 64px", borderBottom: "1px solid rgba(255,215,0,0.15)", position: "relative", overflow: "hidden" }}>
        {/* Animated gold ring background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-yellow-400/5 rounded-full animate-spin-slow pointer-events-none" />
        
        {/* Floating gold orbs */}
        <div className="absolute -top-16 -left-16 w-80 h-80 bg-yellow-500/5 rounded-full blur-3xl animate-float-slow pointer-events-none" />
        <div className="absolute -bottom-16 -right-16 w-80 h-80 bg-yellow-500/5 rounded-full blur-3xl animate-float-slow-delay pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[#ffd700] text-sm font-semibold tracking-[0.3em] uppercase mb-3">✦ Client Stories ✦</p>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black mb-6">
            What Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffd700] to-[#b8860b]">Clients Say</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Real experiences from real people — hundreds of families who trusted us with their most important celebrations.
          </p>
          <nav className="flex items-center justify-center gap-2 mt-6 text-sm text-gray-500">
            <Link to="/" className="hover:text-yellow-400 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-[#ffd700]">Testimonials</span>
          </nav>
        </div>
      </section>

      {/* ── Stats ── */}
      <section style={{ background: "#000000", padding: "64px 0", borderBottom: "1px solid rgba(255,215,0,0.15)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map(({ value, label }) => (
              <div key={label} className="text-center">
                <p className="text-4xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#ffd700] to-[#b8860b]">{value}</p>
                <p className="text-gray-300 text-sm mt-2">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Wedding/Event Image Showcase ── */}
      <section style={{ background: "#000000", padding: "64px 0" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="relative rounded-2xl overflow-hidden border border-yellow-900/30">
              <img src={weddingImg} alt="Royal Wedding" className="w-full h-64 object-cover object-center" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4">
                <p className="text-[#ffd700] text-xs font-semibold uppercase tracking-widest">Featured Event</p>
                <p className="text-white font-bold mt-0.5">Royal Wedding Ceremony</p>
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden border border-yellow-900/30">
              <img src={galaImg} alt="Corporate Gala" className="w-full h-64 object-cover object-center" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4">
                <p className="text-[#ffd700] text-xs font-semibold uppercase tracking-widest">Featured Event</p>
                <p className="text-white font-bold mt-0.5">Corporate Gala Dinner</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Featured Testimonial Carousel ── */}
      <section style={{ background: "#000000", padding: "64px 0", position: "relative", overflow: "hidden" }}>
        {/* Floating gold orb */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl animate-float-slow pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[#ffd700] text-sm font-semibold tracking-[0.3em] uppercase mb-3">✦ Featured Reviews ✦</p>
            <h2 className="text-3xl sm:text-4xl font-black">
              Stories That <span style={{ color: "#ffd700" }}>Inspire Us</span>
            </h2>
          </div>

          {/* Featured Card */}
          <div className="relative bg-gradient-to-b from-[#ffd700]/5 to-transparent border border-[#ffd700]/30 rounded-3xl p-8 sm:p-12 text-center mb-8 shadow-2xl">
            {/* Stars */}
            <div className="flex justify-center gap-1 mb-6">
              {Array(testimonials[active].rating).fill(0).map((_, i) => (
                <span key={i} className="text-[#ffd700] text-xl">★</span>
              ))}
            </div>

            <blockquote className="text-gray-200 text-lg sm:text-xl leading-relaxed italic mb-8">
              "{testimonials[active].text}"
            </blockquote>

            <div className="flex items-center justify-center gap-4">
              <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${testimonials[active].color} flex items-center justify-center text-black text-2xl font-black shadow-lg`}>
                {testimonials[active].initial}
              </div>
              <div className="text-left">
                <p className="text-white font-bold">{testimonials[active].name}</p>
                <p className="text-[#ffd700] text-sm">{testimonials[active].event}</p>
                <p className="text-gray-400 text-xs">{testimonials[active].city}</p>
              </div>
            </div>

            {/* Nav dots */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`rounded-full transition-all duration-300 ${i === active ? "w-8 h-2 bg-[#ffd700]" : "w-2 h-2 bg-gray-700 hover:bg-[#ffd700]"}`}
                />
              ))}
            </div>
          </div>

          {/* Prev / Next */}
          <div className="flex justify-center gap-4">
            <button
              onClick={() => setActive((active - 1 + testimonials.length) % testimonials.length)}
              className="w-12 h-12 rounded-full border border-[#ffd700]/60 text-[#ffd700] hover:bg-[#ffd700] hover:text-black transition-all duration-200 flex items-center justify-center text-xl font-bold"
            >
              ←
            </button>
            <button
              onClick={() => setActive((active + 1) % testimonials.length)}
              className="w-12 h-12 rounded-full border border-[#ffd700]/60 text-[#ffd700] hover:bg-[#ffd700] hover:text-black transition-all duration-200 flex items-center justify-center text-xl font-bold"
            >
              →
            </button>
          </div>
        </div>
      </section>

      {/* ── All Reviews Grid ── */}
      <section style={{ background: "#000000", padding: "64px 0", borderTop: "1px solid rgba(255,215,0,0.15)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-black">
              All <span style={{ color: "#ffd700" }}>Reviews</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map(({ name, event, rating, text, city, initial, color }) => (
              <div key={name} className="group bg-[#111111] border border-yellow-900/30 hover:border-[#ffd700]/40 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="flex gap-0.5 mb-4">
                  {Array(rating).fill(0).map((_, i) => (
                    <span key={i} className="text-[#ffd700] text-sm">★</span>
                  ))}
                </div>
                <p className="text-gray-300 text-sm leading-relaxed mb-5 italic">"{text}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-yellow-900/30">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${color} flex items-center justify-center text-black text-sm font-black flex-shrink-0`}>
                    {initial}
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">{name}</p>
                    <p className="text-[#ffd700] text-xs">{event}</p>
                    <p className="text-gray-400 text-xs">{city}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 border-t border-yellow-900/30 bg-black">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            Be Our Next <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffd700] to-[#b8860b]">Success Story</span>
          </h2>
          <p className="text-gray-300 mb-8">Join hundreds of happy clients who chose Royal King Events for their most special occasions.</p>
          <Link to="/contact" className="px-8 py-4 bg-gradient-to-r from-[#ffd700] to-[#b8860b] text-black font-bold rounded-full hover:from-yellow-300 hover:to-yellow-500 transform hover:scale-105 transition-all duration-300 shadow-xl shadow-yellow-500/25 inline-block">
            Plan Your Event →
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;
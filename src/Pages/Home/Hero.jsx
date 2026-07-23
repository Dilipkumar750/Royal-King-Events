import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

// Import all images
import weddingImg from "../../assets/hero1.png";
import galaImg from "../../assets/hero2.png";
import birthdayImg from "../../assets/hero3.png";
import decorImg from "../../assets/hero4.png";
import entranceImg from "../../assets/hero5.png";
import loungeImg from "../../assets/hero6.png";
import aboutImg from "../../assets/dj.png";
import testimonialImg from "../../assets/dj.png";
import statsBgImg from "../../assets/dj.png";
import ctaBgImg from "../../assets/dj.png";

// ─── Data ─────────────────────────────────────────────
const slides = [
  { image: weddingImg, tag: "Royal Weddings", title: "Where Love Meets", highlight: "Royal Grandeur", sub: "Crafting the most magical wedding experiences with elegance, beauty, and royal splendor that last a lifetime." },
  { image: galaImg, tag: "Corporate Events", title: "Elevate Your Brand", highlight: "With Class & Prestige", sub: "From product launches to gala dinners — we deliver corporate events that impress, inspire, and leave a lasting mark." },
  { image: birthdayImg, tag: "Birthday Celebrations", title: "Celebrate Every", highlight: "Milestone Royally", sub: "Every birthday deserves to be legendary. Let us craft a celebration tailored entirely to your personality and dreams." },
  { image: entranceImg, tag: "Grand Entrances", title: "A Majestic Welcome", highlight: "For Your Guests", sub: "Set the tone from the very first step. We design grand, immersive entrance walkways that make everyone feel like royalty." },
  { image: loungeImg, tag: "VIP Lounges", title: "Sleek & Sophisticated", highlight: "Afterparty Settings", sub: "Chill in style. Bespoke furniture, modern ambient lighting, and signature cocktail bar arrangements crafted to absolute perfection." },
];

const serviceHighlights = [
  { icon: "💍", title: "Royal Weddings", desc: "Timeless ceremonies & grand receptions", image: weddingImg },
  { icon: "🎂", title: "Birthday Galas", desc: "Unforgettable milestone celebrations", image: birthdayImg },
  { icon: "🏢", title: "Corporate Events", desc: "Professional & prestigious gatherings", image: galaImg },
  { icon: "🎉", title: "Private Parties", desc: "Exclusive & bespoke social events", image: decorImg },
];

const whyUs = [
  "End-to-end event planning & coordination",
  "Exclusive vendor & venue partnerships",
  "Bespoke décor & theme execution",
  "Dedicated event manager for every client",
  "On-day operations & crisis management",
];

const steps = [
  { num: "01", title: "Consultation", desc: "We understand your vision and requirements.", icon: "🎯" },
  { num: "02", title: "Planning", desc: "Our team crafts a personalized event blueprint.", icon: "📋" },
  { num: "03", title: "Execution", desc: "Flawless on-ground coordination by pros.", icon: "⚡" },
  { num: "04", title: "Perfection", desc: "Every moment made unforgettable.", icon: "✨" },
];

// ─── Component ──────────────────────────────────────
const Hero = () => {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimating(true);
      setTimeout(() => {
        setCurrent((prev) => (prev + 1) % slides.length);
        setAnimating(false);
      }, 600);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const slide = slides[current];

  return (
    <div className="bg-black text-white font-['Playfair_Display',serif]">

      {/* ── HERO BANNER ── */}
      <section className="relative w-full h-screen max-h-[100vh] overflow-hidden">
        {/* Image */}
        <div className={`absolute inset-0 transition-opacity duration-700 ${animating ? 'opacity-0' : 'opacity-100'}`}>
          <img 
            src={slide.image} 
            alt={slide.tag} 
            className="w-full h-full object-cover object-center" 
          />
          {/* Gradient overlays - Black & Gold only */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent via-30% to-black/80" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent via-50% to-transparent" />
          
          {/* Animated gold confetti particles - hidden on mobile */}
          <div className="hidden sm:block absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-10 left-1/4 w-2 h-2 bg-yellow-400/40 rounded-full animate-float" style={{ animationDelay: '0s' }} />
            <div className="absolute top-20 right-1/3 w-1.5 h-1.5 bg-yellow-400/30 rounded-full animate-float" style={{ animationDelay: '1s' }} />
            <div className="absolute top-40 left-1/2 w-2.5 h-2.5 bg-yellow-400/20 rounded-full animate-float" style={{ animationDelay: '2s' }} />
            <div className="absolute top-60 right-1/4 w-1.5 h-1.5 bg-yellow-400/25 rounded-full animate-float" style={{ animationDelay: '0.5s' }} />
            <div className="absolute top-80 left-1/3 w-2 h-2 bg-yellow-400/35 rounded-full animate-float" style={{ animationDelay: '1.5s' }} />
          </div>
        </div>

        {/* Slide dots with gold pulse */}
        <div className="absolute bottom-4 sm:bottom-7 left-1/2 -translate-x-1/2 flex gap-1.5 sm:gap-2 z-10 px-2">
          {slides.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setCurrent(i)} 
              className={`rounded-full border-none cursor-pointer transition-all duration-300 ${
                i === current 
                  ? "w-6 sm:w-8 h-2 sm:h-2.5 bg-gradient-to-r from-yellow-400 to-yellow-600 shadow-[0_0_20px_rgba(255,215,0,0.5)] animate-pulse-glow" 
                  : "w-2 sm:w-2.5 h-2 sm:h-2.5 bg-white/40 hover:bg-white/60"
              }`}
            />
          ))}
        </div>
      </section>

      {/* ── SLIDE CAPTION ── */}
      <section className="relative bg-gradient-to-b from-black via-[#0a0a0a] to-black py-12 sm:py-16 md:py-20 overflow-hidden">
        {/* Gold gradient orbs - hidden on mobile */}
        <div className="hidden md:block absolute -top-16 -left-16 w-[500px] h-[500px] bg-yellow-400/5 rounded-full blur-3xl animate-pulse-slow pointer-events-none" />
        <div className="hidden md:block absolute -bottom-16 -right-16 w-[500px] h-[500px] bg-yellow-400/5 rounded-full blur-3xl animate-pulse-slow-delay pointer-events-none" />
        
        {/* Gold sparkles - hidden on mobile */}
        <div className="hidden lg:block absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-yellow-400/30 rounded-full animate-sparkle" />
          <div className="absolute top-1/3 right-1/4 w-1.5 h-1.5 bg-yellow-400/20 rounded-full animate-sparkle" style={{ animationDelay: '1s' }} />
          <div className="absolute bottom-1/3 left-1/3 w-1 h-1 bg-yellow-400/25 rounded-full animate-sparkle" style={{ animationDelay: '2s' }} />
          <div className="absolute bottom-1/4 right-1/3 w-1.5 h-1.5 bg-yellow-400/15 rounded-full animate-sparkle" style={{ animationDelay: '0.5s' }} />
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center z-10">
          {/* Category pill with gold shimmer */}
          <div className={`inline-flex items-center gap-2 bg-gradient-to-br from-black/80 to-black/60 border border-yellow-400/30 rounded-full px-3 sm:px-5 py-1.5 sm:py-2 backdrop-blur-xl mb-4 sm:mb-7 transition-all duration-500 ${
            animating ? 'opacity-0 translate-y-1.5' : 'opacity-100 translate-y-0'
          }`}>
            <span className="w-1.5 sm:w-2 h-1.5 sm:h-2 bg-yellow-400 rounded-full inline-block animate-pulse" />
            <span className="text-yellow-400 text-[9px] sm:text-[11px] font-['Montserrat',sans-serif] font-bold tracking-[0.2em] sm:tracking-[0.25em] uppercase">{slide.tag}</span>
          </div>

          <h1 className={`font-['Playfair_Display',serif] text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.08] mb-4 sm:mb-6 transition-all duration-500 delay-100 ${
            animating ? 'opacity-0 translate-y-2.5' : 'opacity-100 translate-y-0'
          }`}>
            {slide.title.split(' ').slice(0, -1).join(' ')}<br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-600 bg-[length:200%_auto] text-transparent bg-clip-text animate-shimmer">
              {slide.highlight}
            </span>
          </h1>

          <p className={`font-['Inter',sans-serif] text-gray-300 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed px-2 sm:px-0 mb-6 sm:mb-10 transition-all duration-500 delay-200 ${
            animating ? 'opacity-0 translate-y-2.5' : 'opacity-100 translate-y-0'
          }`}>
            {slide.sub}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-3.5 justify-center items-center flex-wrap">
            <Link to="/contact" className="group w-full sm:w-auto px-5 sm:px-6 md:px-8 py-3 sm:py-3.5 bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 text-black font-['Montserrat',sans-serif] font-bold rounded-full no-underline text-sm sm:text-base shadow-[0_8px_28px_rgba(255,215,0,0.35)] hover:scale-105 hover:shadow-[0_12px_40px_rgba(255,215,0,0.5)] transition-all duration-300 inline-flex items-center justify-center gap-2">
              Plan Your Event 
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link to="/gallery" className="w-full sm:w-auto px-5 sm:px-6 md:px-8 py-3 sm:py-3.5 border border-yellow-400/45 text-yellow-400 font-['Montserrat',sans-serif] font-bold rounded-full no-underline text-sm sm:text-base bg-black/30 hover:bg-yellow-400/10 hover:border-yellow-400 transition-all duration-300 text-center">
              View Our Work
            </Link>
          </div>
        </div>
      </section>

      {/* ── SERVICE HIGHLIGHTS ── */}
      <section className="relative bg-gradient-to-b from-black via-[#0a0a0a] to-black py-12 sm:py-16 md:py-24 overflow-hidden">
        {/* Gold pattern - hidden on mobile */}
        <div className="hidden sm:block absolute inset-0 bg-[repeating-linear-gradient(45deg,rgba(255,215,0,0.02)_0px,rgba(255,215,0,0.02)_1px,transparent_1px,transparent_60px)] pointer-events-none" />
        
        {/* Gold floating orbs - hidden on mobile */}
        <div className="hidden lg:block absolute top-20 left-10 w-32 h-32 bg-yellow-400/5 rounded-full blur-2xl animate-float-slow pointer-events-none" />
        <div className="hidden lg:block absolute bottom-20 right-10 w-40 h-40 bg-yellow-400/5 rounded-full blur-2xl animate-float-slow-delay pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <div className="inline-flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
              <div className="h-px w-5 sm:w-8 md:w-10 bg-gradient-to-r from-transparent to-yellow-400" />
              <span className="font-['Montserrat',sans-serif] text-yellow-400 text-[9px] sm:text-[10px] md:text-[11px] font-bold tracking-[0.2em] sm:tracking-[0.3em] uppercase">What We Do</span>
              <div className="h-px w-5 sm:w-8 md:w-10 bg-gradient-to-l from-transparent to-yellow-400" />
            </div>
            <h2 className="font-['Playfair_Display',serif] text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold px-2">
              Events We <span className="text-yellow-400">Specialise In</span>
            </h2>
            <p className="font-['Inter',sans-serif] text-gray-400 max-w-md mx-auto mt-3 sm:mt-4 leading-relaxed text-sm sm:text-base px-4">
              From intimate gatherings to grand royal affairs — every event we plan is a masterpiece.
            </p>
          </div>

          <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5">
            {serviceHighlights.map(({ icon, title, desc, image }, index) => (
              <Link 
                to="/services" 
                key={title} 
                className="group block rounded-2xl overflow-hidden border border-yellow-400/10 bg-gradient-to-br from-black/80 to-black/60 no-underline hover:-translate-y-2 hover:shadow-2xl hover:shadow-yellow-400/5 transition-all duration-500 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative h-36 sm:h-40 md:h-44 lg:h-48 overflow-hidden">
                  <img 
                    src={image} 
                    alt={title} 
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />
                  <div className="absolute top-2 sm:top-3 right-2 sm:right-3 w-7 sm:w-8 md:w-9 h-7 sm:h-8 md:h-9 rounded-lg bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center text-base sm:text-lg shadow-lg transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                    {icon}
                  </div>
                  {/* Gold overlay on hover */}
                  <div className="absolute inset-0 bg-yellow-400/0 group-hover:bg-yellow-400/5 transition-colors duration-500" />
                </div>
                <div className="p-3 sm:p-4 md:p-5 pb-4 sm:pb-5 md:pb-6">
                  <div className="w-6 sm:w-8 h-0.5 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full mb-2 sm:mb-3 group-hover:w-8 sm:group-hover:w-12 transition-all duration-300" />
                  <h3 className="font-['Playfair_Display',serif] text-white font-bold text-sm sm:text-base md:text-lg mb-1 sm:mb-1.5 group-hover:text-yellow-400 transition-colors duration-300">{title}</h3>
                  <p className="font-['Inter',sans-serif] text-gray-400 text-xs sm:text-sm leading-relaxed">{desc}</p>
                </div>
                <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-yellow-400/30 transition-colors duration-300 pointer-events-none" />
              </Link>
            ))}
          </div>

          <div className="text-center mt-8 sm:mt-10 md:mt-12">
            <Link to="/services" className="group inline-flex items-center gap-2 text-yellow-400 font-['Montserrat',sans-serif] font-bold no-underline text-xs sm:text-sm px-4 sm:px-5 py-2 sm:py-2.5 border border-yellow-400/30 rounded-full hover:bg-yellow-400/5 hover:border-yellow-400 transition-all duration-300">
              See All Services 
              <svg className="w-3.5 sm:w-4 h-3.5 sm:h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="relative bg-black py-12 sm:py-16 md:py-24 overflow-hidden">
        {/* Background Image with overlay */}
        <div className="absolute inset-0">
          <img 
            src={aboutImg} 
            alt="About Us Background" 
            className="w-full h-full object-cover opacity-5"
          />
          <div className="absolute inset-0 bg-black/95" />
        </div>

        {/* Gold glow elements - hidden on mobile */}
        <div className="hidden lg:block absolute top-1/2 left-0 -translate-y-1/2 w-[600px] h-[600px] bg-yellow-400/5 rounded-full blur-3xl animate-pulse-slow pointer-events-none" />
        <div className="hidden lg:block absolute top-0 right-0 w-[500px] h-[500px] bg-yellow-400/5 rounded-full blur-3xl animate-pulse-slow-delay pointer-events-none" />
        
        {/* Gold rotating rings - hidden on mobile */}
        <div className="hidden xl:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-yellow-400/5 rounded-full animate-spin-slow pointer-events-none" />
        <div className="hidden xl:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-yellow-400/5 rounded-full animate-spin-slow-reverse pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 xl:gap-20 items-center">
            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-2 sm:gap-2.5 mb-3 sm:mb-4">
                <div className="w-4 sm:w-6 h-0.5 bg-gradient-to-r from-yellow-400 to-yellow-600" />
                <span className="font-['Montserrat',sans-serif] text-yellow-400 text-[9px] sm:text-[10px] md:text-[11px] font-bold tracking-[0.2em] sm:tracking-[0.25em] uppercase">Why Royal King</span>
              </div>
              <h2 className="font-['Playfair_Display',serif] text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-[1.15] mb-4 sm:mb-5">
                We Don't Just Plan Events —{" "}
                <span className="text-yellow-400">We Create Legends</span>
              </h2>
              <p className="font-['Inter',sans-serif] text-gray-300 leading-relaxed mb-6 sm:mb-8 text-sm sm:text-base">
                With over 12 years of experience and 500+ successfully executed events, Royal King Events has established itself as India's premier event management company.
              </p>
              <div className="flex flex-col gap-2.5 sm:gap-3 md:gap-3.5 mb-6 sm:mb-8 md:mb-10">
                {whyUs.map((item, index) => (
                  <div key={item} className="flex items-start sm:items-center gap-2.5 sm:gap-3 group animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className="w-4 sm:w-5 h-4 sm:h-5 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center flex-shrink-0 mt-0.5 sm:mt-0 transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                      <svg width="8" height="8" sm:width="10" sm:height="10" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="font-['Inter',sans-serif] text-gray-200 text-xs sm:text-sm md:text-base group-hover:text-white transition-colors duration-300">{item}</span>
                  </div>
                ))}
              </div>
              <Link to="/about" className="group inline-flex items-center justify-center sm:justify-start gap-2 w-full sm:w-auto px-5 sm:px-6 md:px-7 py-3 sm:py-3.5 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-['Montserrat',sans-serif] font-bold rounded-full no-underline text-sm sm:text-base shadow-[0_8px_24px_rgba(255,215,0,0.3)] hover:scale-105 hover:shadow-[0_12px_40px_rgba(255,215,0,0.5)] transition-all duration-300">
                Learn More About Us 
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>

            {/* Right: Steps */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mt-6 sm:mt-0">
              {steps.map(({ num, title, desc, icon }, index) => (
                <div 
                  key={num} 
                  className="group relative bg-gradient-to-br from-black/80 to-black/60 border border-yellow-400/10 rounded-xl p-4 sm:p-5 md:p-6 hover:-translate-y-1 hover:shadow-xl hover:shadow-yellow-400/5 transition-all duration-500 overflow-hidden animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-yellow-400 to-yellow-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                  <div className="text-xl sm:text-2xl md:text-3xl mb-1.5 sm:mb-2 transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">{icon}</div>
                  <p className="font-['Playfair_Display',serif] text-yellow-400 font-bold text-xl sm:text-2xl md:text-3xl leading-none mb-2 sm:mb-2.5 opacity-60 group-hover:opacity-100 transition-opacity duration-300">{num}</p>
                  <h4 className="font-['Playfair_Display',serif] text-white font-bold mb-1 sm:mb-2 text-sm sm:text-base group-hover:text-yellow-400 transition-colors duration-300">{title}</h4>
                  <p className="font-['Inter',sans-serif] text-gray-400 text-xs sm:text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIAL ── */}
      <section className="relative bg-gradient-to-b from-[#0a0a0a] via-black to-[#0a0a0a] py-12 sm:py-16 md:py-24 overflow-hidden">
        {/* Background Image with overlay */}
        <div className="absolute inset-0">
          <img 
            src={testimonialImg} 
            alt="Testimonial Background" 
            className="w-full h-full object-cover opacity-5"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/95 via-black/90 to-[#0a0a0a]/95" />
        </div>

        {/* Gold decorative elements - hidden on mobile */}
        <div className="hidden md:block absolute top-2 left-[4%] text-[100px] sm:text-[140px] md:text-[180px] leading-none text-yellow-400/5 font-serif pointer-events-none select-none animate-float-slow">"</div>
        <div className="hidden md:block absolute bottom-2 right-[4%] text-[100px] sm:text-[140px] md:text-[180px] leading-none text-yellow-400/5 font-serif pointer-events-none select-none animate-float-slow-delay">"</div>
        
        {/* Gold gradient orb - hidden on mobile */}
        <div className="hidden lg:block absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,215,0,0.05)_0%,transparent_70%)] animate-pulse-slow pointer-events-none" />
        <div className="hidden xl:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-yellow-400/5 rounded-full animate-spin-slow pointer-events-none" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center z-10">
          <div className="inline-flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6 md:mb-8">
            <div className="h-px w-5 sm:w-8 md:w-10 bg-gradient-to-r from-transparent to-yellow-400" />
            <span className="font-['Montserrat',sans-serif] text-yellow-400 text-[9px] sm:text-[10px] md:text-[11px] font-bold tracking-[0.2em] sm:tracking-[0.3em] uppercase">Client Love</span>
            <div className="h-px w-5 sm:w-8 md:w-10 bg-gradient-to-l from-transparent to-yellow-400" />
          </div>
          
          <blockquote className="font-['Playfair_Display',serif] text-base sm:text-lg md:text-xl lg:text-2xl text-gray-100 font-light italic leading-relaxed mb-6 sm:mb-8 md:mb-10 px-2 animate-fade-in">
            "Royal King Events transformed our wedding into a fairy tale. Every detail was perfect — from the floral arrangements to the lighting. Absolutely breathtaking!"
          </blockquote>
          
          <div className="flex items-center justify-center gap-3 sm:gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <div className="w-10 sm:w-12 md:w-14 h-10 sm:h-12 md:h-14 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center text-black font-['Playfair_Display',serif] font-bold text-base sm:text-lg md:text-xl shadow-[0_0_30px_rgba(255,215,0,0.3)] animate-pulse-glow">
              P
            </div>
            <div className="text-left">
              <p className="font-['Playfair_Display',serif] text-white font-bold text-xs sm:text-sm md:text-base">Priya &amp; Arjun Sharma</p>
              <p className="font-['Inter',sans-serif] text-yellow-400 text-[10px] sm:text-xs md:text-sm">Royal Wedding — December 2024</p>
            </div>
          </div>
          
          <div className="mt-6 sm:mt-8 md:mt-10">
            <Link to="/testimonials" className="group inline-flex items-center gap-2 text-yellow-400 font-['Montserrat',sans-serif] font-bold no-underline text-xs sm:text-sm px-4 sm:px-5 py-2 sm:py-2.5 border border-yellow-400/30 rounded-full bg-black/30 hover:bg-yellow-400/10 hover:border-yellow-400 transition-all duration-300">
              Read More Reviews 
              <svg className="w-3.5 sm:w-4 h-3.5 sm:h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="relative py-16 sm:py-20 md:py-28 overflow-hidden">
        {/* Background Image with overlay */}
        <div className="absolute inset-0">
          <img 
            src={ctaBgImg} 
            alt="Call to Action Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/70 to-black/95" />
        </div>

        {/* Gold decorative elements - hidden on mobile */}
        <div className="hidden lg:block absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-10 w-64 h-64 bg-yellow-400/5 rounded-full blur-2xl animate-float-slow" />
          <div className="absolute bottom-10 right-10 w-80 h-80 bg-yellow-400/5 rounded-full blur-2xl animate-float-slow-delay" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-yellow-400/5 rounded-full animate-spin-slow" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center z-10">
          <div className="inline-flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
            <div className="h-px w-5 sm:w-8 md:w-12 bg-gradient-to-r from-transparent to-yellow-400" />
            <span className="font-['Montserrat',sans-serif] text-yellow-400 text-[9px] sm:text-[10px] md:text-[11px] font-bold tracking-[0.2em] sm:tracking-[0.3em] uppercase">Let's Create Magic</span>
            <div className="h-px w-5 sm:w-8 md:w-12 bg-gradient-to-l from-transparent to-yellow-400" />
          </div>
          
          <h2 className="font-['Playfair_Display',serif] text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 px-2">
            Ready to Plan Your <br className="sm:hidden" />
            <span className="text-yellow-400">Dream Event?</span>
          </h2>
          
          <p className="font-['Inter',sans-serif] text-gray-300 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-6 sm:mb-8 md:mb-10 px-4">
            Let's turn your vision into reality. From intimate gatherings to grand celebrations, we're here to make every moment unforgettable.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
            <Link to="/contact" className="group w-full sm:w-auto px-6 sm:px-8 md:px-10 py-3.5 sm:py-4 bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 text-black font-['Montserrat',sans-serif] font-bold rounded-full no-underline text-sm sm:text-base shadow-[0_8px_32px_rgba(255,215,0,0.4)] hover:scale-105 hover:shadow-[0_12px_48px_rgba(255,215,0,0.6)] transition-all duration-300 inline-flex items-center justify-center gap-2">
              Start Planning Now
              <svg className="w-4 sm:w-5 h-4 sm:h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link to="/packages" className="w-full sm:w-auto px-6 sm:px-8 md:px-10 py-3.5 sm:py-4 border-2 border-yellow-400/40 text-yellow-400 font-['Montserrat',sans-serif] font-bold rounded-full no-underline text-sm sm:text-base bg-black/30 hover:bg-yellow-400/10 hover:border-yellow-400 transition-all duration-300 text-center">
              View Our Packages
            </Link>
          </div>

          {/* Decorative gold dots */}
          <div className="flex justify-center mt-6 sm:mt-8 md:mt-10 gap-2 sm:gap-3">
            {[...Array(3)].map((_, i) => (
              <div 
                key={i} 
                className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-yellow-400/30 animate-pulse"
                style={{ animationDelay: `${i * 0.3}s` }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Custom Animations ── */}
      <style>{`
        @keyframes shimmer {
          0% { background-position: 0% center; }
          100% { background-position: 200% center; }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        
        @keyframes float-slow-delay {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(15px); }
        }
        
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(255, 215, 0, 0.3); }
          50% { box-shadow: 0 0 40px rgba(255, 215, 0, 0.6); }
        }
        
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
        
        @keyframes pulse-slow-delay {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.8; }
        }
        
        @keyframes sparkle {
          0%, 100% { opacity: 0; transform: scale(0); }
          50% { opacity: 1; transform: scale(1); }
        }
        
        @keyframes spin-slow {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }
        
        @keyframes spin-slow-reverse {
          from { transform: translate(-50%, -50%) rotate(360deg); }
          to { transform: translate(-50%, -50%) rotate(0deg); }
        }
        
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes ping-slow {
          0% { transform: scale(1); opacity: 0.3; }
          50% { transform: scale(1.3); opacity: 0; }
          100% { transform: scale(1); opacity: 0; }
        }
        
        .animate-shimmer {
          animation: shimmer 3s linear infinite;
          background-size: 200% auto;
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-float-slow {
          animation: float-slow 4s ease-in-out infinite;
        }
        
        .animate-float-slow-delay {
          animation: float-slow-delay 4s ease-in-out infinite;
        }
        
        .animate-pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }
        
        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }
        
        .animate-pulse-slow-delay {
          animation: pulse-slow-delay 4s ease-in-out infinite 2s;
        }
        
        .animate-sparkle {
          animation: sparkle 3s ease-in-out infinite;
        }
        
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        
        .animate-spin-slow-reverse {
          animation: spin-slow-reverse 25s linear infinite;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
          opacity: 0;
        }
        
        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
        }
        
        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }
        
        .animate-ping-slow {
          animation: ping-slow 2s ease-in-out infinite;
        }

        /* Extra small devices (portrait phones) */
        @media (max-width: 360px) {
          .xs\\:grid-cols-2 {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
      `}</style>
    </div>
  );
};

export default Hero;
import React, { useState } from "react";
import { Link } from "react-router-dom";

import weddingImg from "../../assets/wedding.png";
import galaImg from "../../assets/gala.png";
import birthdayImg from "../../assets/birthday.png";
import decorImg from "../../assets/services.png";
import entranceImg from "../../assets/hero4.png";
import loungeImg from "../../assets/lounge.png";

// ─── Color tokens ─────────────────────────────────
const bgNavy = "linear-gradient(180deg, #000000 0%, #0c0b06 100%)";
const bgNavyR = "linear-gradient(180deg, #0c0b06 0%, #000000 100%)";
const bgDeep = "linear-gradient(135deg, #000000 0%, #161208 50%, #000000 100%)";
const bgCard = "linear-gradient(145deg, #121212 0%, #080808 100%)";
const bgCta = "linear-gradient(135deg, #0d0a02 0%, #000 60%, #1a1202 100%)";
const goldGrad = "linear-gradient(135deg, #ffd700 0%, #e8a000 50%, #b8860b 100%)";
const gold = "#ffd700";

const services = [
  {
    icon: "💍", title: "Royal Weddings", image: weddingImg,
    desc: "Transform your wedding day into an unforgettable royal affair. We handle venue scouting, décor, catering, entertainment and more.",
    features: ["Venue Selection", "Custom Bridal Décor", "Catering Coordination", "Photography & Video", "Live Entertainment", "Guest Hospitality"],
    tag: "Most Popular", accent: gold, accentGrad: goldGrad, glow: "rgba(255,215,0,0.12)",
  },
  {
    icon: "🎂", title: "Birthday Galas", image: birthdayImg,
    desc: "Celebrate life's milestones in grandeur. From first birthdays to golden jubilees — every age deserves a spectacular celebration.",
    features: ["Theme Conceptualization", "Custom Cake & Catering", "Entertainment & Games", "Decorations & Lighting", "Photography Sessions", "Return Gifts Setup"],
    tag: null, accent: "#60a5fa", accentGrad: "linear-gradient(135deg, #2563eb, #1e3a8a)", glow: "rgba(37,99,235,0.12)",
  },
  {
    icon: "🏢", title: "Corporate Events", image: galaImg,
    desc: "Elevate your brand with premium corporate gatherings. We ensure your events project professionalism and prestige.",
    features: ["Conference Management", "Product Launch Events", "Annual Day Celebrations", "Award Ceremonies", "Team Building", "Gala Dinners"],
    tag: null, accent: gold, accentGrad: goldGrad, glow: "rgba(255,215,0,0.12)",
  },
  {
    icon: "🎉", title: "Private Parties", image: decorImg,
    desc: "Exclusive social gatherings crafted with personal flair. Anniversary parties, retirement events, baby showers — we make every occasion special.",
    features: ["Anniversary Parties", "Engagement Ceremonies", "Baby Showers", "Retirement Events", "Family Reunions", "House Warming"],
    tag: null, accent: "#60a5fa", accentGrad: "linear-gradient(135deg, #2563eb, #1e3a8a)", glow: "rgba(37,99,235,0.12)",
  },
  {
    icon: "🚪", title: "Grand Entrances", image: entranceImg,
    desc: "Set the perfect tone from the very first step. We design grand, immersive entrance walkways that make every guest feel like royalty.",
    features: ["Themed Entrance Design", "Floral Arch Setup", "Red Carpet Arrangement", "Welcome Lighting", "Guest Reception Setup", "Photo Opportunity Zones"],
    tag: null, accent: gold, accentGrad: goldGrad, glow: "rgba(255,215,0,0.12)",
  },
  {
    icon: "🥂", title: "VIP Lounges", image: loungeImg,
    desc: "Bespoke afterparty and lounge setups with sleek furniture, ambient lighting, and signature cocktail bar arrangements.",
    features: ["Luxury Lounge Design", "Bar & Cocktail Setup", "Premium Furniture Hire", "Ambient Lighting", "DJ & Sound System", "VIP Service Staff"],
    tag: null, accent: "#60a5fa", accentGrad: "linear-gradient(135deg, #2563eb, #1e3a8a)", glow: "rgba(37,99,235,0.12)",
  },
];

const process = [
  { step: "01", title: "Consultation", desc: "We meet to understand your vision, budget, and requirements.", icon: "🎯", accentGrad: goldGrad },
  { step: "02", title: "Concept & Planning", desc: "Our team develops a tailored event plan with themes and timelines.", icon: "📋", accentGrad: "linear-gradient(135deg, #2563eb, #1e3a8a)" },
  { step: "03", title: "Vendor Coordination", desc: "We liaise with premium vendors to bring your vision to life.", icon: "🤝", accentGrad: goldGrad },
  { step: "04", title: "Flawless Execution", desc: "On the day, our team manages every detail so you simply enjoy.", icon: "✨", accentGrad: "linear-gradient(135deg, #2563eb, #1e3a8a)" },
];

const OurServices = () => {
  const [active, setActive] = useState(null);

  return (
    <div style={{ background: "#000", color: "#fff" }}>

      {/* ── BANNER ── */}
      <section style={{ position: "relative", width: "100%", height: "70vh", minHeight: "400px", overflow: "hidden" }}>
        <img src={decorImg} alt="Our Services Banner" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.8) 100%)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(15,15,15,0.4) 0%, transparent 60%)" }} />
      </section>

      {/* ── PAGE TITLE — Navy ── */}
      <section style={{ background: bgNavy, padding: "72px 0 64px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 100%, rgba(255,215,0,0.06) 0%, transparent 65%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: "-50px", left: "-50px", width: "300px", height: "300px", background: "radial-gradient(circle, rgba(255,215,0,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />
        
        {/* Animated gold ring background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-yellow-400/5 rounded-full animate-spin-slow pointer-events-none" />
        
        {/* Floating gold orbs */}
        <div className="absolute -top-16 -left-16 w-80 h-80 bg-yellow-500/5 rounded-full blur-3xl animate-float-slow pointer-events-none" />
        <div className="absolute -bottom-16 -right-16 w-80 h-80 bg-yellow-500/5 rounded-full blur-3xl animate-float-slow-delay pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 text-center" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(255,215,0,0.06)", border: "1px solid rgba(255,215,0,0.25)", color: gold, fontSize: "11px", fontWeight: 700, letterSpacing: "0.3em", textTransform: "uppercase", padding: "7px 20px", borderRadius: "50px", marginBottom: "20px" }}>✦ What We Offer ✦</div>
          <h1 style={{ fontSize: "clamp(2.5rem,7vw,5rem)", fontWeight: 900, marginBottom: "16px" }}>
            Our <span style={{ color: gold }}>Services</span>
          </h1>
          <p style={{ color: "#a3a3a3", fontSize: "1.05rem", maxWidth: "560px", margin: "0 auto 24px", lineHeight: 1.7 }}>
            A comprehensive range of luxury event planning services to make every occasion truly extraordinary.
          </p>
          <nav style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", fontSize: "13px" }}>
            <Link to="/" style={{ color: "#a3a3a3", textDecoration: "none" }}>Home</Link>
            <span style={{ color: "#374151" }}>/</span>
            <span style={{ color: gold }}>Services</span>
          </nav>
        </div>
      </section>

      {/* ── SERVICES GRID — Deep gradient ── */}
      <section style={{ background: bgDeep, padding: "96px 0", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 50%, rgba(255,215,0,0.03) 0%, transparent 70%)", pointerEvents: "none" }} />
        
        {/* Floating gold orb */}
        <div className="absolute top-1/4 right-10 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl animate-float-slow pointer-events-none" />
        
        {/* Gold sparkles */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-yellow-400/30 rounded-full animate-sparkle" />
          <div className="absolute bottom-1/3 right-1/4 w-1.5 h-1.5 bg-yellow-400/20 rounded-full animate-sparkle" style={{ animationDelay: '1s' }} />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "24px" }}>
            {services.map(({ icon, title, image, desc, features, tag, accent, accentGrad, glow }) => (
              <div
                key={title}
                onClick={() => setActive(active === title ? null : title)}
                style={{ background: bgCard, border: `1px solid ${active === title ? `${accent}40` : "rgba(255,255,255,0.06)"}`, borderRadius: "20px", overflow: "hidden", cursor: "pointer", transition: "all 0.35s", position: "relative", boxShadow: active === title ? `0 8px 40px ${glow}` : "none" }}
                className="group hover:-translate-y-2"
              >
                {/* Image */}
                <div style={{ position: "relative", height: "220px", overflow: "hidden" }}>
                  <img src={image} alt={title} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s" }} className="group-hover:scale-105" />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(7,10,18,0.95) 0%, transparent 55%)" }} />
                  {tag && (
                    <div style={{ position: "absolute", top: "12px", right: "12px", background: accentGrad, color: "#000", fontSize: "11px", fontWeight: 700, padding: "4px 12px", borderRadius: "50px" }}>{tag}</div>
                  )}
                  <div style={{ position: "absolute", bottom: "-18px", left: "24px", width: "44px", height: "44px", background: accentGrad, borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px", boxShadow: `0 4px 20px ${glow}`, zIndex: 2 }}>{icon}</div>
                </div>
                {/* Content */}
                <div style={{ padding: "32px 24px 24px" }}>
                  <div style={{ width: "28px", height: "3px", background: accentGrad, borderRadius: "2px", marginBottom: "14px" }} />
                  <h3 style={{ color: "#fff", fontWeight: 700, fontSize: "19px", marginBottom: "10px" }}>{title}</h3>
                  <p style={{ color: "#9ca3af", fontSize: "14px", lineHeight: 1.65, marginBottom: "16px" }}>{desc}</p>
                  {/* Features */}
                  <div style={{ overflow: "hidden", maxHeight: active === title ? "300px" : "0", opacity: active === title ? 1 : 0, transition: "all 0.4s ease" }}>
                    <ul style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "16px" }}>
                      {features.map((f) => (
                        <li key={f} style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", color: "#d1d5db" }}>
                          <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: accent, flexShrink: 0 }} />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button style={{ color: accent, fontSize: "13px", fontWeight: 700, background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                    {active === title ? "Show Less ↑" : "View Details ↓"}
                  </button>
                </div>
                {/* Bottom gradient line on hover */}
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "2px", background: accentGrad, transform: "scaleX(0)", transformOrigin: "left", transition: "transform 0.35s" }} className="group-hover:scale-x-100" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS — Navy reverse ── */}
      <section style={{ background: bgNavyR, padding: "96px 0", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(45deg, rgba(255,215,0,0.012) 0px, rgba(255,215,0,0.012) 1px, transparent 1px, transparent 60px)", pointerEvents: "none" }} />
        
        {/* Floating gold orb */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl animate-float-slow pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ textAlign: "center", marginBottom: "64px" }}>
            <p style={{ color: gold, fontSize: "11px", fontWeight: 700, letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "12px" }}>✦ How We Work ✦</p>
            <h2 style={{ fontSize: "clamp(2rem,5vw,3.5rem)", fontWeight: 900 }}>Our <span style={{ color: gold }}>Process</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" style={{ gap: "24px" }}>
            {process.map(({ step, title, desc, icon, accentGrad }) => (
              <div key={step} style={{ textAlign: "center", background: bgCard, borderRadius: "20px", padding: "36px 24px", border: "1px solid rgba(255,255,255,0.06)", position: "relative", overflow: "hidden" }}
                className="group"
              >
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "3px", background: accentGrad, transform: "scaleX(0)", transition: "transform 0.35s", transformOrigin: "left" }} className="group-hover:scale-x-100" />
                <div style={{ width: "64px", height: "64px", borderRadius: "50%", background: accentGrad, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", fontSize: "24px", boxShadow: `0 4px 20px rgba(255,215,0,0.2)` }}>{icon}</div>
                <div style={{ fontSize: "11px", color: gold, fontWeight: 900, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "8px" }}>{step}</div>
                <h3 style={{ color: "#fff", fontWeight: 700, fontSize: "16px", marginBottom: "10px" }}>{title}</h3>
                <p style={{ color: "#9ca3af", fontSize: "13px", lineHeight: 1.65 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA — gradient ── */}
      <section style={{ background: bgCta, padding: "80px 0", borderTop: "1px solid rgba(255,215,0,0.12)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, rgba(255,215,0,0.05) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 900, marginBottom: "16px" }}>
            Ready to Begin <span style={{ color: gold }}>Planning?</span>
          </h2>
          <p style={{ color: "#9ca3af", marginBottom: "36px", fontSize: "15px" }}>Get a free consultation with our expert event planning team today.</p>
          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link to="/contact" style={{ padding: "14px 32px", background: goldGrad, color: "#000", fontWeight: 700, borderRadius: "50px", textDecoration: "none", fontSize: "14px", boxShadow: "0 8px 24px rgba(255,215,0,0.35)" }}>Book a Free Consultation →</Link>
            <Link to="/packages" style={{ padding: "14px 32px", border: "1px solid rgba(255,215,0,0.4)", color: gold, fontWeight: 700, borderRadius: "50px", textDecoration: "none", fontSize: "14px", background: "rgba(255,215,0,0.04)" }}>View Packages</Link>
          </div>
        </div>
      </section>

      <style>{`
        .group-hover\\:-translate-y-2:is(.group:hover) { transform: translateY(-8px) !important; }
        .group-hover\\:scale-105:is(.group:hover *) { transform: scale(1.05) !important; }
        .group-hover\\:scale-x-100:is(.group:hover *) { transform: scaleX(1) !important; }
      `}</style>
    </div>
  );
};

export default OurServices;
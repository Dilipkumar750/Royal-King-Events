import React from "react";
import { Link } from "react-router-dom";

import weddingImg from "../../assets/wedding.png";
import decorImg from "../../assets/decor.png";
import loungeImg from "../../assets/lounge.png";

// ─── Color tokens ─────────────────────────────────
const bgNavy = "linear-gradient(180deg, #000000 0%, #0c0b06 100%)";
const bgNavyR = "linear-gradient(180deg, #0c0b06 0%, #000000 100%)";
const bgDeep = "linear-gradient(135deg, #000000 0%, #161208 50%, #000000 100%)";
const bgCard = "linear-gradient(145deg, #121212 0%, #080808 100%)";
const bgCardGold = "linear-gradient(145deg, #181206 0%, #080808 100%)";
const bgCta = "linear-gradient(135deg, #0d0a02 0%, #000 60%, #1a1202 100%)";
const goldGrad = "linear-gradient(135deg, #ffd700 0%, #e8a000 50%, #b8860b 100%)";
const platinumGrad = "linear-gradient(135deg, #ffffff 0%, #cbd5e1 50%, #94a3b8 100%)";
const silverGrad = "linear-gradient(135deg, #e2e8f0 0%, #94a3b8 100%)";
const bronzeGrad = "linear-gradient(135deg, #cd7f32 0%, #8a5a36 100%)";
const gold = "#ffd700";

const plans = [
  {
    name: "Silver",
    price: "₹49,999",
    period: "Starting from",
    icon: "🥈",
    image: loungeImg,
    desc: "Perfect for intimate gatherings and small celebrations with essential event services.",
    features: ["Up to 100 Guests", "Basic Décor Setup", "Event Coordinator", "Venue Assistance", "Catering Guidance", "Photography (4 Hours)", "Event Timeline", "Day-of Coordination"],
    excluded: ["Custom Theme Design", "Premium Vendor Access", "Videography", "Post-Event Report"],
    cta: "Get Started",
    popular: false,
    cardBg: bgCard,
    priceBg: bgNavy,
    priceColor: "#e5e7eb",
    accentGrad: "linear-gradient(135deg, #6b7280, #4b5563)",
    borderColor: "rgba(255,255,255,0.08)",
    ctaBg: "transparent",
    ctaBorder: "1px solid rgba(255,215,0,0.4)",
    ctaColor: gold,
    glow: "none",
  },
  {
    name: "Gold",
    price: "₹1,49,999",
    period: "Starting from",
    icon: "👑",
    image: decorImg,
    desc: "Our most popular package — the ultimate balance of luxury and value for grand celebrations.",
    features: ["Up to 300 Guests", "Custom Theme & Décor", "Dedicated Event Manager", "Premium Venue Selection", "Full Catering Coordination", "Photography & Videography", "Live Entertainment Setup", "Floral Arrangements", "Invitation Design", "Post-Event Report"],
    excluded: ["International Vendors"],
    cta: "Book This Package",
    popular: true,
    cardBg: bgCardGold,
    priceBg: "linear-gradient(135deg, #1a0d00 0%, #0d0800 100%)",
    priceColor: gold,
    accentGrad: goldGrad,
    borderColor: "rgba(255,215,0,0.35)",
    ctaBg: goldGrad,
    ctaBorder: "none",
    ctaColor: "#000",
    glow: "0 0 50px rgba(255,215,0,0.15)",
  },
  {
    name: "Platinum",
    price: "₹3,99,999",
    period: "Starting from",
    icon: "💎",
    image: weddingImg,
    desc: "The pinnacle of luxury — an all-inclusive royal experience for those who demand the very best.",
    features: ["Unlimited Guests", "Royal Theme Conceptualization", "Senior Event Director", "Premium Destination Venues", "Gourmet Multi-cuisine Catering", "Cinematic Photography & Film", "International Performers", "Luxury Floral Design", "Custom Invitations & Gifts", "Bridal Suite Management", "Security & VIP Protocol", "Complete Post-Event Support"],
    excluded: [],
    cta: "Plan Your Royal Event",
    popular: false,
    cardBg: "linear-gradient(145deg, #1a1e24 0%, #0a0c0e 100%)",
    priceBg: bgDeep,
    priceColor: "#e5e7eb",
    accentGrad: platinumGrad,
    borderColor: "rgba(255,255,255,0.2)",
    ctaBg: "transparent",
    ctaBorder: "1px solid rgba(255,255,255,0.4)",
    ctaColor: "#ffffff",
    glow: "0 0 40px rgba(255,255,255,0.08)",
  },
];

const addons = [
  { icon: "🎆", title: "Fireworks Display", price: "₹40,000", grad: goldGrad },
  { icon: "🎪", title: "Photo Booth Setup", price: "₹15,000", grad: silverGrad },
  { icon: "🎵", title: "Live Band", price: "₹50,000", grad: goldGrad },
  { icon: "🌺", title: "Floral Mandap", price: "₹30,000", grad: bronzeGrad },
  { icon: "🍽️", title: "Live Counters (5)", price: "₹20,000", grad: goldGrad },
];

const Packages = () => {
  return (
    <div style={{ background: "#000", color: "#fff" }}>

      {/* ── BANNER ── */}
      <section style={{ position: "relative", width: "100%", height: "70vh", minHeight: "400px", overflow: "hidden" }}>
        <img src={loungeImg} alt="Our Packages Banner" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.8) 100%)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(15,15,15,0.4) 0%, transparent 60%)" }} />
      </section>

      {/* ── PAGE TITLE — Navy ── */}
      <section style={{ background: bgNavy, padding: "72px 0 64px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 100%, rgba(255,215,0,0.06) 0%, transparent 65%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: "-50px", right: 0, width: "350px", height: "350px", background: "radial-gradient(circle at top right, rgba(255,215,0,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />
        
        {/* Animated gold ring background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-yellow-400/5 rounded-full animate-spin-slow pointer-events-none" />
        
        {/* Floating gold orbs */}
        <div className="absolute -top-16 -left-16 w-80 h-80 bg-yellow-500/5 rounded-full blur-3xl animate-float-slow pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 text-center" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "16px", marginBottom: "20px" }}>
            <div style={{ height: "1px", width: "50px", background: "linear-gradient(90deg, transparent, #ffd700)" }} />
            <span style={{ color: gold, fontSize: "11px", fontWeight: 700, letterSpacing: "0.35em", textTransform: "uppercase" }}>Pricing Plans</span>
            <div style={{ height: "1px", width: "50px", background: "linear-gradient(90deg, #ffd700, transparent)" }} />
          </div>
          <h1 style={{ fontSize: "clamp(2.5rem,7vw,5rem)", fontWeight: 900, marginBottom: "16px" }}>
            Our <span style={{ color: gold }}>Packages</span>
          </h1>
          <p style={{ color: "#a3a3a3", fontSize: "1.05rem", maxWidth: "560px", margin: "0 auto 24px", lineHeight: 1.7 }}>
            Transparent pricing, premium delivery. Choose the package that fits your dream event perfectly.
          </p>
          <nav style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", fontSize: "13px" }}>
            <Link to="/" style={{ color: "#a3a3a3", textDecoration: "none" }}>Home</Link>
            <span style={{ color: "#374151" }}>/</span>
            <span style={{ color: gold }}>Packages</span>
          </nav>
        </div>
      </section>

      {/* ── PRICING CARDS — Deep gradient ── */}
      <section style={{ background: bgDeep, padding: "96px 0", position: "relative", overflow: "hidden" }}>
        {/* Dual glow */}
        <div style={{ position: "absolute", top: "50%", left: 0, transform: "translateY(-50%)", width: "400px", height: "400px", background: "radial-gradient(circle, rgba(255,215,0,0.05) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: 0, right: 0, width: "400px", height: "400px", background: "radial-gradient(circle at top right, rgba(255,215,0,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />
        
        {/* Floating gold orbs */}
        <div className="absolute top-1/4 right-10 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl animate-float-slow pointer-events-none" />
        <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl animate-float-slow-delay pointer-events-none" />
        
        {/* Gold sparkles */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-1 h-1 bg-yellow-400/35 rounded-full animate-sparkle" />
          <div className="absolute bottom-1/3 right-1/4 w-1.5 h-1.5 bg-yellow-400/25 rounded-full animate-sparkle" style={{ animationDelay: '1s' }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{ position: "relative", zIndex: 1 }}>
          <div className="grid grid-cols-1 lg:grid-cols-3" style={{ gap: "24px", alignItems: "start" }}>
            {plans.map(({ name, price, period, icon, image, desc, features, excluded, cta, popular, cardBg, priceBg, priceColor, accentGrad, borderColor, ctaBg, ctaBorder, ctaColor, glow }) => (
              <div key={name} style={{
                border: `1px solid ${borderColor}`, borderRadius: "24px", overflow: "hidden",
                background: cardBg, transition: "all 0.35s",
                transform: popular ? "scale(1.03)" : "scale(1)",
                boxShadow: glow,
                position: "relative",
              }}
                className="hover:-translate-y-2"
              >
                {popular && (
                  <div style={{ background: goldGrad, padding: "8px", textAlign: "center", color: "#000", fontSize: "11px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase" }}>
                    ⭐ Most Popular
                  </div>
                )}

                {/* Image */}
                <div style={{ position: "relative", height: "180px", overflow: "hidden" }}>
                  <img src={image} alt={name} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s" }} className="hover:scale-105" />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(7,10,18,0.95) 0%, transparent 55%)" }} />
                  <div style={{ position: "absolute", bottom: "12px", left: "16px", display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ fontSize: "22px" }}>{icon}</span>
                    <span style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(8px)", border: `1px solid ${borderColor}`, color: priceColor, fontSize: "12px", fontWeight: 700, padding: "4px 12px", borderRadius: "50px" }}>{name} Tier</span>
                  </div>
                </div>

                {/* Price */}
                <div style={{ background: priceBg, padding: "24px 28px", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <div style={{ height: "3px", background: accentGrad, borderRadius: "2px", marginBottom: "14px", width: "40px" }} />
                  <p style={{ color: "#9ca3af", fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "4px" }}>{period}</p>
                  <p style={{ color: priceColor, fontWeight: 900, fontSize: "2.5rem", lineHeight: 1 }}>{price}</p>
                  <p style={{ color: "#a3a3a3", fontSize: "13px", marginTop: "10px", lineHeight: 1.5 }}>{desc}</p>
                </div>

                {/* Features */}
                <div style={{ padding: "28px" }}>
                  <p style={{ color: "#9ca3af", fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "16px" }}>What's Included</p>
                  <ul style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "20px" }}>
                    {features.map((f) => (
                      <li key={f} style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "13px", color: "#d1d5db" }}>
                        <div style={{ width: "18px", height: "18px", borderRadius: "50%", background: accentGrad, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                          <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round"><path d="M5 13l4 4L19 7" /></svg>
                        </div>
                        {f}
                      </li>
                    ))}
                    {excluded.map((f) => (
                      <li key={f} style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "13px", color: "#4b5563", textDecoration: "line-through" }}>
                        <div style={{ width: "18px", height: "18px", borderRadius: "50%", background: "#1f2937", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                          <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="#4b5563" strokeWidth="2.5" strokeLinecap="round"><path d="M6 18L18 6M6 6l12 12" /></svg>
                        </div>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact" style={{
                    display: "block", textAlign: "center", padding: "14px",
                    background: ctaBg, border: ctaBorder || "none",
                    color: ctaColor, fontWeight: 700, borderRadius: "50px", textDecoration: "none",
                    fontSize: "14px", transition: "all 0.3s",
                    boxShadow: popular ? "0 8px 20px rgba(255,215,0,0.3)" : "none",
                  }}>{cta} →</Link>
                </div>
              </div>
            ))}
          </div>
          <p style={{ textAlign: "center", color: "#9ca3af", fontSize: "13px", marginTop: "32px" }}>
            * All packages are fully customizable. Prices vary by city, date, and guest count.{" "}
            <Link to="/contact" style={{ color: gold, textDecoration: "underline" }}>Contact us for a quote →</Link>
          </p>
        </div>
      </section>

      {/* ── ADD-ONS — Navy reverse ── */}
      <section style={{ background: bgNavyR, padding: "80px 0", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(45deg, rgba(255,215,0,0.012) 0px, rgba(255,215,0,0.012) 1px, transparent 1px, transparent 60px)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle, rgba(255,215,0,0.04) 0%, transparent 70%)", pointerEvents: "none" }} />
        
        {/* Floating gold orb */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl animate-float-slow pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ textAlign: "center", marginBottom: "52px" }}>
            <p style={{ color: gold, fontSize: "11px", fontWeight: 700, letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "12px" }}>✦ Enhance Your Event ✦</p>
            <h2 style={{ fontSize: "clamp(2rem,5vw,3.5rem)", fontWeight: 900 }}>Premium <span style={{ color: gold }}>Add-Ons</span></h2>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "16px" }}>
            {addons.map(({ icon, title, price, grad }) => (
              <div key={title} style={{ background: bgCard, border: "1px solid rgba(255,255,255,0.06)", borderRadius: "18px", padding: "28px 32px", textAlign: "center", minWidth: "160px", transition: "all 0.3s", position: "relative", overflow: "hidden" }}
                className="group hover:-translate-y-2"
              >
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "3px", background: grad }} />
                <div style={{ fontSize: "32px", marginBottom: "12px", transition: "transform 0.3s" }} className="group-hover:scale-110">{icon}</div>
                <p style={{ color: "#e5e7eb", fontSize: "14px", fontWeight: 600, marginBottom: "6px" }}>{title}</p>
                <p style={{ fontWeight: 700, fontSize: "15px", background: grad, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: bgCta, padding: "80px 0", borderTop: "1px solid rgba(255,215,0,0.12)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, rgba(255,215,0,0.05) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div style={{ fontSize: "40px", marginBottom: "20px" }}>💬</div>
          <h2 style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 900, marginBottom: "16px" }}>
            Need a <span style={{ color: gold }}>Custom Quote?</span>
          </h2>
          <p style={{ color: "#a3a3a3", marginBottom: "36px", fontSize: "15px", lineHeight: 1.7 }}>Every event is unique. Tell us your vision and we'll craft the perfect plan.</p>
          <Link to="/contact" style={{ display: "inline-block", padding: "16px 40px", background: goldGrad, color: "#000", fontWeight: 700, borderRadius: "50px", textDecoration: "none", fontSize: "15px", boxShadow: "0 8px 32px rgba(255,215,0,0.4)" }}>
            Request Custom Quote →
          </Link>
        </div>
      </section>

      <style>{`
        .hover\\:-translate-y-2:hover { transform: translateY(-8px) !important; }
        .hover\\:scale-105:hover { transform: scale(1.05) !important; }
        .group-hover\\:-translate-y-2:is(.group:hover) { transform: translateY(-8px) !important; }
        .group-hover\\:scale-110:is(.group:hover *) { transform: scale(1.1) !important; }
      `}</style>
    </div>
  );
};

export default Packages;
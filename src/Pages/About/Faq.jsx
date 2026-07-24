import React, { useState } from "react";
import { Link } from "react-router-dom";

// Import real event assets
import loungeImg from "../../assets/faq-banner.png";
import faqImage from "../../assets/dj1.jpg"; // Add this image for FAQ section

const faqs = [
  {
    cat: "General",
    q: "What types of events does Royal King Events manage?",
    a: "We specialize in weddings, birthday celebrations, corporate events, private parties, anniversary dinners, graduation ceremonies, and cultural/religious events. We handle events of all scales — from intimate gatherings of 50 to grand affairs of 1000+ guests.",
  },
  {
    cat: "General",
    q: "How far in advance should I book your services?",
    a: "We recommend booking at least 3–6 months in advance for weddings and large events, and 1–2 months for smaller events. During peak seasons (October–March), earlier booking is highly advisable to secure your preferred date and vendors.",
  },
  {
    cat: "Planning",
    q: "How does the event planning process work?",
    a: "It begins with a free consultation where we understand your vision, budget, and requirements. We then create a customized event plan, coordinate with vendors, and manage everything through to flawless execution on your event day — so you can simply enjoy.",
  },
  {
    cat: "Planning",
    q: "Can I customize a package to suit my specific needs?",
    a: "Absolutely! All our packages are fully customizable. We can add or remove services, adjust the scale, and tailor every element to your unique requirements and budget. Just share your vision and we'll make it a reality.",
  },
  {
    cat: "Pricing",
    q: "How are your services priced?",
    a: "Our pricing depends on the type of event, guest count, venue, services required, and city. We offer packages starting from ₹49,999 for basic events to ₹3,99,999+ for luxury platinum events. We provide transparent, itemized quotes with no hidden charges.",
  },
  {
    cat: "Pricing",
    q: "Do you require a booking deposit?",
    a: "Yes, we require a 30% advance deposit to confirm your booking and begin planning. The remaining balance is divided into milestones — typically 40% one month before the event and 30% on the event day.",
  },
  {
    cat: "Pricing",
    q: "What is your cancellation and refund policy?",
    a: "Cancellations made 90+ days before the event receive a 75% refund of the deposit. Cancellations 30–90 days before receive 50%, and within 30 days, the deposit is non-refundable. We always encourage rescheduling over cancellation.",
  },
  {
    cat: "Logistics",
    q: "Do you manage destination events and weddings?",
    a: "Yes, we specialize in destination weddings and events across India. We have strong vendor networks in popular destinations like Goa, Jaipur, Kerala, Udaipur, and Shimla — and can coordinate all logistics including travel and accommodation for guests.",
  },
  {
    cat: "Logistics",
    q: "How do you handle last-minute changes or emergencies on event day?",
    a: "Our experienced team is trained in crisis management. Every event has a dedicated Event Director and a contingency plan. We carry backup supplies for décor, have alternate vendor contacts, and are equipped to handle any situation calmly and efficiently.",
  },
  {
    cat: "Logistics",
    q: "Do you provide catering services?",
    a: "We do not directly provide catering but work with a curated network of premium caterers. We coordinate with them based on your cuisine preferences, dietary requirements, and budget — ensuring seamless integration with the overall event experience.",
  },
];

const categories = ["All", "General", "Planning", "Pricing", "Logistics"];

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [filter, setFilter] = useState("All");

  const filtered = filter === "All" ? faqs : faqs.filter((f) => f.cat === filter);

  return (
    <div style={{ backgroundColor: "#0a0a0a", color: "#ffffff" }}>
      {/* ── Page Banner ── */}
      <section className="relative w-full overflow-hidden" style={{ height: "70vh", minHeight: "300px" }}>
        <img src={loungeImg} alt="FAQ Banner" className="w-full h-full object-cover object-center" style={{ display: "block" }} />
        {/* Overlay for better text readability */}
        <div style={{
          position: "absolute",
          inset: 0,
        }} />
      </section>

      {/* ── Page Title ── */}
      <section style={{ 
        backgroundColor: "#0a0a0a", 
        padding: "48px 0 40px",
        position: "relative",
        overflow: "hidden"
      }}>
        {/* Animated gold ring background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-yellow-400/5 rounded-full animate-spin-slow pointer-events-none" />
        
        {/* Floating gold orbs */}
        <div className="absolute -top-16 -left-16 w-80 h-80 bg-yellow-500/5 rounded-full blur-3xl animate-float-slow pointer-events-none" />
        <div className="absolute -bottom-16 -right-16 w-80 h-80 bg-yellow-500/5 rounded-full blur-3xl animate-float-slow-delay pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p style={{ 
            color: "#ffd700", 
            fontSize: "12px", 
            fontWeight: 600, 
            letterSpacing: "0.3em", 
            textTransform: "uppercase", 
            marginBottom: "8px" 
          }}>
            ✦ Got Questions? ✦
          </p>
          <h1 style={{ 
            fontSize: "clamp(2rem, 4vw, 3.5rem)", 
            fontWeight: 900, 
            marginBottom: "12px",
            background: "linear-gradient(to right, #ffffff, #ffd700)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent"
          }}>
            Frequently Asked Questions
          </h1>
          <p style={{ color: "#a0a0a0", fontSize: "16px", maxWidth: "600px", margin: "0 auto" }}>
            Find answers to the most common questions about our services, planning process, and pricing.
          </p>
          <nav style={{ 
            display: "flex", 
            alignItems: "center", 
            justifyContent: "center", 
            gap: "8px", 
            fontSize: "13px", 
            marginTop: "16px" 
          }}>
            <Link to="/" style={{ color: "#a3a3a3", textDecoration: "none" }} className="hover:text-[#ffd700]">
              Home
            </Link>
            <span style={{ color: "#4b5563" }}>/</span>
            <span style={{ color: "#ffd700" }}>FAQ</span>
          </nav>
        </div>
      </section>

      {/* ── FAQ Content with Left-Right Layout ── */}
      <section style={{ backgroundColor: "#0a0a0a", padding: "60px 0", position: "relative", overflow: "hidden" }}>
        {/* Floating gold orb */}
        <div className="absolute top-1/4 right-10 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl animate-float-slow pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            {/* Left Side - FAQ Accordion */}
            <div>
              {/* Category filters */}
              <div style={{ 
                display: "flex", 
                flexWrap: "wrap", 
                gap: "10px", 
                marginBottom: "32px" 
              }}>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => { setFilter(cat); setOpenIndex(null); }}
                    style={{
                      padding: "6px 20px",
                      borderRadius: "50px",
                      fontSize: "12px",
                      fontWeight: 700,
                      cursor: "pointer",
                      border: `1px solid ${filter === cat ? "#ffd700" : "rgba(255, 215, 0, 0.2)"}`,
                      backgroundColor: filter === cat ? "rgba(255, 215, 0, 0.15)" : "transparent",
                      color: filter === cat ? "#ffd700" : "#a3a3a3",
                      transition: "all 0.3s ease"
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Accordion */}
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {filtered.map((faq, i) => (
                  <div
                    key={i}
                    style={{
                      border: `1px solid ${openIndex === i ? "rgba(255, 215, 0, 0.4)" : "rgba(255, 215, 0, 0.1)"}`,
                      borderRadius: "12px",
                      overflow: "hidden",
                      backgroundColor: "#141414",
                      transition: "all 0.3s ease",
                    }}
                  >
                    <button
                      onClick={() => setOpenIndex(openIndex === i ? null : i)}
                      style={{
                        width: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                        padding: "16px 20px",
                        textAlign: "left",
                        background: "transparent",
                        border: "none",
                        cursor: "pointer"
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "10px", flex: 1 }}>
                        <span style={{ 
                          color: "#ffd700", 
                          fontSize: "10px", 
                          fontWeight: 700, 
                          textTransform: "uppercase", 
                          letterSpacing: "0.1em", 
                          border: "1px solid rgba(255, 215, 0, 0.2)", 
                          padding: "2px 8px", 
                          borderRadius: "50px", 
                          flexShrink: 0 
                        }}>
                          {faq.cat}
                        </span>
                        <span style={{ color: "#ffffff", fontWeight: 600, fontSize: "14px", lineHeight: 1.4 }}>
                          {faq.q}
                        </span>
                      </div>
                      <div style={{
                        width: "24px",
                        height: "24px",
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        border: "1px solid rgba(255, 215, 0, 0.3)",
                        color: "#ffd700",
                        backgroundColor: openIndex === i ? "#ffd700" : "transparent",
                        transition: "all 0.3s ease",
                        transform: openIndex === i ? "rotate(180deg)" : "rotate(0)"
                      }}>
                        <svg 
                          style={{ 
                            width: "10px", 
                            height: "10px", 
                            stroke: openIndex === i ? "#000000" : "#ffd700" 
                          }} 
                          fill="none" 
                          viewBox="0 0 24 24" 
                          strokeWidth="3"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </button>
                    <div style={{
                      overflow: "hidden",
                      maxHeight: openIndex === i ? "200px" : "0",
                      opacity: openIndex === i ? 1 : 0,
                      transition: "all 0.4s ease-in-out"
                    }}>
                      <p style={{ padding: "0 20px 16px", color: "#a0a0a0", fontSize: "13px", lineHeight: 1.6 }}>
                        {faq.a}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side - Image */}
            <div style={{ position: "sticky", top: "30px" }}>
              <div style={{
                borderRadius: "16px",
                overflow: "hidden",
                background: "linear-gradient(135deg, #1a1a1a, #0a0a0a)",
                border: "1px solid rgba(255, 215, 0, 0.1)",
              }}>
                <img 
                  src={faqImage} 
                  alt="Event Planning" 
                  style={{ 
                    width: "100%", 
                    height: "500px", 
                    objectFit: "cover",
                    display: "block"
                  }} 
                />
                <div style={{ padding: "24px", textAlign: "center" }}>
                  <h3 style={{ color: "#ffd700", fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>
                    Expert Event Planning
                  </h3>
                  <p style={{ color: "#a0a0a0", fontSize: "14px", lineHeight: 1.6 }}>
                    From concept to execution, we handle every detail with precision and care.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Still Have Questions with BG Image ── */}
      <section style={{ 
        position: "relative",
        padding: "60px 0",
        backgroundImage: "url('https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed"
      }}>
        {/* Dark overlay */}
        <div style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(135deg, rgba(49, 49, 49, 0.85), rgba(0,0,0,0.7))",
        }} />
        
        <div className="max-w-3xl mx-auto px-4 text-center" style={{ position: "relative", zIndex: 1 }}>
          <h2 style={{ 
            fontSize: "clamp(1.5rem, 3vw, 2.2rem)", 
            fontWeight: 900, 
            marginBottom: "12px",
            color: "#ffffff"
          }}>
            Still Have <span style={{ color: "#ffd700" }}>Questions?</span>
          </h2>
          <p style={{ color: "#d0d0d0", marginBottom: "28px", fontSize: "15px", lineHeight: 1.6, maxWidth: "500px", margin: "0 auto 28px" }}>
            Our team is always happy to help. Reach out to us and we'll get back to you within 24 hours.
          </p>
          <div style={{ 
            display: "flex", 
            gap: "14px", 
            justifyContent: "center", 
            flexWrap: "wrap" 
          }}>
            <Link to="/contact" style={{ 
              padding: "12px 28px", 
              background: "linear-gradient(135deg, #ffd700, #b8860b)", 
              color: "#000000", 
              fontWeight: 700, 
              borderRadius: "50px", 
              textDecoration: "none", 
              fontSize: "13px", 
              boxShadow: "0 4px 20px rgba(255, 215, 0, 0.3)",
              transition: "transform 0.3s ease",
              display: "inline-block"
            }}
            onMouseEnter={(e) => e.target.style.transform = "scale(1.05)"}
            onMouseLeave={(e) => e.target.style.transform = "scale(1)"}
            >
              Contact Our Team →
            </Link>
            <a href="tel:+918870205621" style={{ 
              padding: "12px 28px", 
              border: "1px solid rgba(255, 215, 0, 0.4)", 
              color: "#ffd700", 
              fontWeight: 700, 
              borderRadius: "50px", 
              textDecoration: "none", 
              fontSize: "13px",
              transition: "all 0.3s ease",
              display: "inline-block",
              backgroundColor: "rgba(0,0,0,0.3)"
            }}
            onMouseEnter={(e) => { e.target.style.backgroundColor = "rgba(255,215,0,0.1)"; e.target.style.borderColor = "#ffd700"; }}
            onMouseLeave={(e) => { e.target.style.backgroundColor = "rgba(0,0,0,0.3)"; e.target.style.borderColor = "rgba(255, 215, 0, 0.4)"; }}
            >
              📞 Call Us Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Faq;
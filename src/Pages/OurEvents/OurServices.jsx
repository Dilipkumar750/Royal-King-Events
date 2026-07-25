import React, { useState } from "react";
import { Link } from "react-router-dom";

import { FaArrowRight, FaCheck } from "react-icons/fa";
import weddingImg from "../../assets/event4.jpg";
import galaImg from "../../assets/corporate-event.jpg";
import birthdayImg from "../../assets/birthday1.webp";
import decorImg from "../../assets/services.png";
import loungeImg from "../../assets/lounge.png";
import ctabg from "../../assets/hero1.png";
import collegeImg from "../../assets/college-event.jpg"
import privateImg from "../../assets/private-party.avif"
import vipImg from "../../assets/vip-lounge.jpg"
import djImg from "../../assets/dj-party.jpg"
import entranceImg from "../../assets/entranceImg.png"
// ─── Color tokens ─────────────────────────────────
const bgNavy = "linear-gradient(180deg, #000000 0%, #0c0b06 100%)";
const bgNavyR = "linear-gradient(180deg, #0c0b06 0%, #000000 100%)";
const bgDeep = "linear-gradient(135deg, #000000 0%, #161208 50%, #000000 100%)";
const bgCard = "linear-gradient(145deg, #121212 0%, #080808 100%)";
const bgCta = "linear-gradient(135deg, #0d0a02 0%, #000 60%, #1a1202 100%)";
const goldGrad = "linear-gradient(135deg, #ffd700 0%, #e8a000 50%, #b8860b 100%)";
const gold = "#ffd700";

// ─── SERVICES DATA ──────────────────────────────
const services = [
  {
    id: 1,
    title: "Royal Weddings",
    image: weddingImg,
    bgGradient: "linear-gradient(135deg, rgba(255,215,0,0.15), rgba(184,134,11,0.05))",
    borderColor: "#ffd700",
    tag: "Most Popular",
    desc: "Transform your wedding day into an unforgettable royal affair with our comprehensive wedding planning services.",
    features: [
      "Bespoke Venue Selection",
      "Custom Bridal & Groom Décor",
      "Exclusive Catering & Menu Design",
      "Professional Photography & Cinematography",
      "Live Music & Entertainment",
      "Guest Experience & Hospitality"
    ]
  },
  {
    id: 2,
    title: "Birthday Parties",
    image: birthdayImg,
    bgGradient: "linear-gradient(135deg, rgba(244,114,182,0.15), rgba(236,72,153,0.05))",
    borderColor: "#f472b6",
    tag: "Family Favorite",
    desc: "Celebrate life's milestones in spectacular style with themed parties that create lasting memories.",
    features: [
      "Theme Conceptualization",
      "Custom Cake & Dessert Tables",
      "Entertainment & Game Zones",
      "Balloon & Décor Installations",
      "Photography & Photo Booths",
      "Kids Entertainment & Activities"
    ]
  },
  {
    id: 3,
    title: "Corporate Events",
    image: galaImg,
    bgGradient: "linear-gradient(135deg, rgba(96,165,250,0.15), rgba(59,130,246,0.05))",
    borderColor: "#60a5fa",
    tag: "Premium Service",
    desc: "Elevate your brand with premium corporate events that leave a lasting impression on all attendees.",
    features: [
      "Conference & Seminar Management",
      "Product Launch Events",
      "Annual Day Celebrations",
      "Award Ceremonies & Galas",
      "Team Building Activities",
      "Executive Retreats"
    ]
  },
  {
    id: 4,
    title: "College Events",
    image: collegeImg,
    bgGradient: "linear-gradient(135deg, rgba(167,139,250,0.15), rgba(124,58,237,0.05))",
    borderColor: "#a78bfa",
    tag: "Youth Energy",
    desc: "Create memorable college experiences with events that capture the energy and spirit of student life.",
    features: [
      "Freshers' Welcome Parties",
      "Graduation Celebrations",
      "College Fest Management",
      "Campus Events & Activities",
      "Student Union Events",
      "Cultural Festivals"
    ]
  },
  {
    id: 5,
    title: "Private Parties",
    image: privateImg,
    bgGradient: "linear-gradient(135deg, rgba(52,211,153,0.15), rgba(16,185,129,0.05))",
    borderColor: "#34d399",
    tag: "For Every Occasion",
    desc: "Exclusive social gatherings crafted with personal flair for every special moment in your life.",
    features: [
      "Anniversary Celebrations",
      "Engagement Ceremonies",
      "Baby Showers & Gender Reveals",
      "Retirement Parties",
      "Family Reunions",
      "House Warming Events"
    ]
  },
  {
    id: 6,
    title: "VIP Lounges",
    image: vipImg,
    bgGradient: "linear-gradient(135deg, rgba(251,191,36,0.15), rgba(245,158,11,0.05))",
    borderColor: "#fbbf24",
    tag: "Luxury Experience",
    desc: "Bespoke lounge experiences with premium setup, exclusive ambiance, and top-tier service.",
    features: [
      "Luxury Lounge Design",
      "Premium Bar & Cocktail Setup",
      "Exclusive Furniture Hire",
      "Ambient Lighting Design",
      "DJ & Sound System",
      "VIP Service Staff"
    ]
  },
  {
    id: 7,
    title: "DJ Parties",
    image: djImg,
    bgGradient: "linear-gradient(135deg, rgba(251,146,60,0.15), rgba(249,115,22,0.05))",
    borderColor: "#fb923c",
    tag: "Let's Party!",
    desc: "Turn up the energy with professional DJ services, lighting, and sound systems for the perfect party atmosphere.",
    features: [
      "Professional DJ Services",
      "Custom Playlist Creation",
      "State-of-the-Art Sound Systems",
      "LED Lighting & Effects",
      "VJ & Visual Effects",
      "MC & Host Services"
    ]
  },
  {
    id: 8,
    title: "Event Decoration",
    image: decorImg,
    bgGradient: "linear-gradient(135deg, rgba(232,121,249,0.15), rgba(217,70,239,0.05))",
    borderColor: "#e879f9",
    tag: "Visual Magic",
    desc: "Stunning décor designs that transform any venue into a magical space with visual masterpieces.",
    features: [
      "Custom Theme Development",
      "Floral Arrangements",
      "Balloon Decoration",
      "Lighting Design",
      "Stage & Backdrop Setup",
      "Furniture & Prop Rental"
    ]
  },
  {
    id: 9,
    title: "Grand Entrances",
    image: entranceImg,
    bgGradient: "linear-gradient(135deg, rgba(248,113,113,0.15), rgba(239,68,68,0.05))",
    borderColor: "#f87171",
    tag: "Make an Entrance",
    desc: "Make a statement with spectacular entrance designs that set the perfect tone for your event.",
    features: [
      "Themed Entrance Design",
      "Floral Arch & Tunnel",
      "Red Carpet Arrangement",
      "Welcome Lighting Effects",
      "Guest Reception Setup",
      "Photo Opportunity Zones"
    ]
  }
];

const process = [
  { 
    step: "01", 
    title: "Consultation", 
    desc: "We understand your vision, requirements, and budget to create the perfect plan.",
    icon: "🎯"
  },
  { 
    step: "02", 
    title: "Concept & Design", 
    desc: "Our creative team develops a detailed event plan with themes, layouts, and timelines.",
    icon: "🎨"
  },
  { 
    step: "03", 
    title: "Vendor Coordination", 
    desc: "We manage all vendors, venues, and logistics to ensure seamless execution.",
    icon: "🤝"
  },
  { 
    step: "04", 
    title: "Flawless Execution", 
    desc: "On the day, our team manages every detail so you can simply enjoy your celebration.",
    icon: "✨"
  }
];

const OurServices = () => {
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div style={{ background: "#000", color: "#fff", overflowX: "hidden" }}>

      {/* ─── HERO BANNER ─── */}
      <section style={{ 
        position: "relative", 
        width: "100%", 
        height: "60vh", 
        minHeight: "400px",
        overflow: "hidden",
        background: "#000"
      }}>
        <div style={{
          position: "absolute",
          inset: 0,
          background: `url(${decorImg}) center/cover`,
          transform: "scale(1.1)",
        }} className="banner-image" />
        
        <div style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.7) 50%, rgba(0,0,0,0.95) 100%)"
        }} />

        <div style={{
          position: "absolute",
          bottom: "20%",
          left: "50%",
          transform: "translateX(-50%)",
          textAlign: "center",
          padding: "0 24px",
          width: "100%",
          maxWidth: "900px",
        }}>
          <div style={{
            display: "inline-block",
            padding: "8px 24px",
            border: "1px solid rgba(255,215,0,0.3)",
            borderRadius: "50px",
            color: gold,
            fontSize: "12px",
            fontWeight: 700,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            marginBottom: "24px",
            background: "rgba(255,215,0,0.05)",
          }}>
            ✦ Our Services ✦
          </div>
          <h1 style={{
            fontSize: "clamp(2.5rem, 8vw, 5rem)",
            fontWeight: 900,
            lineHeight: 1.1,
            marginBottom: "20px",
          }}>
            What We <span style={{ color: gold }}>Offer</span>
          </h1>
          <p style={{
            color: "#d1d5db",
            fontSize: "clamp(1rem, 1.5vw, 1.2rem)",
            maxWidth: "600px",
            margin: "0 auto 32px",
            lineHeight: 1.8,
          }}>
            Comprehensive event solutions tailored to make every celebration extraordinary
          </p>
          <nav style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", fontSize: "14px" }}>
            <Link to="/" style={{ color: "#9ca3af", textDecoration: "none" }}>Home</Link>
            <span style={{ color: "#374151" }}>/</span>
            <span style={{ color: gold }}>Services</span>
          </nav>
        </div>
      </section>

      {/* ─── SERVICES GRID ─── */}
      <section style={{ 
        background: bgDeep, 
        padding: "80px 0",
        position: "relative",
      }}>
        <div style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at 30% 50%, rgba(255,215,0,0.03) 0%, transparent 70%)"
        }} />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{ position: "relative", zIndex: 1 }}>
          
          {/* Section Header */}
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 900, marginBottom: "12px" }}>
              Our <span style={{ color: gold }}>Services</span>
            </h2>
            <p style={{ color: "#9ca3af", maxWidth: "500px", margin: "0 auto", fontSize: "16px", lineHeight: 1.7 }}>
              Discover our comprehensive range of premium event planning services
            </p>
          </div>

          {/* Services Cards */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: "28px",
          }}>
            {services.map((service) => (
              <div
                key={service.id}
                style={{
                  background: service.bgGradient,
                  borderRadius: "20px",
                  overflow: "hidden",
                  border: `1px solid ${service.borderColor}20`,
                  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                  position: "relative",
                  boxShadow: expandedId === service.id ? `0 8px 40px ${service.borderColor}15` : "none",
                }}
                className="service-card"
              >
                {/* Card Image */}
                <div style={{
                  position: "relative",
                  height: "250px",
                  overflow: "hidden",
                }}>
                  <img 
                    src={service.image} 
                    alt={service.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: "transform 0.6s ease",
                    }}
                    className="service-image"
                  />
                  <div style={{
                    position: "absolute",
                    inset: 0,
                    background: `linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 50%, rgba(0,0,0,0.2) 100%)`
                  }} />
                  
                  {/* Tag Badge */}
                  {service.tag && (
                    <div style={{
                      position: "absolute",
                      top: "16px",
                      right: "16px",
                      background: `linear-gradient(135deg, ${service.borderColor}, ${service.borderColor}80)`,
                      color: "#fff",
                      padding: "4px 14px",
                      borderRadius: "50px",
                      fontSize: "10px",
                      fontWeight: 700,
                      letterSpacing: "0.05em",
                      textTransform: "uppercase",
                      boxShadow: "0 4px 16px rgba(0,0,0,0.3)",
                    }}>
                      {service.tag}
                    </div>
                  )}
                </div>

                {/* Content */}
                <div style={{ padding: "32px 24px 24px" }}>
                  <h3 style={{
                    fontSize: "20px",
                    fontWeight: 700,
                    color: "#fff",
                    marginBottom: "8px",
                  }}>
                    {service.title}
                  </h3>
                  
                  <p style={{
                    color: "#9ca3af",
                    fontSize: "14px",
                    lineHeight: 1.7,
                    marginBottom: "16px",
                  }}>
                    {service.desc}
                  </p>

                  {/* Toggle Button */}
                  <button
                    onClick={() => toggleExpand(service.id)}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      color: service.borderColor,
                      fontSize: "13px",
                      fontWeight: 700,
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      padding: "8px 0",
                      transition: "all 0.3s",
                    }}
                  >
                    {expandedId === service.id ? "Hide Details ↑" : "View Details ↓"}
                  </button>

                  {/* Expandable Features */}
                  <div style={{
                    maxHeight: expandedId === service.id ? "400px" : "0",
                    opacity: expandedId === service.id ? 1 : 0,
                    overflow: "hidden",
                    transition: "all 0.5s ease",
                  }}>
                    <div style={{
                      marginTop: "16px",
                      paddingTop: "16px",
                      borderTop: `1px solid ${service.borderColor}20`,
                    }}>
                      <p style={{
                        color: "#d1d5db",
                        fontSize: "12px",
                        fontWeight: 600,
                        marginBottom: "12px",
                        letterSpacing: "0.05em",
                        textTransform: "uppercase",
                      }}>
                        What's Included:
                      </p>
                      <ul style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "6px",
                      }}>
                        {service.features.map((feature, idx) => (
                          <li key={idx} style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            fontSize: "12px",
                            color: "#9ca3af",
                          }}>
                            <FaCheck style={{ color: service.borderColor, fontSize: "10px", flexShrink: 0 }} />
                            {feature}
                          </li>
                        ))}
                      </ul>
                      
                      <Link
                        to="/contact"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "8px",
                          marginTop: "16px",
                          padding: "10px 24px",
                          background: `linear-gradient(135deg, ${service.borderColor}, ${service.borderColor}80)`,
                          color: "#fff",
                          fontWeight: 600,
                          borderRadius: "50px",
                          textDecoration: "none",
                          fontSize: "13px",
                          transition: "all 0.3s",
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.transform = "scale(1.05)";
                          e.target.style.boxShadow = `0 4px 20px ${service.borderColor}40`;
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.transform = "scale(1)";
                          e.target.style.boxShadow = "none";
                        }}
                      >
                        Book Now <FaArrowRight size={12} />
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Bottom Border Glow */}
                <div style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: "3px",
                  background: `linear-gradient(90deg, ${service.borderColor}, ${service.borderColor}40, transparent)`,
                  transform: "scaleX(0)",
                  transformOrigin: "left",
                  transition: "transform 0.4s ease",
                }} className="service-bottom-bar" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PROCESS SECTION ─── */}
      <section style={{ 
        background: bgNavyR, 
        padding: "80px 0",
        position: "relative",
      }}>
        <div style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "repeating-linear-gradient(45deg, rgba(255,215,0,0.012) 0px, rgba(255,215,0,0.012) 1px, transparent 1px, transparent 60px)"
        }} />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{ position: "relative", zIndex: 1 }}>
          
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-yellow-400" />
              <span style={{ color: gold, fontSize: "11px", fontWeight: 700, letterSpacing: "0.3em", textTransform: "uppercase" }}>
                ✦ Our Process ✦
              </span>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-yellow-400" />
            </div>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 900 }}>
              How We <span style={{ color: gold }}>Work</span>
            </h2>
            <p style={{ color: "#9ca3af", marginTop: "12px", maxWidth: "500px", margin: "12px auto 0" }}>
              A seamless journey from concept to celebration
            </p>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "24px",
          }}>
            {process.map((item, index) => (
              <div
                key={item.step}
                style={{
                  background: "rgba(255,255,255,0.02)",
                  borderRadius: "16px",
                  padding: "32px 24px",
                  textAlign: "center",
                  border: "1px solid rgba(255,255,255,0.06)",
                  transition: "all 0.4s ease",
                  position: "relative",
                  overflow: "hidden",
                }}
                className="process-card"
              >
                <div style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "3px",
                  background: index % 2 === 0 ? goldGrad : "linear-gradient(135deg, #60a5fa, #3b82f6)",
                  transform: "scaleX(0)",
                  transition: "transform 0.4s ease",
                  transformOrigin: "left",
                }} className="process-bar" />

                <div style={{
                  fontSize: "36px",
                  marginBottom: "16px",
                  display: "block",
                }}>
                  {item.icon}
                </div>

                <div style={{
                  fontSize: "11px",
                  color: gold,
                  fontWeight: 900,
                  letterSpacing: "0.15em",
                  marginBottom: "6px",
                }}>
                  {item.step}
                </div>

                <h3 style={{
                  fontSize: "17px",
                  fontWeight: 700,
                  color: "#fff",
                  marginBottom: "8px",
                }}>
                  {item.title}
                </h3>

                <p style={{
                  color: "#9ca3af",
                  fontSize: "13px",
                  lineHeight: 1.7,
                }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA WITH BACKGROUND IMAGE ─── */}
      <section style={{ 
        position: "relative",
        padding: "80px 0",
        borderTop: "1px solid rgba(255,215,0,0.12)",
        overflow: "hidden",
        minHeight: "400px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}>
        {/* Background Image Layer */}
        <div style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${ctabg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
          zIndex: 0,
        }} />
        {/* Dark Gradient Overlay */}
        <div style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(135deg, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.72) 100%)",
          zIndex: 1,
        }} />
        {/* Gold Glow Overlay */}
        <div style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at center, rgba(255,215,0,0.1) 0%, transparent 70%)",
          zIndex: 2,
          pointerEvents: "none",
        }} />
        
        <div className="max-w-3xl mx-auto px-6 text-center" style={{ position: "relative", zIndex: 3 }}>
        
          <h2 style={{ 
            fontSize: "clamp(1.8rem, 4vw, 2.8rem)", 
            fontWeight: 900, 
            marginBottom: "16px",
            color: "#ffffff"
          }}>
            Ready to Create Something <span style={{ color: gold }}>Extraordinary?</span>
          </h2>
          <p style={{ 
            color: "#d0d0d0", 
            marginBottom: "36px", 
            fontSize: "16px", 
            lineHeight: 1.7,
            maxWidth: "500px",
            margin: "0 auto 36px"
          }}>
            Let's turn your vision into an unforgettable reality. Get a free consultation with our expert team.
          </p>
          <div style={{ 
            display: "flex", 
            gap: "16px", 
            justifyContent: "center", 
            flexWrap: "wrap" 
          }}>
            <Link to="/contact" style={{
              padding: "16px 40px",
              background: goldGrad,
              color: "#000",
              fontWeight: 700,
              borderRadius: "50px",
              textDecoration: "none",
              fontSize: "15px",
              boxShadow: "0 8px 32px rgba(255,215,0,0.35)",
              transition: "all 0.3s ease",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.boxShadow = "0 12px 40px rgba(255,215,0,0.5)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "0 8px 32px rgba(255,215,0,0.35)";
            }}>
              Get Free Consultation <FaArrowRight />
            </Link>
            <Link to="/packages" style={{
              padding: "16px 40px",
              border: "2px solid rgba(255,215,0,0.3)",
              color: gold,
              fontWeight: 700,
              borderRadius: "50px",
              textDecoration: "none",
              fontSize: "15px",
              transition: "all 0.3s ease",
              background: "rgba(0,0,0,0.4)",
              backdropFilter: "blur(8px)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(255,215,0,0.15)";
              e.currentTarget.style.borderColor = "rgba(255,215,0,0.6)";
              e.currentTarget.style.transform = "scale(1.05)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(0,0,0,0.4)";
              e.currentTarget.style.borderColor = "rgba(255,215,0,0.3)";
              e.currentTarget.style.transform = "scale(1)";
            }}>
              View Packages
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        /* Banner animation */
        .banner-image {
          animation: scaleBanner 20s ease-in-out infinite alternate;
        }
        
        @keyframes scaleBanner {
          0% { transform: scale(1.1); }
          100% { transform: scale(1.2); }
        }

        /* Service Card Styles */
        .service-card {
          backdrop-filter: blur(20px);
        }
        
        .service-card:hover {
          transform: translateY(-6px);
          border-color: rgba(255,215,0,0.3) !important;
        }
        
        .service-card:hover .service-image {
          transform: scale(1.08);
        }
        
        .service-card:hover .service-bottom-bar {
          transform: scaleX(1) !important;
        }

        /* Process Card Styles */
        .process-card:hover {
          transform: translateY(-6px);
          border-color: rgba(255,215,0,0.15) !important;
        }
        
        .process-card:hover .process-bar {
          transform: scaleX(1) !important;
        }

        /* Responsive Adjustments */
        @media (max-width: 768px) {
          .service-card {
            margin-bottom: 8px;
          }
        }

        @media (max-width: 640px) {
          section[style*="min-height: 400px"] {
            padding: 60px 0 !important;
          }
        }
      `}</style>
    </div>
  );
};

export default OurServices;
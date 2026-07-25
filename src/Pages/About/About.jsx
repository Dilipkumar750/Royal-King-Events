import React from "react";
import { Link } from "react-router-dom";
import { FaLinkedinIn, FaInstagram, FaTwitter } from "react-icons/fa";

import weddingImg from "../../assets/dj.png";
import decorImg from "../../assets/decor.png";
import entranceImg from "../../assets/about.jpg";

// Import team member images (replace with actual image paths)
import teamMember1 from "../../assets/dj1.jpg";
import teamMember2 from "../../assets/dj1.jpg";
import teamMember3 from "../../assets/dj1.jpg";
import teamMember4 from "../../assets/dj1.jpg";

// ─── Color tokens ─────────────────────────────────
const bgNavy = "linear-gradient(180deg, #000000 0%, #0c0b06 100%)";
const bgNavyR = "linear-gradient(180deg, #0c0b06 0%, #000000 100%)";
const bgDeep = "linear-gradient(135deg, #000000 0%, #161208 50%, #000000 100%)";
const bgCard = "linear-gradient(145deg, #121212 0%, #080808 100%)";
const bgCta = "linear-gradient(135deg, #0d0a02 0%, #000 60%, #1a1202 100%)";
const goldGrad = "linear-gradient(135deg, #ffd700 0%, #e8a000 50%, #b8860b 100%)";
const gold = "#ffd700";

// ─── TEAM DATA WITH IMAGES ──────────────────────
const team = [
  { 
    id: 1,
    name: "Ranjith Kumar", 
    role: "Founder & CEO", 
    exp: "8+ Years",
    image: teamMember1,
    quote: "Turning dreams into reality, one event at a time.",
    social: { linkedin: "#", instagram: "#", twitter: "#" }
  },
  { 
    id: 2,
    name: "Anita Verma", 
    role: "Creative Director", 
    exp: "6+ Years",
    image: teamMember2,
    quote: "Creativity is intelligence having fun.",
    social: { linkedin: "#", instagram: "#", twitter: "#" }
  },
  { 
    id: 3,
    name: "Sanjay Mehta", 
    role: "Operations Head", 
    exp: "5+ Years",
    image: teamMember3,
    quote: "Flawless execution is our signature.",
    social: { linkedin: "#", instagram: "#", twitter: "#" }
  },
  { 
    id: 4,
    name: "Nisha Patel", 
    role: "Décor Specialist", 
    exp: "4+ Years",
    image: teamMember4,
    quote: "Every detail tells a beautiful story.",
    social: { linkedin: "#", instagram: "#", twitter: "#" }
  },
];

const milestones = [
  { year: "2018", event: "Founded Royal King Events in Coimbatore, Tamil Nadu" },
  { year: "2019", event: "Expanded services across all major cities in Tamil Nadu" },
  { year: "2020", event: "Launched luxury destination wedding packages" },
  { year: "2022", event: "Crossed 200 events milestone with 25+ expert team members" },
  { year: "2024", event: "300+ events — Tamil Nadu's premier event company" },
];

const values = [
  { 
    icon: "👑", 
    title: "Royalty", 
    desc: "Every event treated with grandeur and prestige.",
    color: "#ffd700",
    bgColor: "rgba(255,215,0,0.08)"
  },
  { 
    icon: "💎", 
    title: "Excellence", 
    desc: "We settle for nothing less than perfection.",
    color: "#60a5fa",
    bgColor: "rgba(96,165,250,0.08)"
  },
  { 
    icon: "🤝", 
    title: "Trust", 
    desc: "Our clients' trust is our greatest achievement.",
    color: "#34d399",
    bgColor: "rgba(52,211,153,0.08)"
  },
  { 
    icon: "✨", 
    title: "Creativity", 
    desc: "Turning imaginative ideas into unforgettable realities.",
    color: "#f472b6",
    bgColor: "rgba(244,114,182,0.08)"
  }
];

const About = () => {
  return (
    <div style={{ background: "#000", color: "#fff" }}>

      {/* ── BANNER ── */}
      <section className="about-banner">
        <img src={entranceImg} alt="About Us Banner" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", display: "block" }} />
      </section>

      {/* ── PAGE TITLE ── */}
      <section style={{ background: bgNavy, position: "relative", overflow: "hidden" }} className="section-padding-title">
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 100%, rgba(255,215,0,0.06) 0%, transparent 65%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: "-60px", left: "-40px", width: "350px", height: "350px", background: "radial-gradient(circle, rgba(255,215,0,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />
        
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-yellow-400/5 rounded-full animate-spin-slow pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-yellow-400/5 rounded-full animate-spin-slow-reverse pointer-events-none" />
        
        <div className="absolute -top-16 -left-16 w-80 h-80 bg-yellow-500/5 rounded-full blur-3xl animate-float-slow pointer-events-none" />
        <div className="absolute -bottom-16 -right-16 w-80 h-80 bg-yellow-500/5 rounded-full blur-3xl animate-float-slow-delay pointer-events-none" />
        
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-yellow-400/40 rounded-full animate-sparkle" />
          <div className="absolute top-1/3 right-1/4 w-1.5 h-1.5 bg-yellow-400/30 rounded-full animate-sparkle" style={{ animationDelay: '0.5s' }} />
          <div className="absolute bottom-1/3 left-1/3 w-1 h-1 bg-yellow-400/20 rounded-full animate-sparkle" style={{ animationDelay: '1s' }} />
          <div className="absolute bottom-1/4 right-1/3 w-1.5 h-1.5 bg-yellow-400/25 rounded-full animate-sparkle" style={{ animationDelay: '1.5s' }} />
        </div>
        <div className="max-w-4xl mx-auto px-6 text-center" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "16px", marginBottom: "16px" }}>
            <div style={{ height: "1px", width: "50px", background: "linear-gradient(90deg, transparent, #ffd700)" }} />
            <span style={{ color: gold, fontSize: "11px", fontWeight: 700, letterSpacing: "0.35em", textTransform: "uppercase" }}>Our Story</span>
            <div style={{ height: "1px", width: "50px", background: "linear-gradient(90deg, #ffd700, transparent)" }} />
          </div>
          <h1 style={{ fontSize: "clamp(2.5rem,7vw,5rem)", fontWeight: 900, marginBottom: "20px", lineHeight: 1.05 }}>
            About <span style={{ color: gold }}>Royal King</span>
          </h1>
          <p style={{ color: "#a3a3a3", fontSize: "1.05rem", maxWidth: "560px", margin: "0 auto 24px", lineHeight: 1.7 }}>
            Over 8 years of crafting extraordinary celebrations and building lifelong memories for thousands of families across Tamil Nadu.
          </p>
          <nav style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", fontSize: "13px" }}>
            <Link to="/" style={{ color: "#a3a3a3", textDecoration: "none" }}>Home</Link>
            <span style={{ color: "#374151" }}>/</span>
            <span style={{ color: gold }}>About</span>
          </nav>
        </div>
      </section>

      {/* ── OUR STORY ── */}
      <section style={{ background: bgDeep, position: "relative", overflow: "hidden" }} className="section-padding">
        <div style={{ position: "absolute", top: "50%", left: 0, transform: "translateY(-50%)", width: "500px", height: "500px", background: "radial-gradient(circle, rgba(255,215,0,0.05) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div className="absolute top-1/4 right-10 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl animate-float-slow pointer-events-none" />
        <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] border border-yellow-400/5 rounded-full animate-spin-slow pointer-events-none" />
        <div style={{ position: "absolute", top: 0, right: 0, width: "350px", height: "350px", background: "radial-gradient(circle at top right, rgba(255,215,0,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{ position: "relative", zIndex: 1 }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-[72px] items-start">
            {/* Left */}
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
                <div style={{ width: "28px", height: "2px", background: goldGrad }} />
                <span style={{ color: gold, fontSize: "11px", fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase" }}>Our Journey</span>
              </div>
              <h2 style={{ fontSize: "clamp(1.8rem,4vw,3rem)", fontWeight: 900, lineHeight: 1.15, marginBottom: "24px" }}>
                Born from a Passion for{" "}
                <span style={{ background: "linear-gradient(135deg, #ffd700, #ffa500)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Perfection</span>
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "18px", color: "#9ca3af", lineHeight: 1.75, fontSize: "15px", marginBottom: "40px" }}>
                <p>Royal King Events was founded in 2018 by Ranjith Kumar with a single dream — to create events so spectacular they become stories told for generations. What began as a small wedding planning service in Coimbatore has grown into Tamil Nadu's most trusted event management company.</p>
                <p>With our main office strategically located in Coimbatore, we've successfully expanded our services across all major cities in Tamil Nadu. From grand royal weddings to intimate celebrations, our dedicated team of 25+ professionals pours their heart into every single detail, ensuring each event is nothing short of extraordinary.</p>
                <p>In 2020, we proudly launched our luxury destination wedding packages, making dreams come true in the most breathtaking locations. Today, with over 300+ successfully executed events, we continue to set new benchmarks in the event management industry.</p>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1px", background: "rgba(255,215,0,0.1)", borderRadius: "16px", overflow: "hidden", border: "1px solid rgba(255,215,0,0.12)" }}>
                {[{ v: "300+", l: "Events" }, { v: "8+", l: "Years" }, { v: "25+", l: "Experts" }].map(({ v, l }) => (
                  <div key={l} className="stats-card" style={{ background: bgCard, textAlign: "center" }}>
                    <p style={{ fontSize: "2rem", fontWeight: 900, color: gold, lineHeight: 1 }}>{v}</p>
                    <p style={{ color: "#9ca3af", fontSize: "12px", marginTop: "6px", letterSpacing: "0.05em" }}>{l}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Timeline + Image */}
            <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
              <div style={{ position: "relative", paddingLeft: "44px" }}>
                <div style={{ position: "absolute", left: "18px", top: 0, bottom: 0, width: "2px", background: "linear-gradient(180deg, #ffd700 0%, rgba(255,215,0,0.1) 100%)" }} />
                {milestones.map(({ year, event }, i) => (
                  <div key={year} style={{ position: "relative", marginBottom: i < milestones.length - 1 ? "28px" : 0 }}>
                    <div style={{ position: "absolute", left: "-34px", top: "4px", width: "32px", height: "32px", borderRadius: "50%", background: "linear-gradient(135deg, #ffd700, #b8860b)", display: "flex", alignItems: "center", justifyContent: "center", color: "#000", fontSize: "11px", fontWeight: 900, boxShadow: "0 0 12px rgba(255,215,0,0.4)" }}>{year.slice(-2)}</div>
                    <p style={{ color: gold, fontWeight: 700, fontSize: "13px", letterSpacing: "0.05em" }}>{year}</p>
                    <p style={{ color: "#9ca3af", fontSize: "14px", marginTop: "2px", lineHeight: 1.5 }}>{event}</p>
                  </div>
                ))}
              </div>
              <div style={{ borderRadius: "20px", overflow: "hidden", position: "relative", border: "1px solid rgba(255,215,0,0.12)" }}>
                <img src={decorImg} alt="Luxury Decor" style={{ width: "100%", height: "260px", objectFit: "cover" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 50%)" }} />
                <div style={{ position: "absolute", bottom: "16px", left: "16px" }}>
                  <p style={{ color: gold, fontSize: "11px", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase" }}>Exquisite Detail</p>
                  <p style={{ color: "#fff", fontWeight: 700, marginTop: "2px" }}>Custom Gold & Royal Blue Banquet Decor</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CORE VALUES ── */}
      <section style={{ 
        background: "linear-gradient(180deg, #0a0a0a 0%, #000000 100%)", 
        position: "relative", 
        overflow: "hidden" 
      }} className="section-padding">
        <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,rgba(255,215,0,0.012)_0px,rgba(255,215,0,0.012)_1px,transparent_1px,transparent_60px)] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-yellow-500/5 rounded-full blur-3xl animate-pulse-slow pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ textAlign: "center", marginBottom: "80px" }}>
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-yellow-400" />
              <span style={{ color: gold, fontSize: "11px", fontWeight: 700, letterSpacing: "0.3em", textTransform: "uppercase" }}>✦ Our Foundation ✦</span>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-yellow-400" />
            </div>
            <h2 style={{ fontSize: "clamp(2rem,5vw,3.5rem)", fontWeight: 900, marginBottom: "12px" }}>
              Core <span style={{ color: gold }}>Values</span>
            </h2>
            <p style={{ color: "#9ca3af", fontSize: "16px", maxWidth: "500px", margin: "0 auto", lineHeight: 1.6 }}>
              The principles that define who we are and how we serve our clients
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 gap-6 md:gap-[30px] max-w-[900px] mx-auto">
            {values.map(({ icon, title, desc, color, bgColor }, index) => (
              <div
                key={title}
                className="group value-card"
                style={{
                  background: `linear-gradient(180deg, ${bgColor} 0%, transparent 100%)`,
                  border: `1px solid ${color}20`,
                }}
              >
                <div 
                  className="value-card-top-line"
                  style={{ background: color }}
                />

                <div style={{
                  position: "absolute",
                  top: "12px",
                  right: "16px",
                  fontSize: "12px",
                  fontWeight: 700,
                  color: color,
                  opacity: 0.3,
                  fontFamily: "monospace",
                }}>
                  {String(index + 1).padStart(2, '0')}
                </div>

                <div style={{
                  position: "relative",
                  width: "64px",
                  height: "64px",
                  marginBottom: "16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}>
                  <div style={{
                    position: "absolute",
                    inset: "-4px",
                    borderRadius: "50%",
                    border: `2px solid ${color}30`,
                    animation: "pulse-ring 2s ease-in-out infinite",
                    animationDelay: `${index * 0.3}s`,
                  }} />
                  
                  <div style={{
                    width: "64px",
                    height: "64px",
                    borderRadius: "50%",
                    background: `radial-gradient(circle at 30% 30%, ${color}20, transparent 70%)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: `2px solid ${color}20`,
                    transition: "all 0.4s ease",
                  }}
                  className="group-hover:border-opacity-100 group-hover:scale-110"
                  >
                    <span style={{ fontSize: "28px" }}>{icon}</span>
                  </div>
                </div>

                <h3 style={{
                  fontSize: "18px",
                  fontWeight: 700,
                  color: "#fff",
                  marginBottom: "8px",
                  transition: "color 0.3s ease",
                }}
                className="group-hover:text-yellow-400"
                >
                  {title}
                </h3>

                <p style={{
                  color: "#9ca3af",
                  fontSize: "13px",
                  lineHeight: 1.6,
                  maxWidth: "280px",
                  margin: "0 auto",
                }}>
                  {desc}
                </p>

                <div style={{
                  marginTop: "16px",
                  width: "30px",
                  height: "2px",
                  borderRadius: "1px",
                  background: color,
                  opacity: 0.3,
                  transition: "all 0.4s ease",
                }}
                className="group-hover:w-12 group-hover:opacity-80"
                />
              </div>
            ))}
          </div>

          <div style={{
            display: "flex",
            justifyContent: "center",
            gap: "12px",
            marginTop: "60px",
          }}>
            {values.map(({ color }, index) => (
              <div
                key={index}
                style={{
                  width: "40px",
                  height: "3px",
                  borderRadius: "2px",
                  background: color,
                  opacity: 0.4,
                  animation: "pulse-bar 2s ease-in-out infinite",
                  animationDelay: `${index * 0.3}s`,
                }}
              />
            ))}
          </div>
        </div>

        <style>{`
          @keyframes pulse-ring {
            0% { transform: scale(1); opacity: 0.4; }
            50% { transform: scale(1.3); opacity: 0; }
            100% { transform: scale(1); opacity: 0; }
          }
          
          @keyframes pulse-bar {
            0%, 100% { opacity: 0.3; transform: scaleY(1); }
            50% { opacity: 0.8; transform: scaleY(2); }
          }
          
          @keyframes pulse-slow {
            0%, 100% { opacity: 0.3; }
            50% { opacity: 0.7; }
          }
          
          .animate-pulse-slow {
            animation: pulse-slow 4s ease-in-out infinite;
          }
        `}</style>
      </section>

      {/* ─── MEET OUR EXPERTS - MODERN GLASS CARD STYLE ─── */}
      <section style={{ 
        background: "linear-gradient(135deg, #0a0a0a 0%, #1a1202 30%, #0a0a0a 100%)", 
        position: "relative", 
        overflow: "hidden" 
      }} className="section-padding">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,rgba(255,215,0,0.015)_0px,rgba(255,215,0,0.015)_1px,transparent_1px,transparent_60px)] pointer-events-none" />
        
        {/* Floating Gold Orbs */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl animate-float-slow pointer-events-none" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl animate-float-slow-delay pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-yellow-400/5 rounded-full animate-spin-slow pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{ position: "relative", zIndex: 1 }}>
          {/* Section Header */}
          <div style={{ textAlign: "center", marginBottom: "80px" }}>
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-yellow-400" />
              <span style={{ color: gold, fontSize: "11px", fontWeight: 700, letterSpacing: "0.3em", textTransform: "uppercase" }}>
                ✦ The People Behind the Magic ✦
              </span>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-yellow-400" />
            </div>
            <h2 style={{ fontSize: "clamp(2rem,5vw,3.5rem)", fontWeight: 900, marginBottom: "12px" }}>
              Meet Our <span style={{ color: gold }}>Expert Team</span>
            </h2>
            <p style={{ color: "#9ca3af", fontSize: "16px", maxWidth: "500px", margin: "0 auto", lineHeight: 1.6 }}>
              Passionate professionals dedicated to making your event extraordinary
            </p>
          </div>

          {/* Team Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-[20px] max-w-[1200px] mx-auto">
            {team.map((member, index) => (
              <div
                key={member.id}
                className="group team-card"
              >
                {/* Animated Border Glow */}
                <div className="team-card-glow group-hover:animate-spin-slow" />

                {/* Image Container */}
                <div style={{
                  position: "relative",
                  overflow: "hidden",
                  paddingTop: "100%",
                  borderTopLeftRadius: "20px",
                  borderTopRightRadius: "20px",
                }}>
                  <img
                    src={member.image}
                    alt={member.name}
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: "transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
                    }}
                    className="group-hover:scale-110"
                  />
                  
                  {/* Gradient Overlay */}
                  <div style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.8) 100%)"
                  }} />

                  {/* Experience Badge */}
                  <div style={{
                    position: "absolute",
                    top: "12px",
                    right: "12px",
                    background: "linear-gradient(135deg, #ffd700, #b8860b)",
                    color: "#000",
                    padding: "3px 12px",
                    borderRadius: "50px",
                    fontSize: "10px",
                    fontWeight: 700,
                    letterSpacing: "0.05em",
                    boxShadow: "0 4px 16px rgba(255,215,0,0.3)",
                  }}>
                    {member.exp}
                  </div>

                  {/* Social Icons */}
                  <div className="team-social-container group-hover:opacity-100 group-hover:translate-y-0">
                    <a href={member.social.linkedin} style={{
                      width: "28px",
                      height: "28px",
                      borderRadius: "50%",
                      background: "rgba(0,0,0,0.6)",
                      backdropFilter: "blur(8px)",
                      border: "1px solid rgba(255,215,0,0.2)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#ffd700",
                      fontSize: "12px",
                      textDecoration: "none",
                      transition: "all 0.3s ease",
                    }}>
                      <FaLinkedinIn />
                    </a>
                    <a href={member.social.instagram} style={{
                      width: "28px",
                      height: "28px",
                      borderRadius: "50%",
                      background: "rgba(0,0,0,0.6)",
                      backdropFilter: "blur(8px)",
                      border: "1px solid rgba(255,215,0,0.2)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#ffd700",
                      fontSize: "12px",
                      textDecoration: "none",
                      transition: "all 0.3s ease",
                    }}>
                      <FaInstagram />
                    </a>
                    <a href={member.social.twitter} style={{
                      width: "28px",
                      height: "28px",
                      borderRadius: "50%",
                      background: "rgba(0,0,0,0.6)",
                      backdropFilter: "blur(8px)",
                      border: "1px solid rgba(255,215,0,0.2)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#ffd700",
                      fontSize: "12px",
                      textDecoration: "none",
                      transition: "all 0.3s ease",
                    }}>
                      <FaTwitter />
                    </a>
                  </div>
                </div>

                {/* Content */}
                <div style={{
                  padding: "20px 20px 24px",
                  position: "relative",
                }}>
                  {/* Quote Icon */}
                  <div style={{
                    position: "absolute",
                    top: "-12px",
                    right: "16px",
                    fontSize: "28px",
                    color: "rgba(255,215,0,0.08)",
                    fontFamily: "Georgia, serif",
                  }}>
                    "
                  </div>

                  {/* Name */}
                  <h3 style={{
                    fontSize: "17px",
                    fontWeight: 700,
                    color: "#fff",
                    marginBottom: "4px",
                    transition: "color 0.3s ease",
                  }}
                  className="group-hover:text-yellow-400"
                  >
                    {member.name}
                  </h3>

                  {/* Role */}
                  <p style={{
                    fontSize: "12px",
                    color: gold,
                    fontWeight: 600,
                    marginBottom: "10px",
                    letterSpacing: "0.05em",
                  }}>
                    {member.role}
                  </p>

                  {/* Divider */}
                  <div style={{
                    width: "24px",
                    height: "2px",
                    background: "linear-gradient(90deg, #ffd700, transparent)",
                    marginBottom: "10px",
                    transition: "width 0.4s ease",
                  }}
                  className="group-hover:w-12"
                  />

                  {/* Quote */}
                  <p style={{
                    color: "#9ca3af",
                    fontSize: "12px",
                    lineHeight: 1.6,
                    fontStyle: "italic",
                  }}>
                    "{member.quote}"
                  </p>

                  {/* Decorative Element */}
                  <div style={{
                    position: "absolute",
                    bottom: "0",
                    left: "0",
                    right: "0",
                    height: "3px",
                    background: "linear-gradient(90deg, transparent, rgba(255,215,0,0.3), transparent)",
                    transform: "scaleX(0)",
                    transition: "transform 0.6s ease",
                    transformOrigin: "left",
                  }}
                  className="group-hover:scale-x-100"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Decorative Element */}
          <div style={{
            display: "flex",
            justifyContent: "center",
            gap: "12px",
            marginTop: "60px",
          }}>
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                style={{
                  width: "30px",
                  height: "2px",
                  borderRadius: "1px",
                  background: gold,
                  opacity: 0.2 + (i * 0.1),
                  animation: "pulse-bar 2s ease-in-out infinite",
                  animationDelay: `${i * 0.2}s`,
                }}
              />
            ))}
          </div>
        </div>

        <style>{`
          @keyframes spin-slow {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          
          .animate-spin-slow {
            animation: spin-slow 20s linear infinite;
          }
        `}</style>
      </section>

      {/* ── OFFICE LOCATION ── */}
      <section style={{ background: bgNavy }} className="section-padding-bottom">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div style={{ borderRadius: "24px", overflow: "hidden", position: "relative", border: "1px solid rgba(255,215,0,0.12)" }}>
            <img src={weddingImg} alt="Royal King Events - Coimbatore Office" className="office-img" />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(0,0,0,0.8) 0%, rgba(8,16,30,0.4) 60%, transparent 100%)" }} />
            <div className="office-text-container">
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
                <div style={{ width: "24px", height: "2px", background: goldGrad }} />
                <span style={{ color: gold, fontSize: "11px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase" }}>Our Headquarters</span>
              </div>
              <h3 style={{ color: "#fff", fontSize: "clamp(1.5rem,3.5vw,2.5rem)", fontWeight: 900, maxWidth: "360px", lineHeight: 1.2 }}>Royal King Events — Coimbatore</h3>
              <p style={{ color: "#a3a3a3", fontSize: "14px", marginTop: "8px" }}>Serving all major cities across Tamil Nadu</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: bgCta, borderTop: "1px solid rgba(255,215,0,0.15)" }} className="section-padding-cta">
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, rgba(30,58,138,0.1) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 style={{ fontSize: "clamp(1.8rem,4vw,3rem)", fontWeight: 900, marginBottom: "16px" }}>
            Ready to Create Something <span style={{ color: gold }}>Extraordinary?</span>
          </h2>
          <p style={{ color: "#9ca3af", marginBottom: "32px", fontSize: "15px" }}>Let's talk about your dream event and bring it to life.</p>
          <Link to="/contact" style={{ display: "inline-block", padding: "16px 40px", background: goldGrad, color: "#000", fontWeight: 700, borderRadius: "50px", textDecoration: "none", fontSize: "15px", boxShadow: "0 8px 32px rgba(255,215,0,0.4)" }}>
            Get in Touch →
          </Link>
        </div>
      </section>

      <style>{`
        /* Custom responsive paddings */
        .section-padding {
          padding: 60px 0;
        }
        .section-padding-title {
          padding: 48px 0 40px;
        }
        .section-padding-bottom {
          padding: 0 0 60px;
        }
        .section-padding-cta {
          padding: 60px 0;
        }
        @media (min-width: 768px) {
          .section-padding {
            padding: 96px 0;
          }
          .section-padding-title {
            padding: 72px 0 64px;
          }
          .section-padding-bottom {
            padding: 0 0 80px;
          }
          .section-padding-cta {
            padding: 80px 0;
          }
        }

        /* Banner styling */
        .about-banner {
          position: relative;
          width: 100%;
          height: 50vh;
          min-height: 300px;
          overflow: hidden;
        }
        @media (min-width: 768px) {
          .about-banner {
            height: 70vh;
            min-height: 400px;
          }
        }

        /* Stats Grid items padding */
        .stats-card {
          padding: 16px 10px;
        }
        @media (min-width: 640px) {
          .stats-card {
            padding: 28px 20px;
          }
        }

        /* Core Values card styles */
        .value-card {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 24px 16px;
          border-radius: 16px;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: default;
        }
        @media (min-width: 640px) {
          .value-card {
            padding: 30px 20px;
          }
        }
        .value-card-top-line {
          position: absolute;
          top: 0;
          left: 20%;
          right: 20%;
          height: 3px;
          border-radius: 2px;
          opacity: 0.3;
          transition: all 0.4s ease;
        }
        .group:hover .value-card-top-line {
          opacity: 1 !important;
          left: 40px !important;
          right: 40px !important;
        }

        /* Team card hover and transition styles */
        .team-card {
          position: relative;
          background: linear-gradient(145deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%);
          border-radius: 20px;
          padding: 0;
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255,215,0,0.08);
          overflow: hidden;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: default;
          box-shadow: 0 8px 32px rgba(0,0,0,0.4);
        }
        .team-card-glow {
          position: absolute;
          inset: -2px;
          border-radius: 20px;
          background: linear-gradient(135deg, transparent 40%, rgba(255,215,0,0.3) 50%, transparent 60%);
          opacity: 0;
          transition: all 0.6s ease;
          z-index: -1;
        }
        .group:hover .team-card-glow {
          opacity: 1;
        }
        .team-social-container {
          position: absolute;
          bottom: 16px;
          right: 16px;
          display: flex;
          gap: 6px;
          opacity: 0;
          transform: translateY(20px);
          transition: all 0.4s ease;
        }
        .group:hover .team-social-container {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
        @media (max-width: 1024px) {
          .team-social-container {
            opacity: 1 !important;
            transform: translateY(0) !important;
          }
        }

        /* Office location styles */
        .office-img {
          width: 100%;
          height: 320px;
          object-fit: cover;
          object-position: center;
        }
        @media (min-width: 768px) {
          .office-img {
            height: 400px;
          }
        }
        .office-text-container {
          position: absolute;
          top: 50%;
          left: 20px;
          right: 20px;
          transform: translateY(-50%);
        }
        @media (min-width: 768px) {
          .office-text-container {
            left: 48px;
            right: auto;
            max-width: 450px;
          }
        }

        /* Group hover fallback utility overrides */
        .group-hover\\:-translate-y-2:is(.group:hover) { transform: translateY(-8px) !important; }
        .group-hover\\:scale-110:is(.group:hover *) { transform: scale(1.1) !important; }
        .group-hover\\:opacity-100:is(.group:hover *) { opacity: 1 !important; }
        .group-hover\\:translate-y-0:is(.group:hover *) { transform: translateY(0) !important; }
        .group-hover\\:w-12:is(.group:hover *) { width: 48px !important; }
        .group-hover\\:text-yellow-400:is(.group:hover) { color: #ffd700 !important; }
        .group-hover\\:scale-x-100:is(.group:hover *) { transform: scaleX(1) !important; }
        .group-hover\\:border-opacity-100:is(.group:hover *) { border-opacity: 1 !important; }
      `}</style>
    </div>
  );
};

export default About;
import React from "react";
import { Link } from "react-router-dom";

import weddingImg from "../../assets/dj.png";
import decorImg from "../../assets/decor.png";
import entranceImg from "../../assets/about.jpg";

// ─── Color tokens ─────────────────────────────────
const bgNavy = "linear-gradient(180deg, #000000 0%, #0c0b06 100%)";
const bgNavyR = "linear-gradient(180deg, #0c0b06 0%, #000000 100%)";
const bgDeep = "linear-gradient(135deg, #000000 0%, #161208 50%, #000000 100%)";
const bgCard = "linear-gradient(145deg, #121212 0%, #080808 100%)";
const bgCta = "linear-gradient(135deg, #0d0a02 0%, #000 60%, #1a1202 100%)";
const goldGrad = "linear-gradient(135deg, #ffd700 0%, #e8a000 50%, #b8860b 100%)";
const gold = "#ffd700";
const goldDark = "#b8860b";

const team = [
  { initial: "R", name: "Rajesh Kumar", role: "Founder & CEO", exp: "15+ Years" },
  { initial: "A", name: "Anita Verma", role: "Creative Director", exp: "12+ Years" },
  { initial: "S", name: "Sanjay Mehta", role: "Operations Head", exp: "10+ Years" },
  { initial: "N", name: "Nisha Patel", role: "Décor Specialist", exp: "8+ Years" },
];

const milestones = [
  { year: "2012", event: "Founded Royal King Events in Tamil Nadu" },
  { year: "2015", event: "Expanded to 5 major cities across India" },
  { year: "2018", event: "Crossed 200 events milestone" },
  { year: "2021", event: "Launched luxury destination wedding packages" },
  { year: "2024", event: "500+ events — India's premier event company" },
];

const values = [
  { icon: "👑", title: "Royalty", desc: "Every event treated with grandeur and prestige." },
  { icon: "💎", title: "Excellence", desc: "We settle for nothing less than perfection." },
  { icon: "🤝", title: "Trust", desc: "Our clients' trust is our greatest achievement." },
  { icon: "✨", title: "Creativity", desc: "Innovative concepts that transform the ordinary." },
];

const About = () => {
  return (
    <div style={{ background: "#000", color: "#fff" }}>

      {/* ── BANNER ── Full image, no text ── */}
      <section style={{ position: "relative", width: "100%", height: "70vh", minHeight: "400px", overflow: "hidden" }}>
        <img src={entranceImg} alt="About Us Banner" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", display: "block" }} />
        {/* Gradient overlays */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0.75) 100%)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(15,15,15,0.35) 0%, transparent 60%)" }} />
      </section>

      {/* ── PAGE TITLE — Navy gradient ── */}
      <section style={{ background: bgNavy, padding: "72px 0 64px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 100%, rgba(255,215,0,0.06) 0%, transparent 65%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: "-60px", left: "-40px", width: "350px", height: "350px", background: "radial-gradient(circle, rgba(255,215,0,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />
        
        {/* Animated gold ring background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-yellow-400/5 rounded-full animate-spin-slow pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-yellow-400/5 rounded-full animate-spin-slow-reverse pointer-events-none" />
        
        {/* Floating gold orbs */}
        <div className="absolute -top-16 -left-16 w-80 h-80 bg-yellow-500/5 rounded-full blur-3xl animate-float-slow pointer-events-none" />
        <div className="absolute -bottom-16 -right-16 w-80 h-80 bg-yellow-500/5 rounded-full blur-3xl animate-float-slow-delay pointer-events-none" />
        
        {/* Gold sparkles */}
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
            Over a decade of crafting extraordinary celebrations and building lifelong memories for thousands of families across India.
          </p>
          <nav style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", fontSize: "13px" }}>
            <Link to="/" style={{ color: "#a3a3a3", textDecoration: "none" }}>Home</Link>
            <span style={{ color: "#374151" }}>/</span>
            <span style={{ color: gold }}>About</span>
          </nav>
        </div>
      </section>

      {/* ── OUR STORY — Deep diagonal gradient ── */}
      <section style={{ background: bgDeep, padding: "96px 0", position: "relative", overflow: "hidden" }}>
        {/* Gold glow left */}
        <div style={{ position: "absolute", top: "50%", left: 0, transform: "translateY(-50%)", width: "500px", height: "500px", background: "radial-gradient(circle, rgba(255,215,0,0.05) 0%, transparent 70%)", pointerEvents: "none" }} />
        
        {/* Floating gold orb */}
        <div className="absolute top-1/4 right-10 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl animate-float-slow pointer-events-none" />
        
        {/* Rotating ring */}
        <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] border border-yellow-400/5 rounded-full animate-spin-slow pointer-events-none" />
        {/* Gold glow right */}
        <div style={{ position: "absolute", top: 0, right: 0, width: "350px", height: "350px", background: "radial-gradient(circle at top right, rgba(255,215,0,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{ position: "relative", zIndex: 1 }}>
          <div className="grid grid-cols-1 lg:grid-cols-2" style={{ gap: "72px", alignItems: "start" }}>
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
                <p>Royal King Events was founded in 2012 by Rajesh Kumar with a single dream — to create events so spectacular they become stories told for generations. What began as a small wedding planning service in Tamil Nadu has grown into India's most trusted luxury event management company.</p>
                <p>We believe every celebration is a once-in-a-lifetime experience. Whether it's a grand royal wedding, an intimate birthday gala, or a high-profile corporate event — our dedicated team of 50+ professionals pours their heart into every single detail.</p>
              </div>
              {/* Stats */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1px", background: "rgba(255,215,0,0.1)", borderRadius: "16px", overflow: "hidden", border: "1px solid rgba(255,215,0,0.12)" }}>
                {[{ v: "500+", l: "Events" }, { v: "12+", l: "Years" }, { v: "50+", l: "Experts" }].map(({ v, l }) => (
                  <div key={l} style={{ background: bgCard, padding: "28px 20px", textAlign: "center" }}>
                    <p style={{ fontSize: "2rem", fontWeight: 900, color: gold, lineHeight: 1 }}>{v}</p>
                    <p style={{ color: "#9ca3af", fontSize: "12px", marginTop: "6px", letterSpacing: "0.05em" }}>{l}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Timeline + Image */}
            <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
              {/* Timeline */}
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
              {/* Image */}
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

      {/* ── CORE VALUES — Navy reverse ── */}
      <section style={{ background: bgNavyR, padding: "96px 0", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(45deg, rgba(255,215,0,0.012) 0px, rgba(255,215,0,0.012) 1px, transparent 1px, transparent 60px)", pointerEvents: "none" }} />
        
        {/* Floating gold orb */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl animate-float-slow pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ textAlign: "center", marginBottom: "64px" }}>
            <p style={{ color: gold, fontSize: "11px", fontWeight: 700, letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "12px" }}>✦ What Drives Us ✦</p>
            <h2 style={{ fontSize: "clamp(2rem,5vw,3.5rem)", fontWeight: 900 }}>Our Core <span style={{ color: gold }}>Values</span></h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "20px" }}>
            {values.map(({ icon, title, desc }, idx) => {
              const accentColors = [
                { top: "linear-gradient(90deg, #ffd700, #b8860b)", glow: "rgba(255,215,0,0.08)", iconBg: "rgba(255,215,0,0.1)" },
                { top: "linear-gradient(90deg, #2563eb, #1e3a8a)", glow: "rgba(37,99,235,0.08)", iconBg: "rgba(37,99,235,0.1)" },
                { top: "linear-gradient(90deg, #ffd700, #b8860b)", glow: "rgba(255,215,0,0.08)", iconBg: "rgba(255,215,0,0.1)" },
                { top: "linear-gradient(90deg, #2563eb, #1e3a8a)", glow: "rgba(37,99,235,0.08)", iconBg: "rgba(37,99,235,0.1)" },
              ];
              const ac = accentColors[idx];
              return (
                <div key={title} style={{ background: bgCard, borderRadius: "20px", overflow: "hidden", border: "1px solid rgba(255,255,255,0.06)", transition: "all 0.3s" }}
                  className="group hover:-translate-y-2"
                >
                  <div style={{ height: "4px", background: ac.top }} />
                  <div style={{ padding: "32px 28px", textAlign: "center" }}>
                    <div style={{ width: "64px", height: "64px", borderRadius: "50%", background: ac.iconBg, border: "1px solid rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", fontSize: "28px", transition: "transform 0.3s" }}
                      className="group-hover:scale-110"
                    >{icon}</div>
                    <h3 style={{ color: "#fff", fontWeight: 700, fontSize: "18px", marginBottom: "10px" }}>{title}</h3>
                    <p style={{ color: "#9ca3af", fontSize: "14px", lineHeight: 1.65 }}>{desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── TEAM — Deep gradient ── */}
      <section style={{ background: bgDeep, padding: "96px 0", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 50%, rgba(255,215,0,0.04) 0%, transparent 70%)", pointerEvents: "none" }} />
        
        {/* Floating gold orbs */}
        <div className="absolute top-10 left-10 w-72 h-72 bg-yellow-500/5 rounded-full blur-3xl animate-float-slow pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-yellow-500/5 rounded-full blur-3xl animate-float-slow-delay pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ textAlign: "center", marginBottom: "64px" }}>
            <p style={{ color: gold, fontSize: "11px", fontWeight: 700, letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "12px" }}>✦ The People Behind the Magic ✦</p>
            <h2 style={{ fontSize: "clamp(2rem,5vw,3.5rem)", fontWeight: 900 }}>Meet Our <span style={{ color: gold }}>Expert Team</span></h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "20px" }}>
            {team.map(({ initial, name, role, exp }, idx) => {
              const isBlue = idx % 2 === 1;
              const grad = isBlue ? "linear-gradient(135deg, #2563eb, #1e3a8a)" : "linear-gradient(135deg, #ffd700, #b8860b)";
              const glow = isBlue ? "0 8px 24px rgba(37,99,235,0.3)" : "0 8px 24px rgba(255,215,0,0.3)";
              const roleCol = isBlue ? "#60a5fa" : gold;
              return (
                <div key={name} style={{ background: bgCard, border: "1px solid rgba(255,255,255,0.06)", borderRadius: "20px", padding: "36px 24px 28px", textAlign: "center", transition: "all 0.3s", position: "relative", overflow: "hidden" }}
                  className="group hover:-translate-y-2"
                >
                  <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "80px", background: `linear-gradient(180deg, ${isBlue ? "rgba(37,99,235,0.08)" : "rgba(255,215,0,0.06)"} 0%, transparent 100%)` }} />
                  <div style={{ position: "relative", width: "80px", height: "80px", margin: "0 auto 20px", borderRadius: "50%", background: grad, display: "flex", alignItems: "center", justifyContent: "center", color: isBlue ? "#fff" : "#000", fontSize: "28px", fontWeight: 900, boxShadow: glow, transition: "transform 0.3s" }}
                    className="group-hover:scale-110"
                  >{initial}</div>
                  <h3 style={{ color: "#fff", fontWeight: 700, fontSize: "17px" }}>{name}</h3>
                  <p style={{ color: roleCol, fontSize: "13px", fontWeight: 600, marginTop: "4px" }}>{role}</p>
                  <p style={{ color: "#9ca3af", fontSize: "12px", marginTop: "6px" }}>{exp} Experience</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── SHOWCASE — Navy gradient ── */}
      <section style={{ background: bgNavy, padding: "0 0 80px" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div style={{ borderRadius: "24px", overflow: "hidden", position: "relative", border: "1px solid rgba(255,215,0,0.12)" }}>
            <img src={weddingImg} alt="DJ Set" style={{ width: "100%", height: "400px", objectFit: "cover", objectPosition: "center" }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(0,0,0,0.8) 0%, rgba(8,16,30,0.4) 60%, transparent 100%)" }} />
            <div style={{ position: "absolute", top: "50%", left: "48px", transform: "translateY(-50%)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
                <div style={{ width: "24px", height: "2px", background: goldGrad }} />
                <span style={{ color: gold, fontSize: "11px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase" }}>Signature Work</span>
              </div>
              <h3 style={{ color: "#fff", fontSize: "clamp(1.5rem,3.5vw,2.5rem)", fontWeight: 900, maxWidth: "360px", lineHeight: 1.2 }}>Royal Event — Grand Setup</h3>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA — Deep CTA gradient ── */}
      <section style={{ background: bgCta, padding: "80px 0", borderTop: "1px solid rgba(255,215,0,0.15)" }}>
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
        .group-hover\\:-translate-y-2:is(.group:hover) { transform: translateY(-8px) !important; }
        .group-hover\\:scale-110:is(.group:hover *) { transform: scale(1.1) !important; }
        .group-hover\\:scale-x-100:is(.group:hover *) { transform: scaleX(1) !important; }
      `}</style>
    </div>
  );
};

export default About;
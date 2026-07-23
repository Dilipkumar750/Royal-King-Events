import React, { useState } from "react";
import { Link } from "react-router-dom";

import weddingImg from "../../assets/wedding.png";
import galaImg from "../../assets/gala.png";
import birthdayImg from "../../assets/birthday.png";
import decorImg from "../../assets/decor.png";
import entranceImg from "../../assets/entrance.png";
import loungeImg from "../../assets/lounge.png";

const galleryItems = [
  { cat: "Weddings", label: "Grand Ballroom Entrance", image: entranceImg },
  { cat: "Private", label: "Midnight Luxury Lounge", image: loungeImg },
  { cat: "Weddings", label: "Royal Wedding Ceremony", image: weddingImg },
  { cat: "Weddings", label: "Destination Ceremony — Goa", image: weddingImg },
  { cat: "Birthdays", label: "50th Birthday Gala", image: birthdayImg },
  { cat: "Corporate", label: "Annual Day — Tata Group", image: galaImg },
  { cat: "Weddings", label: "Beach Wedding — Kerala", image: weddingImg },
  { cat: "Birthdays", label: "Kids Birthday Carnival", image: birthdayImg },
  { cat: "Corporate", label: "Product Launch — Samsung", image: galaImg },
  { cat: "Private", label: "Anniversary Dinner Setup", image: decorImg },
  { cat: "Private", label: "Baby Shower — Delhi", image: decorImg },
  { cat: "Weddings", label: "Heritage Wedding — Jaipur", image: weddingImg },
  { cat: "Corporate", label: "Gala Banquet Entrance", image: entranceImg },
  { cat: "Private", label: "VIP Afterparty Lounge", image: loungeImg },
  { cat: "Corporate", label: "Award Night — HDFC", image: galaImg },
  { cat: "Birthdays", label: "Sweet 16 Celebration", image: birthdayImg },
];

const categories = ["All", "Weddings", "Birthdays", "Corporate", "Private"];

const catColors = { Weddings: "#ffd700", Birthdays: "#ffd700", Corporate: "#ffd700", Private: "#ffd700", All: "#ffd700" };

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [lightbox, setLightbox] = useState(null);

  const filtered = activeFilter === "All" ? galleryItems : galleryItems.filter((item) => item.cat === activeFilter);

  return (
    <div style={{ background: "#000000", color: "#fff" }}>

      {/* ── BANNER ── */}
      <section className="relative w-full overflow-hidden" style={{ height: "70vh", minHeight: "400px" }}>
        <img src={weddingImg} alt="Event Gallery Banner" className="w-full h-full object-cover object-center" />
      </section>

      {/* ── PAGE TITLE ── */}
      <section style={{ background: "#000000", padding: "72px 0 64px", borderBottom: "1px solid #1f2937" }}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span style={{ display: "inline-block", color: "#ffd700", fontSize: "11px", fontWeight: 700, letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "16px", borderBottom: "2px solid #ffd700", paddingBottom: "4px" }}>✦ Our Portfolio ✦</span>
          <h1 style={{ fontSize: "clamp(2.5rem,7vw,5rem)", fontWeight: 900, marginBottom: "16px", marginTop: "12px" }}>
            Event <span style={{ color: "#ffd700" }}>Gallery</span>
          </h1>
          <p style={{ color: "#a3a3a3", fontSize: "1.05rem", maxWidth: "520px", margin: "0 auto 24px", lineHeight: 1.7 }}>
            A glimpse into the magical worlds we've crafted. Every event tells a unique story of elegance and perfection.
          </p>
          <nav style={{ display: "flex", alignItems: "center", justifyjustifyContent: "center", gap: "8px", fontSize: "13px" }}>
            <Link to="/" style={{ color: "#a3a3a3", textDecoration: "none" }} className="hover:text-yellow-400">Home</Link>
            <span style={{ color: "#374151" }}>/</span>
            <span style={{ color: "#ffd700" }}>Gallery</span>
          </nav>
        </div>
      </section>

      {/* ── FILTER BAR ── */}
      <section style={{ background: "#000000", padding: "32px 0", borderBottom: "1px solid #1f2937", position: "sticky", top: 0, zIndex: 10, backdropFilter: "blur(12px)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "10px" }}>
            {categories.map((cat) => {
              const isActive = activeFilter === cat;
              const color = catColors[cat] || "#ffd700";
              return (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  style={{
                    padding: "8px 24px", borderRadius: "50px", fontSize: "13px", fontWeight: 700, cursor: "pointer",
                    border: `1px solid ${isActive ? color : "#1f2937"}`,
                    background: isActive ? `${color}18` : "transparent",
                    color: isActive ? color : "#a3a3a3",
                    transition: "all 0.3s",
                    boxShadow: isActive ? `0 0 20px ${color}25` : "none",
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── GALLERY GRID ── */}
      <section style={{ background: "#000000", padding: "48px 0 80px" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: "16px" }}>
            {filtered.map((item, i) => {
              const color = catColors[item.cat] || "#ffd700";
              return (
                <div
                  key={i}
                  onClick={() => setLightbox(item)}
                  style={{ position: "relative", borderRadius: "16px", overflow: "hidden", cursor: "pointer", border: "1px solid #1f2937", aspectRatio: "1/1", transition: "all 0.3s" }}
                  className="group hover:scale-[1.02] hover:shadow-2xl hover:border-yellow-500/30"
                >
                  {/* Full clarity image */}
                  <img src={item.image} alt={item.label} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  {/* Hover overlay — slides up from bottom */}
                  <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.5) 50%, transparent 100%)`, opacity: 0, transition: "opacity 0.3s" }} className="group-hover:opacity-100" />
                  {/* Category badge — always visible */}
                  <div style={{ position: "absolute", top: "10px", left: "10px", background: "rgba(0,0,0,0.6)", backdropFilter: "blur(8px)", border: "1px solid #ffd700/50", color: "#ffd700", fontSize: "11px", fontWeight: 700, padding: "3px 10px", borderRadius: "50px", letterSpacing: "0.05em" }}>{item.cat}</div>
                  {/* Label — appears on hover */}
                  <div style={{ position: "absolute", bottom: "16px", left: "16px", right: "16px", opacity: 0, transform: "translateY(8px)", transition: "all 0.3s" }} className="group-hover:opacity-100 group-hover:translate-y-0">
                    <p style={{ color: "#fff", fontWeight: 700, fontSize: "15px" }}>{item.label}</p>
                    <p style={{ color: "#ffd700", fontSize: "12px", marginTop: "4px" }}>Tap to view full size</p>
                  </div>
                  {/* Expand icon */}
                  <div style={{ position: "absolute", top: "10px", right: "10px", width: "30px", height: "30px", background: "rgba(0,0,0,0.5)", backdropFilter: "blur(8px)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "#ffd700", fontWeight: 700, fontSize: "16px", opacity: 0, transition: "opacity 0.3s" }} className="group-hover:opacity-100">+</div>
                </div>
              );
            })}
          </div>
          {filtered.length === 0 && (
            <div style={{ textAlign: "center", padding: "80px 0", color: "#4b5563" }}>No events in this category yet.</div>
          )}
        </div>
      </section>

      {/* ── LIGHTBOX ── */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          style={{ position: "fixed", inset: 0, zIndex: 100, background: "rgba(0,0,0,0.95)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ position: "relative", maxWidth: "800px", width: "100%", background: "#111111", borderRadius: "20px", overflow: "hidden", border: "1px solid rgba(255,215,0,0.3)", boxShadow: "0 0 60px rgba(255,215,0,0.15)" }}
          >
            <img src={lightbox.image} alt={lightbox.label} style={{ width: "100%", maxHeight: "70vh", objectFit: "contain", display: "block" }} />
            <div style={{ padding: "20px 24px", display: "flex", alignItems: "center", justifyjustifyContent: "space-between", borderTop: "1px solid #1f2937" }}>
              <div>
                <p style={{ color: "#ffd700", fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.15em" }}>{lightbox.cat}</p>
                <h3 style={{ color: "#fff", fontWeight: 700, fontSize: "18px", marginTop: "4px" }}>{lightbox.label}</h3>
              </div>
              <button onClick={() => setLightbox(null)} style={{ width: "36px", height: "36px", background: "#1f2937", border: "1px solid #374151", borderRadius: "50%", color: "#fff", fontSize: "18px", cursor: "pointer", display: "flex", alignItems: "center", justifyjustifyContent: "center", flexShrink: 0 }}>×</button>
            </div>
          </div>
        </div>
      )}

      {/* ── CTA ── */}
      <section style={{ background: "#111111", padding: "80px 0", borderTop: "1px solid #1f2937" }}>
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 900, marginBottom: "16px" }}>
            Want Your Event <span style={{ color: "#ffd700" }}>In Our Gallery?</span>
          </h2>
          <p style={{ color: "#a3a3a3", marginBottom: "36px", fontSize: "15px" }}>Let's create an event so spectacular it earns a permanent place in our hall of fame.</p>
          <Link to="/contact" style={{ display: "inline-block", padding: "16px 40px", background: "linear-gradient(135deg,#ffd700,#b8860b)", color: "#000", fontWeight: 700, borderRadius: "50px", textDecoration: "none", fontSize: "15px", boxShadow: "0 8px 32px rgba(255,215,0,0.4)" }}>
            Start Planning →
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
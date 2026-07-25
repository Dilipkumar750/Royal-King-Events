import React, { useState } from "react";
import { Link } from "react-router-dom";

import Banner from "../../assets/galleryBanner.png";
import image1 from "../../assets/birthday1.webp"
import image2 from "../../assets/event4.jpg"
import image3 from "../../assets/wedding.png"
import image4 from "../../assets/hero1.png"
import image5 from "../../assets/entranceImg.png"
import image6 from "../../assets/gallery1.jpg"
import image7 from "../../assets/gallery2.jpg"
import image8 from "../../assets/gallery3.jpg"
import image9 from "../../assets/gallery4.jpg"
import image10 from "../../assets/gallery5.jpg";
import image11 from "../../assets/gallery6.webp";
import image12 from "../../assets/gallery7.jpg";
import image13 from "../../assets/birthdayImage.webp";
import image14 from "../../assets/gallery8.webp";
import image15 from "../../assets/gallery9.jpg";
import image16 from "../../assets/gallery10.jpg";

const galleryItems = [
  { image: image1 },
  { image: image2 },
  { image: image3 },
  { image: image4 },
  { image: image5 },
  { image: image6 },
  { image: image7 },
  { image: image8 },
  { image: image9 },
  { image: image10 },
  { image: image11 },
  { image: image12 },
  { image: image13 },
  { image: image14 },
  { image: image15 },
  { image: image16 },

];

const Gallery = () => {
  const [lightbox, setLightbox] = useState(null);

  return (
    <div style={{ background: "#000000", color: "#fff" }}>

      {/* ── BANNER ── */}
      <section className="relative w-full overflow-hidden" style={{ height: "70vh", minHeight: "400px" }}>
        <img src={Banner} alt="Event Gallery Banner" className="w-full h-full object-cover object-center" />
        {/* Gradient overlays */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0.75) 100%)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(15,15,15,0.35) 0%, transparent 60%)" }} />
      </section>

      {/* ── PAGE TITLE ── */}
      <section style={{ background: "#000000", padding: "72px 0 64px", borderBottom: "1px solid rgba(255,215,0,0.1)" }}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div style={{ display: "inline-flex", alignItems: "center", gap: "16px", marginBottom: "16px" }}>
            <div style={{ height: "1px", width: "50px", background: "linear-gradient(90deg, transparent, #ffd700)" }} />
            <span style={{ color: "#ffd700", fontSize: "11px", fontWeight: 700, letterSpacing: "0.35em", textTransform: "uppercase" }}>✦ Our Portfolio ✦</span>
            <div style={{ height: "1px", width: "50px", background: "linear-gradient(90deg, #ffd700, transparent)" }} />
          </div>
          <h1 style={{ fontSize: "clamp(2.5rem,7vw,5rem)", fontWeight: 900, marginBottom: "16px", marginTop: "12px" }}>
            Event <span style={{ color: "#ffd700" }}>Gallery</span>
          </h1>
          <p style={{ color: "#a3a3a3", fontSize: "1.05rem", maxWidth: "520px", margin: "0 auto 24px", lineHeight: 1.7 }}>
            A glimpse into the magical worlds we've crafted. Every event tells a unique story of elegance and perfection.
          </p>
          <nav style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", fontSize: "13px" }}>
            <Link to="/" style={{ color: "#a3a3a3", textDecoration: "none" }} className="hover:text-yellow-400">Home</Link>
            <span style={{ color: "#374151" }}>/</span>
            <span style={{ color: "#ffd700" }}>Gallery</span>
          </nav>
        </div>
      </section>

      {/* ── GALLERY GRID ── */}
      <section style={{ background: "#000000", padding: "48px 0 80px" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", 
            gap: "20px" 
          }}>
            {galleryItems.map((item, i) => (
              <div
                key={i}
                onClick={() => setLightbox(item)}
                style={{ 
                  position: "relative", 
                  borderRadius: "16px", 
                  overflow: "hidden", 
                  cursor: "pointer", 
                  border: "1px solid rgba(255,215,0,0.1)", 
                  aspectRatio: "1/1", 
                  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.3)"
                }}
                className="group hover:scale-[1.03] hover:shadow-2xl hover:shadow-yellow-500/20 hover:border-yellow-400/40"
              >
                {/* Image */}
                <img 
                  src={item.image} 
                  alt={`Gallery ${i + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                
                {/* Gradient Overlay */}
                <div style={{ 
                  position: "absolute", 
                  inset: 0, 
                  background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.1) 50%, transparent 100%)", 
                  opacity: 0, 
                  transition: "opacity 0.4s ease" 
                }} 
                className="group-hover:opacity-100" />

                {/* Expand Icon */}
                <div style={{ 
                  position: "absolute", 
                  top: "50%", 
                  left: "50%", 
                  transform: "translate(-50%, -50%) scale(0.8)",
                  width: "56px", 
                  height: "56px", 
                  background: "rgba(0,0,0,0.6)", 
                  backdropFilter: "blur(8px)", 
                  borderRadius: "50%", 
                  display: "flex", 
                  alignItems: "center", 
                  justifyContent: "center", 
                  color: "#ffd700", 
                  fontWeight: 300, 
                  fontSize: "28px", 
                  opacity: 0, 
                  transition: "all 0.4s ease",
                  border: "2px solid rgba(255,215,0,0.3)"
                }} 
                className="group-hover:opacity-100 group-hover:scale-100">
                  +
                </div>

                {/* Image counter - subtle */}
                <div style={{
                  position: "absolute",
                  bottom: "16px",
                  right: "16px",
                  color: "rgba(255,255,255,0.3)",
                  fontSize: "11px",
                  fontWeight: 600,
                  letterSpacing: "0.05em",
                  fontFamily: "monospace",
                  opacity: 0,
                  transition: "opacity 0.3s ease"
                }}
                className="group-hover:opacity-100">
                  {String(i + 1).padStart(2, '0')} / {String(galleryItems.length).padStart(2, '0')}
                </div>

                {/* Decorative corner accent */}
                <div style={{
                  position: "absolute",
                  bottom: "0",
                  left: "0",
                  right: "0",
                  height: "3px",
                  background: "linear-gradient(90deg, transparent, #ffd700, transparent)",
                  transform: "scaleX(0)",
                  transition: "transform 0.5s ease",
                  transformOrigin: "left"
                }}
                className="group-hover:scale-x-100"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LIGHTBOX ── */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          style={{ 
            position: "fixed", 
            inset: 0, 
            zIndex: 100, 
            background: "rgba(0,0,0,0.95)", 
            backdropFilter: "blur(12px)", 
            display: "flex", 
            alignItems: "center", 
            justifyContent: "center", 
            padding: "20px",
            animation: "fadeIn 0.3s ease"
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ 
              position: "relative", 
              maxWidth: "900px", 
              width: "100%", 
              background: "linear-gradient(145deg, #1a1a1a, #0a0a0a)", 
              borderRadius: "20px", 
              overflow: "hidden", 
              border: "1px solid rgba(255,215,0,0.2)", 
              boxShadow: "0 0 80px rgba(255,215,0,0.1)",
              animation: "scaleIn 0.3s ease"
            }}
          >
            <img 
              src={lightbox.image} 
              alt="Gallery Image" 
              style={{ 
                width: "100%", 
                maxHeight: "70vh", 
                objectFit: "contain", 
                display: "block" 
              }} 
            />
            
            {/* Close Button - Top Right */}
            <button 
              onClick={() => setLightbox(null)} 
              style={{ 
                position: "absolute",
                top: "16px",
                right: "16px",
                width: "44px", 
                height: "44px", 
                background: "rgba(0,0,0,0.6)", 
                backdropFilter: "blur(8px)",
                border: "1px solid rgba(255,215,0,0.2)", 
                borderRadius: "50%", 
                color: "#fff", 
                fontSize: "24px", 
                cursor: "pointer", 
                display: "flex", 
                alignItems: "center", 
                justifyContent: "center",
                transition: "all 0.3s ease"
              }}
              className="hover:bg-yellow-400 hover:text-black hover:border-yellow-400"
            >
              ×
            </button>

            {/* Navigation Arrows */}
            <div style={{
              position: "absolute",
              top: "50%",
              transform: "translateY(-50%)",
              left: "16px",
              display: "flex",
              gap: "8px"
            }}>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  const currentIndex = galleryItems.findIndex(item => item.image === lightbox.image);
                  const prevIndex = currentIndex > 0 ? currentIndex - 1 : galleryItems.length - 1;
                  setLightbox(galleryItems[prevIndex]);
                }}
                style={{
                  width: "44px",
                  height: "44px",
                  background: "rgba(0,0,0,0.6)",
                  backdropFilter: "blur(8px)",
                  border: "1px solid rgba(255,215,0,0.2)",
                  borderRadius: "50%",
                  color: "#ffd700",
                  fontSize: "20px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all 0.3s ease"
                }}
                className="hover:bg-yellow-400 hover:text-black hover:border-yellow-400"
              >
                ‹
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  const currentIndex = galleryItems.findIndex(item => item.image === lightbox.image);
                  const nextIndex = currentIndex < galleryItems.length - 1 ? currentIndex + 1 : 0;
                  setLightbox(galleryItems[nextIndex]);
                }}
                style={{
                  width: "44px",
                  height: "44px",
                  background: "rgba(0,0,0,0.6)",
                  backdropFilter: "blur(8px)",
                  border: "1px solid rgba(255,215,0,0.2)",
                  borderRadius: "50%",
                  color: "#ffd700",
                  fontSize: "20px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all 0.3s ease"
                }}
                className="hover:bg-yellow-400 hover:text-black hover:border-yellow-400"
              >
                ›
              </button>
            </div>

            {/* Image Counter - Bottom */}
            <div style={{
              position: "absolute",
              bottom: "20px",
              left: "50%",
              transform: "translateX(-50%)",
              color: "rgba(255,255,255,0.4)",
              fontSize: "12px",
              fontWeight: 600,
              letterSpacing: "0.1em",
              fontFamily: "monospace",
              background: "rgba(0,0,0,0.5)",
              backdropFilter: "blur(8px)",
              padding: "6px 16px",
              borderRadius: "50px",
              border: "1px solid rgba(255,215,0,0.1)"
            }}>
              {galleryItems.findIndex(item => item.image === lightbox.image) + 1} / {galleryItems.length}
            </div>
          </div>
        </div>
      )}

      {/* ── CTA ── */}
      <section style={{ background: "linear-gradient(135deg, #0a0a0a 0%, #1a1202 30%, #0a0a0a 100%)", padding: "80px 0", borderTop: "1px solid rgba(255,215,0,0.1)" }}>
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div style={{ display: "inline-flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
            <div className="h-px w-8 bg-gradient-to-r from-transparent to-yellow-400" />
            <span style={{ color: "#ffd700", fontSize: "11px", fontWeight: 700, letterSpacing: "0.3em", textTransform: "uppercase" }}>✦ Let's Create Magic ✦</span>
            <div className="h-px w-8 bg-gradient-to-l from-transparent to-yellow-400" />
          </div>
          <h2 style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 900, marginBottom: "16px" }}>
            Want Your Event <span style={{ color: "#ffd700" }}>In Our Gallery?</span>
          </h2>
          <p style={{ color: "#a3a3a3", marginBottom: "36px", fontSize: "15px", maxWidth: "500px", margin: "0 auto 36px", lineHeight: 1.7 }}>
            Let's create an event so spectacular it earns a permanent place in our hall of fame.
          </p>
          <Link 
            to="/contact" 
            style={{ 
              display: "inline-block", 
              padding: "16px 48px", 
              background: "linear-gradient(135deg, #ffd700, #b8860b)", 
              color: "#000", 
              fontWeight: 700, 
              borderRadius: "50px", 
              textDecoration: "none", 
              fontSize: "15px", 
              boxShadow: "0 8px 32px rgba(255,215,0,0.3)",
              transition: "all 0.3s ease"
            }}
            className="hover:scale-105 hover:shadow-[0_12px_48px_rgba(255,215,0,0.5)]"
          >
            Start Planning →
          </Link>
        </div>
      </section>

      {/* ── Animations ── */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes scaleIn {
          from { transform: scale(0.9); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        
        .hover\\:bg-yellow-400:hover {
          background: #ffd700 !important;
        }
        
        .hover\\:text-black:hover {
          color: #000 !important;
        }
        
        .hover\\:border-yellow-400:hover {
          border-color: #ffd700 !important;
        }
      `}</style>
    </div>
  );
};

export default Gallery;
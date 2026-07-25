import React, { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { FaTimes, FaBars } from "react-icons/fa";
import logo from "../assets/logo1.png";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Gallery", to: "/gallery" },
  // { label: "Packages", to: "/packages" },
  { label: "Testimonials", to: "/testimonials" },
  { label: "FAQ", to: "/faq" },
  { label: "Contact", to: "/contact" },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [menuOpen]);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          transition: "all 0.5s ease",
          background: scrolled
            ? "linear-gradient(180deg, rgba(0,0,0,0.98) 0%, rgba(10,10,10,0.98) 100%)"
            : "linear-gradient(180deg, rgba(0,0,0,0.85) 0%, transparent 100%)",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(255,215,0,0.15)" : "none",
          boxShadow: scrolled ? "0 4px 32px rgba(0,0,0,0.6)" : "none",
          padding: scrolled ? "10px 0" : "20px 0",
        }}
      >
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            {/* Logo */}
            <Link
              to="/"
              onClick={closeMenu}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                textDecoration: "none"
              }}
            >
              <div style={{ position: "relative", width: "52px", height: "52px", flexShrink: 0 }}>
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #ffd700, #b8860b)",
                    padding: "2px",
                    boxShadow: "0 0 20px rgba(255,215,0,0.4)",
                  }}
                >
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      borderRadius: "50%",
                      overflow: "hidden",
                      background: "#000"
                    }}
                  >
                    <img
                      src={logo}
                      alt="Royal King Events Logo"
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </div>
                </div>
              </div>
              <div style={{ lineHeight: 1.2 }}>
                <p
                  style={{
                    color: "#ffd700",
                    fontWeight: 900,
                    fontSize: "18px",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    margin: 0,
                    textShadow: "0 0 20px rgba(255,215,0,0.4)"
                  }}
                >
                  Royal King
                </p>
                <p
                  style={{
                    color: "rgba(255,215,0,0.65)",
                    fontSize: "10px",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    fontWeight: 600,
                    margin: 0
                  }}
                >
                  Events &amp; Celebrations
                </p>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav
              style={{
                display: "none",
                alignItems: "center",
                gap: "4px"
              }}
              className="desktop-nav"
            >
              {navLinks.map(({ label, to }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === "/"}
                  style={({ isActive }) => ({
                    position: "relative",
                    padding: "8px 12px",
                    fontSize: "13px",
                    fontWeight: 600,
                    letterSpacing: "0.04em",
                    textDecoration: "none",
                    borderRadius: "8px",
                    color: isActive ? "#ffd700" : "#d1d5db",
                    transition: "all 0.3s",
                  })}
                >
                  {({ isActive }) => (
                    <>
                      {label}
                      <span
                        style={{
                          position: "absolute",
                          bottom: 0,
                          left: "50%",
                          transform: "translateX(-50%)",
                          height: "2px",
                          borderRadius: "2px",
                          background: "linear-gradient(90deg, #ffd700, #b8860b)",
                          width: isActive ? "70%" : "0",
                          transition: "width 0.3s ease",
                        }}
                      />
                    </>
                  )}
                </NavLink>
              ))}

              <Link
                to="/contact"
                style={{
                  marginLeft: "12px",
                  padding: "9px 22px",
                  background: "linear-gradient(135deg, #ffd700 0%, #e8a000 50%, #b8860b 100%)",
                  color: "#000",
                  fontSize: "13px",
                  fontWeight: 700,
                  borderRadius: "50px",
                  textDecoration: "none",
                  letterSpacing: "0.04em",
                  boxShadow: "0 4px 20px rgba(255,215,0,0.35)",
                  transition: "all 0.3s",
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = "scale(1.05)";
                  e.target.style.boxShadow = "0 6px 30px rgba(255,215,0,0.5)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = "scale(1)";
                  e.target.style.boxShadow = "0 4px 20px rgba(255,215,0,0.35)";
                }}
              >
                Book Now
              </Link>
            </nav>

            {/* Mobile Hamburger Button */}
            <button
              onClick={toggleMenu}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "40px",
                height: "40px",
                background: "rgba(255,215,0,0.1)",
                border: "1px solid rgba(255,215,0,0.2)",
                borderRadius: "8px",
                cursor: "pointer",
                transition: "all 0.3s ease",
                color: "#ffd700",
                fontSize: "20px",
              }}
              className="mobile-menu-btn"
            >
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </header>

      {/* Sidebar Overlay */}
      <div
        onClick={closeMenu}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "rgba(0, 0, 0, 0.7)",
          zIndex: 999,
          opacity: menuOpen ? 1 : 0,
          visibility: menuOpen ? "visible" : "hidden",
          transition: "all 0.4s ease",
          backdropFilter: "blur(4px)",
        }}
      />

      {/* Sidebar Menu */}
      <div
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          width: "320px",
          maxWidth: "85%",
          height: "100vh",
          background: "linear-gradient(180deg, #0a0a0a 0%, #000000 100%)",
          zIndex: 1001,
          transform: menuOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
          boxShadow: "-8px 0 32px rgba(0,0,0,0.8)",
          overflowY: "auto",
          borderLeft: "1px solid rgba(255,215,0,0.1)",
        }}
      >
        {/* Sidebar Header */}
        <div
          style={{
            padding: "24px 20px",
            borderBottom: "1px solid rgba(255,215,0,0.1)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Link
            to="/"
            onClick={closeMenu}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              textDecoration: "none"
            }}
          >
            <div style={{ position: "relative", width: "40px", height: "40px", flexShrink: 0 }}>
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #ffd700, #b8860b)",
                  padding: "2px",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: "50%",
                    overflow: "hidden",
                    background: "#000"
                  }}
                >
                  <img
                    src={logo}
                    alt="Logo"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
              </div>
            </div>
            <div>
              <p style={{ color: "#ffd700", fontWeight: 900, fontSize: "14px", margin: 0 }}>
                Royal King
              </p>
              <p style={{ color: "rgba(255,215,0,0.5)", fontSize: "8px", letterSpacing: "0.15em", textTransform: "uppercase", margin: 0 }}>
                Events &amp; Celebrations
              </p>
            </div>
          </Link>
          
          <button
            onClick={closeMenu}
            style={{
              background: "rgba(255,215,0,0.1)",
              border: "1px solid rgba(255,215,0,0.2)",
              borderRadius: "50%",
              width: "36px",
              height: "36px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#ffd700",
              cursor: "pointer",
              fontSize: "18px",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.target.style.background = "rgba(255,215,0,0.2)";
              e.target.style.transform = "rotate(90deg)";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "rgba(255,215,0,0.1)";
              e.target.style.transform = "rotate(0deg)";
            }}
          >
            <FaTimes />
          </button>
        </div>

        {/* Sidebar Navigation Links */}
        <nav
          style={{
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            gap: "4px",
          }}
        >
          {navLinks.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              onClick={closeMenu}
              style={({ isActive }) => ({
                padding: "14px 18px",
                borderRadius: "12px",
                fontSize: "15px",
                fontWeight: 600,
                textDecoration: "none",
                transition: "all 0.3s ease",
                color: isActive ? "#ffd700" : "#d1d5db",
                background: isActive ? "rgba(255,215,0,0.08)" : "transparent",
                borderLeft: isActive ? "3px solid #ffd700" : "3px solid transparent",
                display: "flex",
                alignItems: "center",
                gap: "12px",
              })}
            >
              {label}
              {to === "/" && (
                <span
                  style={{
                    fontSize: "10px",
                    background: "linear-gradient(135deg, #ffd700, #b8860b)",
                    color: "#000",
                    padding: "2px 10px",
                    borderRadius: "50px",
                    fontWeight: 700,
                  }}
                >
                  Home
                </span>
              )}
            </NavLink>
          ))}

          {/* Sidebar Divider */}
          <div
            style={{
              height: "1px",
              background: "linear-gradient(90deg, transparent, rgba(255,215,0,0.2), transparent)",
              margin: "12px 0",
            }}
          />

          {/* Sidebar CTA Button */}
          <Link
            to="/contact"
            onClick={closeMenu}
            style={{
              padding: "14px 24px",
              textAlign: "center",
              background: "linear-gradient(135deg, #ffd700, #b8860b)",
              color: "#000",
              fontWeight: 700,
              borderRadius: "12px",
              textDecoration: "none",
              fontSize: "15px",
              boxShadow: "0 4px 20px rgba(255,215,0,0.3)",
              transition: "all 0.3s ease",
              marginTop: "8px",
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = "scale(1.02)";
              e.target.style.boxShadow = "0 6px 30px rgba(255,215,0,0.4)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "scale(1)";
              e.target.style.boxShadow = "0 4px 20px rgba(255,215,0,0.3)";
            }}
          >
            ✦ Book Now ✦
          </Link>

          {/* Sidebar Footer */}
          <div
            style={{
              marginTop: "auto",
              paddingTop: "30px",
              borderTop: "1px solid rgba(255,215,0,0.05)",
              textAlign: "center",
            }}
          >
            <p style={{ color: "rgba(255,215,0,0.3)", fontSize: "11px", letterSpacing: "0.05em" }}>
              © 2024 Royal King Events
            </p>
            <p style={{ color: "rgba(255,215,0,0.15)", fontSize: "9px", marginTop: "4px" }}>
              Crafting Extraordinary Celebrations
            </p>
          </div>
        </nav>
      </div>

      {/* Spacer */}
      <div style={{ height: "80px" }} />

      <style>{`
        @media (min-width: 1024px) {
          .desktop-nav {
            display: flex !important;
          }
          .mobile-menu-btn {
            display: none !important;
          }
        }

        @media (max-width: 1023px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-menu-btn {
            display: flex !important;
          }
        }

        /* Smooth scrollbar for sidebar */
        div[style*="overflowY: auto"]::-webkit-scrollbar {
          width: 4px;
        }
        div[style*="overflowY: auto"]::-webkit-scrollbar-track {
          background: rgba(255,215,0,0.05);
        }
        div[style*="overflowY: auto"]::-webkit-scrollbar-thumb {
          background: rgba(255,215,0,0.3);
          border-radius: 2px;
        }
      `}</style>
    </>
  );
};

export default Header;
import React, { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import logo from "../assets/logo1.png";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Gallery", to: "/gallery" },
  { label: "Packages", to: "/packages" },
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

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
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
            <Link to="/" onClick={closeMenu} style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
              <div style={{ position: "relative", width: "52px", height: "52px", flexShrink: 0 }}>
                <div style={{
                  position: "absolute", inset: 0, borderRadius: "50%",
                  background: "linear-gradient(135deg, #ffd700, #b8860b)",
                  padding: "2px",
                  boxShadow: "0 0 20px rgba(255,215,0,0.4)",
                }}>
                  <div style={{ width: "100%", height: "100%", borderRadius: "50%", overflow: "hidden", background: "#000" }}>
                    <img src={logo} alt="Royal King Events Logo" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                </div>
              </div>
              <div style={{ lineHeight: 1.2 }}>
                <p style={{ color: "#ffd700", fontWeight: 900, fontSize: "18px", letterSpacing: "0.06em", textTransform: "uppercase", margin: 0, textShadow: "0 0 20px rgba(255,215,0,0.4)" }}>Royal King</p>
                <p style={{ color: "rgba(255,215,0,0.65)", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 600, margin: 0 }}>Events &amp; Celebrations</p>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav style={{ display: "flex", alignItems: "center", gap: "4px" }} className="hidden lg:flex">
              {navLinks.map(({ label, to }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === "/"}
                  style={({ isActive }) => ({
                    position: "relative", padding: "8px 12px", fontSize: "13px", fontWeight: 600,
                    letterSpacing: "0.04em", textDecoration: "none", borderRadius: "8px",
                    color: isActive ? "#ffd700" : "#d1d5db",
                    transition: "all 0.3s",
                  })}
                >
                  {({ isActive }) => (
                    <>
                      {label}
                      <span style={{
                        position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)",
                        height: "2px", borderRadius: "2px",
                        background: "linear-gradient(90deg, #ffd700, #b8860b)",
                        width: isActive ? "70%" : "0",
                        transition: "width 0.3s ease",
                      }} />
                    </>
                  )}
                </NavLink>
              ))}

              <Link
                to="/contact"
                style={{
                  marginLeft: "12px", padding: "9px 22px",
                  background: "linear-gradient(135deg, #ffd700 0%, #e8a000 50%, #b8860b 100%)",
                  color: "#000", fontSize: "13px", fontWeight: 700, borderRadius: "50px",
                  textDecoration: "none", letterSpacing: "0.04em",
                  boxShadow: "0 4px 20px rgba(255,215,0,0.35)",
                  transition: "all 0.3s",
                }}
              >
                Book Now
              </Link>
            </nav>

            {/* Mobile Hamburger */}
            <button
              id="mobile-menu-button"
              onClick={toggleMenu}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", width: "40px", height: "40px", gap: "5px", background: "none", border: "none", cursor: "pointer" }}
              className="lg:hidden"
            >
              {[
                menuOpen ? "rotate-45 translate-y-[7px]" : "",
                menuOpen ? "opacity-0" : "",
                menuOpen ? "-rotate-45 -translate-y-[7px]" : "",
              ].map((cls, i) => (
                <span key={i} style={{ display: "block", height: "2px", width: "24px", background: "#ffd700", borderRadius: "2px", transition: "all 0.3s", transformOrigin: "center" }} className={cls} />
              ))}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        <div style={{
          overflow: "hidden", transition: "all 0.5s ease",
          maxHeight: menuOpen ? "600px" : "0", opacity: menuOpen ? 1 : 0,
        }}
          className="lg:hidden"
        >
          <nav style={{
            background: "linear-gradient(180deg, rgba(0,0,0,0.98) 0%, rgba(10,10,10,0.98) 100%)",
            backdropFilter: "blur(16px)",
            borderTop: "1px solid rgba(255,215,0,0.15)",
            padding: "16px",
            display: "flex", flexDirection: "column", gap: "4px",
          }}>
            {navLinks.map(({ label, to }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                onClick={closeMenu}
                style={({ isActive }) => ({
                  padding: "12px 16px", borderRadius: "10px", fontSize: "14px", fontWeight: 600,
                  textDecoration: "none", transition: "all 0.2s",
                  color: isActive ? "#ffd700" : "#d1d5db",
                  background: isActive ? "rgba(255,215,0,0.08)" : "transparent",
                  borderLeft: isActive ? "2px solid #ffd700" : "2px solid transparent",
                })}
              >
                {label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              onClick={closeMenu}
              style={{
                marginTop: "8px", padding: "13px 24px", textAlign: "center",
                background: "linear-gradient(135deg, #ffd700, #b8860b)",
                color: "#000", fontWeight: 700, borderRadius: "50px",
                textDecoration: "none", fontSize: "14px",
                boxShadow: "0 4px 16px rgba(255,215,0,0.3)",
              }}
            >
              Book Now
            </Link>
          </nav>
        </div>
      </header>

      {/* Spacer */}
      <div style={{ height: "80px" }} />
    </>
  );
};

export default Header;
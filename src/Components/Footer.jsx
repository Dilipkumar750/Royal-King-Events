import React from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../assets/logo1.png";

const footerLinks = {
  "Quick Links": [
    { label: "Home", to: "/" },
    { label: "About Us", to: "/about" },
    { label: "Our Services", to: "/services" },
    { label: "Gallery", to: "/gallery" },
  ],
  "Explore": [
    { label: "Packages", to: "/packages" },
    { label: "Testimonials", to: "/testimonials" },
    { label: "FAQ", to: "/faq" },
    { label: "Contact", to: "/contact" },
  ],
};

const socialLinks = [
  {
    name: "Facebook",
    href: "https://facebook.com/royalkingevents",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://instagram.com/royalkingevents",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/918870205621",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
        <path d="M12 0C5.373 0 0 5.373 0 12c0 2.117.554 4.103 1.523 5.824L.057 23.5l5.806-1.44A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.645-.492-5.17-1.353l-.37-.22-3.447.854.883-3.344-.241-.385A9.954 9.954 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://youtube.com/royalkingevents",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.4a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58z" />
        <polygon fill="#000" points="9.75,15.02 15.5,12 9.75,8.98 9.75,15.02" />
      </svg>
    ),
  },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-b from-[#0a0a0a] via-[#0d0d0d] to-black text-gray-300 overflow-hidden">

      {/* ✨ Glowing Gold Gradient Border - Top */}
      <div className="relative h-1 w-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-400 to-transparent animate-shimmer" />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-500/30 to-transparent blur-md" />
      </div>

      {/* 🎯 Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-yellow-500/5 rounded-full blur-3xl animate-float-slow" />
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-yellow-500/5 rounded-full blur-3xl animate-float-slow-delay" />
        <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmQ3MDAiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzR2LTRoNHY0aC00em0wIDB2LTRoLTR2NGg0eiIvPjwvZz48L2c+PC9zdmc+')] bg-repeat" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-6 sm:pb-8">

        {/* 📌 Main Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12 mb-10 sm:mb-14">

          {/* 🏷️ Brand Section - Enhanced */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-4 mb-5 group w-fit">
              <div className="relative w-14 h-14 sm:w-16 sm:h-16 flex-shrink-0">
                <div className="absolute inset-[-3px] rounded-full border-2 border-yellow-400/20 animate-spin-slow" />
                <div className="absolute inset-[-3px] rounded-full border-2 border-yellow-400/10 animate-spin-slow-reverse" />
                <div className="absolute inset-1 rounded-full bg-black flex items-center justify-center">
                  <img src={logo} alt="" />
                </div>
              </div>
              <div>
                <p className="text-yellow-400 font-black text-2xl sm:text-3xl tracking-wide uppercase group-hover:tracking-wider transition-all duration-300 bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                  Royal King
                </p>
                <p className="text-yellow-400/60 text-[10px] sm:text-xs tracking-[0.25em] uppercase font-medium flex items-center gap-2">
                  <span className="w-4 h-px bg-yellow-400/40" />
                  Events &amp; Celebrations
                  <span className="w-4 h-px bg-yellow-400/40" />
                </p>
              </div>
            </Link>

            <p className="text-gray-400 text-sm leading-relaxed max-w-sm mb-6 border-l-2 border-yellow-400/30 pl-4">
              Crafting extraordinary moments and unforgettable celebrations. From intimate gatherings to grand royal events, we bring your vision to life with elegance and perfection.
            </p>

            {/* 🌐 Social Icons - Glassmorphism Style */}
            <div className="flex items-center gap-3 flex-wrap">
              {socialLinks.map(({ name, href, icon }) => (
                <a
                  key={name}
                  href={href}
                  aria-label={name}
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full backdrop-blur-sm bg-gradient-to-br from-yellow-400/10 to-black/50 border border-yellow-400/30 flex items-center justify-center text-yellow-400 hover:bg-gradient-to-br hover:from-yellow-400 hover:to-yellow-600 hover:text-black hover:border-yellow-400 transform hover:scale-110 hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-yellow-500/10 group"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="group-hover:scale-110 transition-transform duration-300">
                    {icon}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* 📚 Footer Link Columns - Enhanced */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className="relative">
              <div className="absolute -left-4 top-0 h-full w-px bg-gradient-to-b from-yellow-400/50 via-yellow-400/20 to-transparent" />
              <h3 className="text-yellow-400 font-bold text-xs sm:text-sm tracking-widest uppercase mb-5 flex items-center gap-2">
                <span className="w-6 h-0.5 bg-gradient-to-r from-yellow-400 to-transparent" />
                {title}
              </h3>
              <ul className="space-y-3">
                {links.map(({ label, to }) => (
                  <li key={to}>
                    <NavLink
                      to={to}
                      end={to === "/"}
                      className={({ isActive }) =>
                        `text-sm transition-all duration-300 hover:text-yellow-400 hover:translate-x-2 inline-flex items-center gap-2 ${isActive ? "text-yellow-400 font-medium" : "text-gray-400"
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span className={`w-1 h-1 rounded-full transition-all duration-300 ${isActive ? "bg-yellow-400 w-2 h-2" : "bg-yellow-400/40"
                            }`} />
                          {label}
                        </>
                      )}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* 📞 Contact Information - Glass Card Style */}
        <div className="relative mb-8 sm:mb-10">
          <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/5 via-transparent to-yellow-400/5 blur-2xl" />
          <div className="relative border-t border-b border-yellow-400/20 py-6 sm:py-8 backdrop-blur-sm bg-black/20">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {[
                {
                  icon: "📍",
                  label: "Visit Us",
                  value: "No 4 8, 9, North St, near kari amman kovil, Jayanagar, Neelikonampalayam, Tamil Nadu 641033",
                },
                {
                  icon: "📞",
                  label: "Call Us",
                  value: "+91 88702 05621",
                  href: "tel:+918870205621",
                },
                {
                  icon: "✉️",
                  label: "Email Us",
                  value: "info@royalkingevents.com",
                  href: "mailto:info@royalkingevents.com",
                },
              ].map(({ icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-4 group hover:translate-x-1 transition-all duration-300">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400/20 to-yellow-600/20 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300 border border-yellow-400/20">
                    {icon}
                  </div>
                  <div className="min-w-0">
                    <p className="text-yellow-400/70 text-[10px] font-semibold uppercase tracking-wider group-hover:text-yellow-400 transition-colors duration-300">
                      {label}
                    </p>
                    {href ? (
                      <a href={href} className="text-gray-300 text-xs sm:text-sm mt-0.5 break-words hover:text-yellow-400 transition-all duration-200 hover:underline">
                        {value}
                      </a>
                    ) : (
                      <p className="text-gray-300 text-xs sm:text-sm mt-0.5 break-words">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 🏁 Bottom Bar - Enhanced */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 sm:pt-6">
          <p className="text-gray-500 text-xs text-center sm:text-left flex items-center gap-2">
            <span className="text-yellow-400/30">©</span>
            {currentYear}{" "}
            <span className="text-yellow-400 font-semibold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
              Royal King Events
            </span>
            <span className="text-gray-600 hidden sm:inline">•</span>
            <span className="text-gray-600 text-[10px] hidden sm:inline">All rights reserved. ❤️ Developed by <a href="https://www.linkedin.com/in/dilip-kumar750" target="_blank" rel="noopener noreferrer" className="text-yellow-400 hover:text-yellow-600 transition-colors duration-200">Dilipkumar</a></span>
          </p>

          <div className="flex items-center gap-4 text-xs text-gray-500 flex-wrap justify-center">
            <a href="#" className="hover:text-yellow-400 transition-all duration-200 hover:scale-105 transform relative group">
              Privacy Policy
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-yellow-400 group-hover:w-full transition-all duration-300" />
            </a>
            <span className="text-yellow-400/20">•</span>
            <a href="#" className="hover:text-yellow-400 transition-all duration-200 hover:scale-105 transform relative group">
              Terms of Service
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-yellow-400 group-hover:w-full transition-all duration-300" />
            </a>
            <span className="text-yellow-400/20 hidden sm:inline">•</span>
            <a href="#" className="hover:text-yellow-400 transition-all duration-200 hover:scale-105 transform relative group hidden sm:inline">
              Cookie Policy
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-yellow-400 group-hover:w-full transition-all duration-300" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
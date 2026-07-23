import React from "react";
import { Link, NavLink } from "react-router-dom";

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
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "#",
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
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
        <path d="M12 0C5.373 0 0 5.373 0 12c0 2.117.554 4.103 1.523 5.824L.057 23.5l5.806-1.44A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.645-.492-5.17-1.353l-.37-.22-3.447.854.883-3.344-.241-.385A9.954 9.954 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "#",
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
    <footer className="relative bg-black text-gray-300 overflow-hidden border-t border-yellow-500/20">
      {/* Decorative top border */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-yellow-500 to-transparent" />

      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-6 sm:pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 mb-8 sm:mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-4 sm:mb-5 group w-fit">
              <div className="relative w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-700" />
                <div className="absolute inset-1 rounded-full bg-black flex items-center justify-center">
                  <span className="text-yellow-400 text-base sm:text-lg font-black tracking-tight">RK</span>
                </div>
              </div>
              <div>
                <p className="text-yellow-400 font-black text-lg sm:text-xl tracking-wide uppercase">Royal King</p>
                <p className="text-yellow-400/70 text-[10px] sm:text-xs tracking-[0.2em] uppercase font-medium">
                  Events &amp; Celebrations
                </p>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm mb-6">
              Crafting extraordinary moments and unforgettable celebrations. From intimate gatherings to grand royal events, we bring your vision to life with elegance and perfection.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3 flex-wrap">
              {socialLinks.map(({ name, href, icon }) => (
                <a
                  key={name}
                  href={href}
                  aria-label={name}
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-yellow-400/40 bg-yellow-400/10 flex items-center justify-center text-yellow-400 hover:bg-yellow-400 hover:text-black hover:border-yellow-400 transform hover:scale-110 transition-all duration-300"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Footer Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-yellow-400 font-bold text-xs sm:text-sm tracking-widest uppercase mb-4 sm:mb-5 flex items-center gap-2">
                <span className="w-5 sm:w-6 h-px bg-yellow-400 inline-block" />
                {title}
              </h3>
              <ul className="space-y-2.5 sm:space-y-3">
                {links.map(({ label, to }) => (
                  <li key={to}>
                    <NavLink
                      to={to}
                      end={to === "/"}
                      className={({ isActive }) =>
                        `text-sm transition-all duration-200 hover:text-yellow-400 hover:translate-x-1 inline-flex items-center gap-1.5 ${
                          isActive ? "text-yellow-400 font-medium" : "text-gray-400"
                        }`
                      }
                    >
                      <span className="w-1 h-1 rounded-full bg-yellow-400/80 flex-shrink-0" />
                      {label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Strip */}
        <div className="border-t border-yellow-400/20 pt-6 sm:pt-8 mb-6 sm:mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[
              {
                icon: "📍",
                label: "Location",
                value: "123 Royal Avenue, Andheri West, Mumbai",
              },
              {
                icon: "📞",
                label: "Phone",
                value: "+91 98765 43210",
              },
              {
                icon: "✉️",
                label: "Email",
                value: "info@royalkingevents.com",
              },
            ].map(({ icon, label, value }) => (
              <div key={label} className="flex items-center gap-3">
                <span className="text-2xl sm:text-3xl flex-shrink-0">{icon}</span>
                <div className="min-w-0">
                  <p className="text-yellow-400 text-[10px] sm:text-xs font-semibold uppercase tracking-wider">{label}</p>
                  <p className="text-gray-300 text-xs sm:text-sm mt-0.5 break-words">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-yellow-400/20 pt-4 sm:pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-xs text-center sm:text-left">
            &copy; {currentYear}{" "}
            <span className="text-yellow-400 font-semibold">Royal King Events</span>. All rights reserved.
          </p>
          <div className="flex items-center gap-3 sm:gap-4 text-xs text-gray-500 flex-wrap justify-center">
            <a href="#" className="hover:text-yellow-400 transition-colors duration-200">Privacy Policy</a>
            <span className="text-yellow-400/30">|</span>
            <a href="#" className="hover:text-yellow-400 transition-colors duration-200">Terms of Service</a>
            <span className="text-yellow-400/30 hidden sm:inline">|</span>
            <a href="#" className="hover:text-yellow-400 transition-colors duration-200">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
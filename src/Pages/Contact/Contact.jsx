import React, { useState } from "react";
import { Link } from "react-router-dom";

import entranceImg from "../../assets/birthdayImage.webp";
import galaImg from "../../assets/gala.png";

const contactInfo = [
  { icon: "📍", title: "Our Office", lines: ["No 4 8, 9, North St, near kari amman kovil", "Jayanagar, Neelikonampalayam, Tamil Nadu 641033"], color: "#ffd700" },
  { icon: "📞", title: "Phone", lines: ["+91 88702 05621"], color: "#ffd700" },
  { icon: "✉️", title: "Email", lines: ["info@royalkingevents.com", "bookings@royalkingevents.com"], color: "#ffd700" },
  { icon: "🕐", title: "Working Hours", lines: ["Mon – Sat: 9:00 AM – 8:00 PM", "Sun: 10:00 AM – 5:00 PM"], color: "#ffd700" },
];

const eventTypes = ["Royal Wedding", "Birthday Gala", "Corporate Event", "Private Party", "Anniversary", "Cultural Event", "Other"];
const budgetRanges = ["Under ₹50,000", "₹50,000 – ₹1,50,000", "₹1,50,000 – ₹4,00,000", "₹4,00,000 – ₹10,00,000", "Above ₹10,00,000"];

const inputStyle = {
  width: "100%", background: "#111111", border: "1px solid #1f2937",
  borderRadius: "12px", padding: "12px 16px", color: "#e5e7eb", fontSize: "14px",
  outline: "none", transition: "border-color 0.2s", boxSizing: "border-box",
};

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", eventType: "", budget: "", date: "", guests: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1500);
  };

  return (
    <div style={{ background: "#000000", color: "#fff" }}>

      {/* ── BANNER ── */}
      <section className="relative w-full overflow-hidden" style={{ height: "70vh", minHeight: "400px" }}>
        <img src={galaImg} alt="Contact Us Banner" className="w-full h-full object-cover object-center" />
      </section>

      {/* ── PAGE TITLE ── */}
      <section style={{ background: "#000000", padding: "72px 0 64px", borderBottom: "1px solid #1f2937", position: "relative", overflow: "hidden" }}>
        {/* Animated gold ring background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-yellow-400/5 rounded-full animate-spin-slow pointer-events-none" />
        
        {/* Floating gold orbs */}
        <div className="absolute -top-16 -left-16 w-80 h-80 bg-yellow-500/5 rounded-full blur-3xl animate-float-slow pointer-events-none" />
        <div className="absolute -bottom-16 -right-16 w-80 h-80 bg-yellow-500/5 rounded-full blur-3xl animate-float-slow-delay pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(255,215,0,0.05)", border: "1px solid rgba(255,215,0,0.3)", color: "#ffd700", fontSize: "11px", fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase", padding: "6px 18px", borderRadius: "50px", marginBottom: "20px" }}>✦ Let's Talk ✦</div>
          <h1 style={{ fontSize: "clamp(2.5rem,7vw,5rem)", fontWeight: 900, marginBottom: "16px" }}>
            Contact <span style={{ color: "#ffd700" }}>Us</span>
          </h1>
          <p style={{ color: "#a3a3a3", fontSize: "1.05rem", maxWidth: "520px", margin: "0 auto 24px", lineHeight: 1.7 }}>
            Ready to begin planning? Share your vision with us and our expert team will respond within 24 hours.
          </p>
          <nav style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", fontSize: "13px" }}>
            <Link to="/" style={{ color: "#a3a3a3", textDecoration: "none" }} className="hover:text-yellow-400">Home</Link>
            <span style={{ color: "#374151" }}>/</span>
            <span style={{ color: "#ffd700" }}>Contact</span>
          </nav>
        </div>
      </section>

      {/* ── CONTACT INFO + FORM ── */}
      <section style={{ background: "#000000", padding: "96px 0", position: "relative", overflow: "hidden" }}>
        {/* Floating gold orb */}
        <div className="absolute top-1/4 right-10 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl animate-float-slow pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

            {/* Info Panel */}
            <div className="lg:col-span-2" style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
                  <div style={{ width: "28px", height: "2px", background: "#ffd700" }} />
                  <span style={{ color: "#ffd700", fontSize: "11px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase" }}>Reach Us</span>
                </div>
                <h2 style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 900, marginBottom: "12px" }}>
                  We're Here to <span style={{ color: "#ffd700" }}>Help</span>
                </h2>
                <p style={{ color: "#9ca3af", fontSize: "14px", lineHeight: 1.7 }}>
                  Whether you're planning a royal wedding or an intimate gathering, we'd love to hear from you.
                </p>
              </div>

              {/* Info Cards */}
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {contactInfo.map(({ icon, title, lines, color }) => (
                  <div key={title} style={{ background: "#111111", borderRadius: "14px", padding: "16px 20px", display: "flex", gap: "16px", alignItems: "flex-start", borderLeft: `3px solid ${color}`, transition: "all 0.2s" }}
                    className="hover:-translate-x-1"
                  >
                    <span style={{ fontSize: "22px", flexShrink: 0 }}>{icon}</span>
                    <div>
                      <p style={{ color, fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "4px" }}>{title}</p>
                      {lines.map((line) => (
                        <p key={line} style={{ color: "#e5e7eb", fontSize: "14px" }}>{line}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social */}
              <div>
                <p style={{ color: "#4b5563", fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: "12px", fontWeight: 700 }}>Follow Us</p>
                <div style={{ display: "flex", gap: "10px" }}>
                  {[{ e: "📘", c: "#ffd700" }, { e: "📸", c: "#ffd700" }, { e: "📺", c: "#ffd700" }, { e: "💬", c: "#ffd700" }].map(({ e, c }, i) => (
                    <a key={i} href="#" style={{ width: "40px", height: "40px", border: `1px solid ${c}40`, background: `${c}12`, borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px", textDecoration: "none", transition: "all 0.2s" }}
                      className="hover:scale-110"
                    >{e}</a>
                  ))}
                </div>
              </div>
            </div>

            {/* Form Panel */}
            <div className="lg:col-span-3">
              {submitted ? (
                <div style={{ background: "#111111", border: "1px solid rgba(255,215,0,0.3)", borderRadius: "20px", padding: "60px 40px", textAlign: "center" }}>
                  <div style={{ fontSize: "64px", marginBottom: "20px" }}>🎉</div>
                  <h3 style={{ fontSize: "24px", fontWeight: 900, color: "#fff", marginBottom: "12px" }}>Thank You, {form.name.split(" ")[0]}!</h3>
                  <p style={{ color: "#a3a3a3", maxWidth: "360px", margin: "0 auto 28px", lineHeight: 1.7, fontSize: "14px" }}>Your enquiry has been received. Our team will reach out to you within 24 hours to discuss your event.</p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", eventType: "", budget: "", date: "", guests: "", message: "" }); }}
                    style={{ padding: "12px 28px", border: "1px solid #ffd700", color: "#ffd700", background: "transparent", borderRadius: "50px", fontSize: "14px", fontWeight: 700, cursor: "pointer" }}
                  >Submit Another Enquiry</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ background: "#111111", border: "1px solid #1f2937", borderRadius: "20px", padding: "40px", display: "flex", flexDirection: "column", gap: "20px" }}>
                  <div>
                    <h3 style={{ color: "#fff", fontWeight: 700, fontSize: "20px", marginBottom: "4px" }}>Send Us an Enquiry</h3>
                    <p style={{ color: "#9ca3af", fontSize: "13px" }}>Fill out the form and we'll get back to you within 24 hours.</p>
                  </div>

                  {/* Name + Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[{ label: "Full Name *", name: "name", type: "text", placeholder: "Rajesh Kumar", required: true },
                    { label: "Phone *", name: "phone", type: "tel", placeholder: "+91 88702 05621", required: true }].map(({ label, name, type, placeholder, required }) => (
                      <div key={name}>
                        <label style={{ color: "#9ca3af", fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "6px" }}>{label}</label>
                        <input type={type} name={name} required={required} value={form[name]} onChange={handleChange}
                          onFocus={() => setFocused(name)} onBlur={() => setFocused(null)}
                          placeholder={placeholder}
                          style={{ ...inputStyle, borderColor: focused === name ? "#ffd700" : "#1f2937" }}
                        />
                      </div>
                    ))}
                  </div>

                  {/* Email */}
                  <div>
                    <label style={{ color: "#9ca3af", fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "6px" }}>Email Address *</label>
                    <input type="email" name="email" required value={form.email} onChange={handleChange}
                      onFocus={() => setFocused("email")} onBlur={() => setFocused(null)}
                      placeholder="you@example.com"
                      style={{ ...inputStyle, borderColor: focused === "email" ? "#ffd700" : "#1f2937" }}
                    />
                  </div>

                  {/* Event Type + Budget */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[{ label: "Event Type", name: "eventType", opts: eventTypes, def: "Select event type" },
                    { label: "Budget Range", name: "budget", opts: budgetRanges, def: "Select budget range" }].map(({ label, name, opts, def }) => (
                      <div key={name}>
                        <label style={{ color: "#9ca3af", fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "6px" }}>{label}</label>
                        <select name={name} value={form[name]} onChange={handleChange}
                          onFocus={() => setFocused(name)} onBlur={() => setFocused(null)}
                          style={{ ...inputStyle, borderColor: focused === name ? "#ffd700" : "#1f2937" }}
                        >
                          <option value="">{def}</option>
                          {opts.map((o) => <option key={o} value={o}>{o}</option>)}
                        </select>
                      </div>
                    ))}
                  </div>

                  {/* Date + Guests */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label style={{ color: "#9ca3af", fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "6px" }}>Event Date</label>
                      <input type="date" name="date" value={form.date} onChange={handleChange}
                        onFocus={() => setFocused("date")} onBlur={() => setFocused(null)}
                        style={{ ...inputStyle, borderColor: focused === "date" ? "#ffd700" : "#1f2937" }}
                      />
                    </div>
                    <div>
                      <label style={{ color: "#9ca3af", fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "6px" }}>Expected Guests</label>
                      <input type="number" name="guests" value={form.guests} onChange={handleChange}
                        onFocus={() => setFocused("guests")} onBlur={() => setFocused(null)}
                        placeholder="e.g. 200"
                        style={{ ...inputStyle, borderColor: focused === "guests" ? "#ffd700" : "#1f2937" }}
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label style={{ color: "#9ca3af", fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "6px" }}>Tell Us Your Vision</label>
                    <textarea name="message" rows={4} value={form.message} onChange={handleChange}
                      onFocus={() => setFocused("message")} onBlur={() => setFocused(null)}
                      placeholder="Share any specific ideas, themes, or requirements for your event..."
                      style={{ ...inputStyle, resize: "none", borderColor: focused === "message" ? "#ffd700" : "#1f2937" }}
                    />
                  </div>

                  <button type="submit" disabled={loading}
                    style={{
                      padding: "16px", borderRadius: "12px", fontWeight: 700, fontSize: "15px", cursor: loading ? "not-allowed" : "pointer", border: "none",
                      background: loading ? "#374151" : "linear-gradient(135deg,#ffd700,#b8860b)",
                      color: loading ? "#6b7280" : "#000",
                      boxShadow: loading ? "none" : "0 8px 24px rgba(255,215,0,0.35)",
                      transition: "all 0.3s",
                    }}
                  >
                    {loading ? "Sending Your Enquiry..." : "Send Enquiry →"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── OFFICE SHOWCASE ── */}
      <section style={{ background: "#000000", padding: "0 0 80px" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div style={{ borderRadius: "20px", overflow: "hidden", position: "relative", border: "1px solid #1f2937" }}>
            <img src={entranceImg} alt="Our Office Entrance" className="w-full object-cover" style={{ height: "400px", objectFit: "cover", objectPosition: "center" }} />
            <div style={{ position: "absolute", inset: 0, background: "gradient(90deg,rgba(0,0,0,0.8) 0%,rgba(0,0,0,0.2) 60%,transparent 100%)" }} />
            <div style={{ position: "absolute", top: "50%", left: "48px", transform: "translateY(-50%)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
                <div style={{ width: "28px", height: "2px", background: "#ffd700" }} />
                <span style={{ color: "#ffd700", fontSize: "11px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase" }}>Our Headquarters</span>
              </div>
              <h3 style={{ color: "#fff", fontSize: "clamp(1.3rem,3vw,2rem)", fontWeight: 900, marginBottom: "8px" }}>Royal King Events</h3>
              <p style={{ color: "#a3a3a3", fontSize: "14px", marginBottom: "20px" }}>No 4 8, 9, North St, near kari amman kovil, Jayanagar, Neelikonampalayam, Tamil Nadu 641033</p>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
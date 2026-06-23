"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import FadeUp from "@/components/FadeUp";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "", phone: "", email: "", subject: "", message: "", consent: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-content">
          <div className="breadcrumb"><Link href="/">Home</Link> › <span>Contact Us</span></div>
          <h1>Get in Touch<br />With Us</h1>
          <p>We&apos;d love to hear from you. Reach us by phone, WhatsApp, email, or visit us in Woodley, Nairobi.</p>
        </div>
      </section>

      {/* CONTACT CARDS */}
      <section className="section">
        <div className="container">
          <div className="grid-4">
            <FadeUp className="contact-card">
              <div className="cc-icon" style={{ background: "rgba(201,149,42,0.1)" }}>📞</div>
              <h4>Call Us</h4>
              <p>Our admissions team is available during school hours to answer all your questions.</p>
              <a href="tel:+254728411547" className="cc-link">+254 728 411 547</a>
            </FadeUp>
            <FadeUp className="contact-card">
              <div className="cc-icon" style={{ background: "rgba(37,211,102,0.1)" }}>💬</div>
              <h4>WhatsApp</h4>
              <p>The quickest way to reach us. Chat with our team instantly on WhatsApp.</p>
              <a href="https://wa.me/254728411547?text=Hello%2C+I%27d+like+to+enquire+about+Chrisco+Educational+Centre" target="_blank" rel="noopener" className="cc-link" style={{ color: "#25D366" }}>Chat on WhatsApp</a>
            </FadeUp>
            <FadeUp className="contact-card">
              <div className="cc-icon" style={{ background: "rgba(139,26,26,0.1)" }}>✉️</div>
              <h4>Email Us</h4>
              <p>Send us a detailed enquiry and we&apos;ll respond within one working day.</p>
              <a href="mailto:chriscoeducational@yahoo.com " className="cc-link" style={{ fontSize: "0.82rem", wordBreak: "break-all" }}>chriscoeducational@yahoo.com </a>
            </FadeUp>
            <FadeUp className="contact-card">
              <div className="cc-icon" style={{ background: "rgba(10,22,40,0.08)" }}>📍</div>
              <h4>Visit Us</h4>
              <p>We welcome school visits. Find us in the heart of Woodley Estate, Nairobi.</p>
              <a href="https://maps.google.com/?q=Woodley+Estate+Nairobi" target="_blank" rel="noopener" className="cc-link">Woodley Estate, Nairobi</a>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* MAP + FORM */}
      <section className="section bg-off">
        <div className="container">
          <div className="grid-2" style={{ gap: "3rem", alignItems: "flex-start" }}>

            {/* MAP */}
            <FadeUp>
              <div className="section-label">Find Us</div>
              <h2 className="section-heading" style={{ marginBottom: "1.2rem" }}>Our <span className="text-gold">Location</span></h2>
              <span className="gold-divider"></span>
              <div className="map-container" style={{ marginBottom: "1.5rem" }}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.780454022828!2d36.77465427502494!3d-1.306896498680695!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f1a79449a28e7%3A0xcd60181d384ab42e!2sChrisco%20Education%20Centre!5e0!3m2!1sen!2ske!4v1781530251534!5m2!1sen!2ske"
                  width="100%" height="380" style={{ border: 0, borderRadius: "8px" }}
                  allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div style={{ background: "var(--bg-surface)", borderRadius: "8px", padding: "1.5rem", boxShadow: "var(--shadow-sm)" }}>
                <h4 style={{ marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>🕐 School Hours</h4>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem" }}>
                  <div style={{ fontSize: "0.88rem", color: "var(--grey)" }}>Monday – Friday</div>
                  <div style={{ fontSize: "0.88rem", fontWeight: "600" }}>7:00 AM – 5:00 PM</div>
                  <div style={{ fontSize: "0.88rem", color: "var(--grey)" }}>Saturday</div>
                  <div style={{ fontSize: "0.88rem", fontWeight: "600" }}>8:00 AM – 12:00 PM</div>
                  <div style={{ fontSize: "0.88rem", color: "var(--grey)" }}>Sunday / Public Holidays</div>
                  <div style={{ fontSize: "0.88rem", fontWeight: "600", color: "var(--crimson)" }}>Closed</div>
                </div>
                <div style={{ marginTop: "1rem", paddingTop: "1rem", borderTop: "1px solid var(--light-grey)", fontSize: "0.82rem", color: "var(--grey)" }}>
                  📞 Admissions enquiries are attended to Monday–Friday, 8:00 AM – 4:30 PM.
                </div>
              </div>
              <div className="social-row">
                <a href="#" className="social-btn" style={{ background: "#1877f2", color: "white" }}><span style={{ fontSize: "1.1rem" }}>f</span> Facebook</a>
                <a href="https://wa.me/254728411547" target="_blank" rel="noopener" className="social-btn" style={{ background: "#25D366", color: "white" }}><span>💬</span> WhatsApp</a>
                <a href="#" className="social-btn" style={{ background: "#000", color: "white" }}><span>𝕏</span> Twitter/X</a>
              </div>
            </FadeUp>

            {/* FORM */}
            <FadeUp>
              <div className="section-label">Send a Message</div>
              <h2 className="section-heading" style={{ marginBottom: "1.2rem" }}>General <span className="text-gold">Enquiry</span></h2>
              <span className="gold-divider"></span>

              {submitted ? (
                <div style={{ background: "#d1fae5", border: "1px solid #6ee7b7", borderRadius: "8px", padding: "2rem", textAlign: "center", color: "#065f46" }}>
                  <div style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>✅</div>
                  <strong style={{ fontSize: "1.1rem", display: "block", marginBottom: "0.4rem" }}>Message Received!</strong>
                  Thank you for reaching out. A member of our team will respond within one working day.
                </div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} style={{ background: "var(--bg-surface)", borderRadius: "10px", padding: "2.5rem", boxShadow: "var(--shadow-md)", borderTop: "4px solid var(--gold)" }}>
                  <div className="grid-2" style={{ gap: "1rem" }}>
                    <div className="form-group">
                      <label>Your Name *</label>
                      <input name="name" type="text" className="form-control" placeholder="Full name" value={form.name} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                      <label>Phone Number *</label>
                      <input name="phone" type="tel" className="form-control" placeholder="+254 7XX XXX XXX" value={form.phone} onChange={handleChange} required />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Email Address *</label>
                    <input name="email" type="email" className="form-control" placeholder="your@email.com" value={form.email} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label>Subject</label>
                    <select name="subject" className="form-control" value={form.subject} onChange={handleChange}>
                      <option value="">Select a subject</option>
                      <option>Admissions Enquiry</option>
                      <option>School Tour Request</option>
                      <option>Academic Information</option>
                      <option>Fees Information</option>
                      <option>Co Curricular Activities</option>
                      <option>General Enquiry</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Your Message *</label>
                    <textarea name="message" className="form-control" rows={6} placeholder="Write your message here..." value={form.message} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem", cursor: "pointer", fontWeight: 400, fontSize: "0.85rem", lineHeight: "1.5" }}>
                      <input name="consent" type="checkbox" style={{ marginTop: "3px", flexShrink: 0 }} checked={form.consent} onChange={handleChange} required />
                      I consent to Chrisco Educational Centre storing my details to respond to my enquiry, in accordance with Kenya&apos;s Data Protection Act.
                    </label>
                  </div>
                  <button type="submit" className="btn btn-gold" style={{ width: "100%", justifyContent: "center", fontSize: "1rem", padding: "1rem" }}>
                    Send Message →
                  </button>
                  <p style={{ textAlign: "center", fontSize: "0.8rem", color: "var(--grey)", marginTop: "1rem" }}>
                    Or reach us directly: <a href="https://wa.me/254728411547" target="_blank" rel="noopener" style={{ color: "#25D366", fontWeight: "600" }}>💬 WhatsApp</a> · <a href="tel:+254722407837" style={{ color: "var(--text-strong)", fontWeight: "600" }}>📞 Call</a>
                  </p>
                </form>
              )}
            </FadeUp>
          </div>
        </div>
      </section>

      {/* VISIT CTA */}
      <section style={{ background: "var(--navy)", padding: "4rem 0" }}>
        <div className="container">
          <div className="grid-2" style={{ alignItems: "center", gap: "3rem" }}>
            <div>
              <div className="section-label" style={{ color: "var(--gold)" }}>Come See Us</div>
              <h2 style={{ color: "var(--white)", marginBottom: "0.75rem" }}>Book a <span style={{ color: "var(--gold)" }}>School Tour</span></h2>
              <p style={{ color: "rgba(255,255,255,0.7)", marginBottom: "1.5rem" }}>The best way to experience Chrisco is to walk our corridors, meet our teachers, and see our students in action. We welcome parent visits every school day, just give us a call or message to arrange a time.</p>
              <div style={{ position: "relative", width: "100%", aspectRatio: "16/10", borderRadius: "10px", overflow: "hidden" }}>
                <Image
                  src="/img/image6.jpeg"
                  alt="The Chrisco Educational Centre main school building"
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem", alignItems: "flex-start" }}>
              <a href="https://wa.me/254722407837?text=Hello%2C+I+would+like+to+book+a+school+tour+at+Chrisco+Educational+Centre" target="_blank" rel="noopener" className="btn" style={{ background: "#25D366", color: "white", borderColor: "#25D366", fontSize: "1rem", padding: "1rem 2rem" }}>
                💬 Book via WhatsApp
              </a>
              <a href="tel:+254728411547" className="btn btn-outline" style={{ fontSize: "1rem", padding: "1rem 2rem" }}>
                📞 Call to Book a Visit
              </a>
              <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.82rem" }}>Tours available Mon–Fri, 9:00 AM – 3:00 PM</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
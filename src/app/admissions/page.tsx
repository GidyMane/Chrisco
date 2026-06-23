"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import FadeUp from "@/components/FadeUp";

const faqs = [
  { q: "Do you accept enrolments partway through the term?", a: "Yes, subject to availability of places, we accept students throughout the year. Contact us to check current availability in your child's preferred level." },
  { q: "Is there a registration fee?", a: "Yes, a one time, non refundable registration fee is payable upon acceptance of an offer of place. Contact our admissions office for the current amount." },
  { q: "Are there payment plan options?", a: "We offer flexible payment arrangements. Please speak to our admissions team to discuss what works best for your family." },
  { q: "How long is the assessment process?", a: "The assessment is brief and informal, typically completed within a single school visit. We aim to give families a decision within 3 working days of the assessment." },
];

export default function Admissions() {
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [form, setForm] = useState({
    parentName: "", phone: "", email: "",
    childName: "", childAge: "", level: "", message: "", consent: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-content">
          <div className="breadcrumb"><Link href="/">Home</Link> › <span>Admissions</span></div>
          <h1>Join the Chrisco<br />Family</h1>
          <p>We welcome applications throughout the year. Discover how simple it is to give your child a foundation for success.</p>
        </div>
      </section>

      {/* PROCESS + FORM */}
      <section className="section" id="age-guide">
        <div className="container">
          <div className="grid-2" style={{ gap: "4rem", alignItems: "flex-start" }}>

            {/* LEFT: Steps */}
            <div>
              <div className="section-label">Admissions Process</div>
              <h2 className="section-heading">Four Simple <span className="text-gold">Steps</span></h2>
              <span className="gold-divider"></span>
              <p style={{ marginBottom: "2.5rem", color: "var(--grey)" }}>We&apos;ve designed our admissions process to be straightforward, welcoming, and free of stress for every family.</p>

              {[
                { n: 1, title: "Submit Your Enquiry", desc: "Fill in the enquiry form on this page or contact us by phone or WhatsApp. Tell us about your child and the level they'll be joining.", active: true },
                { n: 2, title: "School Visit & Assessment", desc: "We'll invite you for a school tour and a brief, friendly assessment to understand your child's current learning level and ensure a great fit.", active: false },
                { n: 3, title: "Offer of Place", desc: "If your child is successful, we'll extend a formal offer of a place at Chrisco, along with all the details you need to confirm enrolment.", active: false },
                { n: 4, title: "Enrol & Join Us", desc: "Complete the enrolment formalities, pay the applicable fees, and welcome your child to the Chrisco family. We can't wait to meet them!", active: false },
              ].map(step => (
                <div key={step.n} className={`process-step ${step.active ? "active" : ""}`}>
                  <div className="step-circle">{step.n}</div>
                  <div className="step-content">
                    <h4>{step.title}</h4>
                    <p style={{ fontSize: "0.9rem", color: "var(--grey)" }}>{step.desc}</p>
                  </div>
                </div>
              ))}

              <div style={{ marginTop: "2rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                <a href="https://wa.me/254722407837?text=Hello%2C+I+would+like+to+enquire+about+admission+to+Chrisco+Educational+Centre" target="_blank" rel="noopener" style={{ display: "flex", alignItems: "center", gap: "0.75rem", background: "#25D366", color: "white", padding: "0.9rem 1.5rem", borderRadius: "5px", fontWeight: "600", fontSize: "0.9rem" }}>
                  <span style={{ fontSize: "1.3rem" }}>💬</span> Enquire on WhatsApp
                </a>
                <a href="tel:+254722407837" style={{ display: "flex", alignItems: "center", gap: "0.75rem", background: "var(--navy)", color: "white", padding: "0.9rem 1.5rem", borderRadius: "5px", fontWeight: "600", fontSize: "0.9rem" }}>
                  <span style={{ fontSize: "1.3rem" }}>📞</span> Call Us: +254 722 407 837
                </a>
              </div>
            </div>

            {/* RIGHT: Form */}
            <div style={{ background: "var(--bg-surface)", borderRadius: "10px", boxShadow: "var(--shadow-md)", padding: "2.5rem", borderTop: "4px solid var(--gold)" }}>
              <h3 style={{ marginBottom: "0.4rem" }}>Admissions Enquiry</h3>
              <p style={{ color: "var(--grey)", fontSize: "0.88rem", marginBottom: "2rem" }}>Fill in the form and our admissions team will be in touch within one working day.</p>

              {submitted ? (
                <div style={{ background: "#d1fae5", border: "1px solid #6ee7b7", borderRadius: "8px", padding: "1.5rem", textAlign: "center", color: "#065f46" }}>
                  <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>✅</div>
                  <strong>Thank you for your enquiry!</strong><br />
                  Our admissions team will contact you within one working day.
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="grid-2" style={{ gap: "1rem" }}>
                    <div className="form-group">
                      <label>Parent / Guardian Name *</label>
                      <input name="parentName" type="text" className="form-control" placeholder="Full name" value={form.parentName} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                      <label>Phone Number *</label>
                      <input name="phone" type="tel" className="form-control" placeholder="+254 7XX XXX XXX" value={form.phone} onChange={handleChange} required />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Email Address</label>
                    <input name="email" type="email" className="form-control" placeholder="your@email.com" value={form.email} onChange={handleChange} />
                  </div>
                  <div className="grid-2" style={{ gap: "1rem" }}>
                    <div className="form-group">
                      <label>Child&apos;s Name *</label>
                      <input name="childName" type="text" className="form-control" placeholder="Child's full name" value={form.childName} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                      <label>Child&apos;s Age *</label>
                      <input name="childAge" type="number" className="form-control" placeholder="Age in years" min="2" max="16" value={form.childAge} onChange={handleChange} required />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Level Applying For *</label>
                    <select name="level" className="form-control" value={form.level} onChange={handleChange} required>
                      <option value="">Select Level</option>
                      <option>Play Group</option>
                      <option>Pre-Primary PP1</option>
                      <option>Pre-Primary PP2</option>
                      <option>Grade 1</option><option>Grade 2</option><option>Grade 3</option>
                      <option>Grade 4</option><option>Grade 5</option><option>Grade 6</option>
                      <option>Grade 7 (Junior Secondary)</option>
                      <option>Grade 8 (Junior Secondary)</option>
                      <option>Grade 9 (Junior Secondary)</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Message / Additional Information</label>
                    <textarea name="message" className="form-control" placeholder="Tell us anything else we should know..." value={form.message} onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label style={{ display: "flex", alignItems: "center", gap: "0.5rem", cursor: "pointer", fontWeight: 400 }}>
                      <input name="consent" type="checkbox" checked={form.consent} onChange={handleChange} required />
                      I agree that Chrisco Educational Centre may contact me about this enquiry.
                    </label>
                  </div>
                  <button type="submit" className="btn btn-gold" style={{ width: "100%", justifyContent: "center", fontSize: "1rem" }}>
                    Submit Enquiry →
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* WELCOME PHOTO BANNER */}
      <section style={{ position: "relative", height: "320px", overflow: "hidden" }}>
        <Image
          src="/img/image3.jpeg"
          alt="Chrisco students sharing a happy moment together outside school"
          fill
          sizes="100vw"
          style={{ objectFit: "cover" }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(10,22,40,0.65) 0%, rgba(10,22,40,0.35) 45%, transparent 75%)" }}></div>
        <div className="container" style={{ position: "relative", height: "100%", display: "flex", alignItems: "center" }}>
          <div style={{ maxWidth: "480px" }}>
            <p style={{ color: "var(--gold-light)", fontWeight: "700", letterSpacing: "0.08em", textTransform: "uppercase", fontSize: "0.8rem", marginBottom: "0.4rem", textShadow: "0 1px 8px rgba(0,0,0,0.7)" }}>Welcome Home</p>
            <h3 style={{ color: "white", margin: 0, textShadow: "0 2px 10px rgba(0,0,0,0.7)" }}>Your Child Will Feel It from Day One</h3>
          </div>
        </div>
      </section>

      {/* AGE GUIDE TABLE */}
      <section className="section bg-off" id="requirements">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: "500px", margin: "0 auto 3rem" }}>
            <div className="section-label">Entry Requirements</div>
            <h2 className="section-heading">Age Guide &amp; <span className="text-gold">Entry Levels</span></h2>
            <span className="gold-divider centered"></span>
          </div>
          <div className="age-table-wrapper">
            <table className="styled-table">
              <thead>
                <tr><th>Level</th><th>Grade / Year</th><th>Typical Age</th><th>CBC Stage</th><th>Available</th></tr>
              </thead>
              <tbody>
                {[
                  ["Play Group", "–", "2.5 – 4 years", "Pre-Primary"],
                  ["Pre-Primary", "PP1", "4 – 5 years", "Pre-Primary"],
                  ["Pre-Primary", "PP2", "5 – 6 years", "Pre-Primary"],
                  ["Lower Primary", "Grade 1", "6 – 7 years", "Lower Primary"],
                  ["Lower Primary", "Grade 2", "7 – 8 years", "Lower Primary"],
                  ["Lower Primary", "Grade 3", "8 – 9 years", "Lower Primary"],
                  ["Upper Primary", "Grade 4", "9 – 10 years", "Upper Primary"],
                  ["Upper Primary", "Grade 5", "10 – 11 years", "Upper Primary"],
                  ["Upper Primary", "Grade 6", "11 – 12 years", "Upper Primary"],
                  ["Junior Secondary", "Grade 7", "12 – 13 years", "Junior Secondary"],
                  ["Junior Secondary", "Grade 8", "13 – 14 years", "Junior Secondary"],
                  ["Junior Secondary", "Grade 9", "14 – 15 years", "Junior Secondary"],
                ].map(([level, grade, age, stage]) => (
                  <tr key={`${level}-${grade}`}>
                    <td>{level}</td><td>{grade}</td><td>{age}</td><td>{stage}</td>
                    <td className="check">✓ Open</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ fontSize: "0.82rem", color: "var(--grey)", marginTop: "1rem", textAlign: "center" }}>* Age guidelines are approximate. Placement may be determined by assessment results and prior academic records.</p>
        </div>
      </section>

      {/* REQUIREMENTS + FEES + FAQ */}
      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ gap: "3rem", alignItems: "flex-start" }}>
            <FadeUp>
              <div className="section-label">What to Bring</div>
              <h3 style={{ marginBottom: "1rem" }}>Documents Required<br />for <span className="text-gold">Enrolment</span></h3>
              <span className="gold-divider"></span>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {[
                  ["📄", "Birth certificate (original + copy)"],
                  ["📸", "Recent passport size photos (x2)"],
                  ["🎓", "Previous school report (if applicable)"],
                  ["💉", "Immunisation / health card"],
                  ["🪪", "Parent / Guardian national ID copy"],
                  ["📋", "Completed application form (collected at school)"],
                ].map(([icon, text]) => (
                  <div key={text} style={{ display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.9rem", background: "var(--bg-surface-soft)", borderRadius: "5px", fontSize: "0.9rem" }}>
                    <span style={{ color: "var(--gold)", fontSize: "1.2rem", flexShrink: 0 }}>{icon}</span> {text}
                  </div>
                ))}
              </div>
            </FadeUp>

            <FadeUp>
              <div className="highlight-box" style={{ marginBottom: "1.5rem" }}>
                <h3 style={{ fontSize: "1.3rem", marginBottom: "0.5rem", color: "var(--gold)" }}>School Fees</h3>
                <p style={{ color: "rgba(255,255,255,0.8)", marginBottom: "1.2rem" }}>Our fee structure is designed to be competitive and accessible, reflecting the quality of education and facilities provided.</p>
                <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.88rem" }}>For a detailed fee breakdown covering tuition, activity, and other levies, please contact our admissions office directly.</p>
                <div style={{ marginTop: "1.5rem", display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                  <a href="tel:+254722407837" className="btn btn-gold" style={{ fontSize: "0.85rem", padding: "0.7rem 1.4rem" }}>📞 Call for Fees</a>
                  <a href="https://wa.me/254722407837" target="_blank" rel="noopener" className="btn btn-outline" style={{ fontSize: "0.85rem", padding: "0.7rem 1.4rem" }}>💬 WhatsApp Us</a>
                </div>
              </div>

              <div style={{ background: "var(--bg-surface-soft)", borderRadius: "8px", padding: "1.8rem" }}>
                <h4 style={{ marginBottom: "1rem", color: "var(--text-strong)" }}>Frequently Asked Questions</h4>
                {faqs.map((faq, i) => (
                  <div key={i} className="accordion-item">
                    <button
                      className="accordion-btn"
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    >
                      {faq.q} <span className="acc-icon">{openFaq === i ? "−" : "+"}</span>
                    </button>
                    {openFaq === i && (
                      <div className="accordion-body">{faq.a}</div>
                    )}
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>
        </div>
      </section>
    </>
  );
}
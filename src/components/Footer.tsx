import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <>
    <footer className="footer">
      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <Image src="/img/clear-logo.png" alt="Chrisco Educational Centre" width={48} height={48} />
              <p>Nurturing academic excellence, strong character, and a passion for lifelong learning, rooted in faith, striving for success.</p>
              <span className="footer-motto">&quot;Foundation for Success&quot;</span>
            </div>

            <div className="footer-col">
              <h5>Quick Links</h5>
              <ul>
                <li><Link href="/">Home</Link></li>
                <li><Link href="/about">About Us</Link></li>
                <li><Link href="/academics">Academics</Link></li>
                <li><Link href="/facilities">Facilities</Link></li>
                <li><Link href="/cocurricular">Co Curricular</Link></li>
                <li><Link href="/admissions">Admissions</Link></li>
                <li><Link href="/gallery">Gallery</Link></li>
                <li><Link href="/contact">Contact</Link></li>
              </ul>
            </div>

            <div className="footer-col">
              <h5>Academic Levels</h5>
              <ul>
                <li><Link href="/academics">Play Group</Link></li>
                <li><Link href="/academics">Pre-Primary (PP1–PP2)</Link></li>
                <li><Link href="/academics">Lower Primary (Gr 1–3)</Link></li>
                <li><Link href="/academics">Upper Primary (Gr 4–6)</Link></li>
                <li><Link href="/academics">Junior Secondary (Gr 7–9)</Link></li>
              </ul>
            </div>

            <div className="footer-col">
              <h5>Contact Us</h5>
              <div className="footer-contact-item">
                <span className="fc-icon">📍</span><span>Woodley Estate, Nairobi, Kenya</span>
              </div>
              <div className="footer-contact-item">
                <span className="fc-icon">📞</span><a href="tel:+254722407837">+254 728 411 547</a>
              </div>
              <div className="footer-contact-item">
                <span className="fc-icon">✉</span><a href="mailto:chriscoeducational@yahoo.com ">chriscoeducational@yahoo.com </a>
              </div>
              <div className="footer-contact-item">
                <span className="fc-icon">🕐</span>
                <span>Mon–Fri: 7:00am – 5:00pm<br />Sat: 8:00am – 12:00pm</span>
              </div>
              <div className="footer-social" style={{ marginTop: "1rem" }}>
                <a href="#" title="Facebook" aria-label="Facebook">f</a>
                <a href="#" title="Twitter/X" aria-label="Twitter">𝕏</a>
                <a href="https://wa.me/254728411547" title="WhatsApp" aria-label="WhatsApp">W</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem" }}>
          <span>© 2026 Chrisco Educational Centre. All rights reserved.</span>
          <span>Designed with ✦ for Excellence in Education</span>
        </div>
      </div>
      </footer>
    </>
  );
}
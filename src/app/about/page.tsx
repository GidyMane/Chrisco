// src/app/about/page.tsx
import FadeUp from "@/components/FadeUp";
import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <>
      {/* PAGE HERO */}
      <section className="page-hero">
        <div className="container page-hero-content">
          <div className="breadcrumb"><Link href="/">Home</Link> › <span>About Us</span></div>
          <h1>About Chrisco<br />Educational Centre</h1>
          <p>A story of faith, passion, and an unwavering commitment to every child&apos;s potential.</p>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: "center", gap: "4rem" }}>
            <FadeUp>
              <div className="section-label">Our Story</div>
              <h2 className="section-heading">Built on Faith,<br />Driven by <span className="text-gold">Excellence</span></h2>
              <span className="gold-divider"></span>
              <p style={{ marginBottom: "1rem" }}>Chrisco Educational Centre was founded on a simple but powerful belief, that every child, regardless of background, deserves access to a world class education rooted in strong values and guided by faith.</p>
              <p style={{ marginBottom: "1rem" }}>Nestled in the heart of Woodley, Nairobi, our school has grown over the years from a small learning centre into a vibrant educational community serving hundreds of families across Nairobi. Through every phase of growth, our founding principles have remained unchanged.</p>
              <p>We believe that education is not merely the transfer of knowledge. It is the formation of character, the cultivation of curiosity, and the building of a confident, compassionate generation ready to shape Kenya&apos;s future.</p>
            </FadeUp>
            <FadeUp>
              <div style={{ borderRadius: "12px", padding: "3rem", color: "white", position: "relative", overflow: "hidden", minHeight: "420px" }}>
                <Image
                  src="/img/image11.jpeg"
                  alt="Chrisco pupils gathered for assembly outside the main building"
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  style={{ objectFit: "cover", zIndex: 0 }}
                />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(10,22,40,0.6), rgba(26,52,96,0.5))", zIndex: 1 }}></div>
                <div style={{ position: "relative", zIndex: 2 }}>
                  <div style={{ marginBottom: "2rem" }}>
                    <div style={{ fontSize: "3rem", marginBottom: "0.5rem", filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.5))" }}>📜</div>
                    <h3 style={{ color: "var(--gold-light)", marginBottom: "0.5rem", textShadow: "0 1px 8px rgba(0,0,0,0.6)" }}>Founded</h3>
                    <p style={{ color: "rgba(255,255,255,0.95)", textShadow: "0 1px 6px rgba(0,0,0,0.6)" }}>Over two decades ago in Woodley, Nairobi, with a vision to provide quality, values centred education accessible to all.</p>
                  </div>
                  <div style={{ marginBottom: "2rem" }}>
                    <div style={{ fontSize: "3rem", marginBottom: "0.5rem", filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.5))" }}>🌍</div>
                    <h3 style={{ color: "var(--gold-light)", marginBottom: "0.5rem", textShadow: "0 1px 8px rgba(0,0,0,0.6)" }}>Location</h3>
                    <p style={{ color: "rgba(255,255,255,0.95)", textShadow: "0 1px 6px rgba(0,0,0,0.6)" }}>Woodley Estate, Nairobi, conveniently accessible to families across the city.</p>
                  </div>
                  <div>
                    <div style={{ fontSize: "3rem", marginBottom: "0.5rem", filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.5))" }}>📋</div>
                    <h3 style={{ color: "var(--gold-light)", marginBottom: "0.5rem", textShadow: "0 1px 8px rgba(0,0,0,0.6)" }}>Accreditation</h3>
                    <p style={{ color: "rgba(255,255,255,0.95)", textShadow: "0 1px 6px rgba(0,0,0,0.6)" }}>Registered and compliant with the Kenya Institute of Curriculum Development (KICD) and the Ministry of Education.</p>
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* VISION / MISSION / VALUES */}
      <section className="section bg-off" id="vision">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: "540px", margin: "0 auto 3rem" }}>
            <div className="section-label">Who We Are</div>
            <h2 className="section-heading">Vision, Mission &amp; <span className="text-gold">Core Values</span></h2>
            <span className="gold-divider centered"></span>
          </div>
          <div className="grid-3">
            <FadeUp style={{ background: "var(--navy)", borderRadius: "10px", padding: "2.5rem", textAlign: "center" }}>
              <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>👁</div>
              <h3 style={{ color: "var(--gold)", marginBottom: "1rem" }}>Our Vision</h3>
              <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "0.95rem", lineHeight: "1.7" }}>&quot;Foundation For Success&quot;</p>
            </FadeUp>
            <FadeUp style={{ background: "var(--crimson)", borderRadius: "10px", padding: "2.5rem", textAlign: "center" }}>
              <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🎯</div>
              <h3 style={{ color: "var(--gold-light)", marginBottom: "1rem" }}>Our Mission</h3>
              <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "0.95rem", lineHeight: "1.7" }}>&quot;Meet The Needs Of The Total Man:
                <ul>
                  <li>Mentally</li>
                  <li>Physically</li>
                  <li>Socially</li>
                  <li>Spiritually</li>
                </ul>
                &quot;
              </p>
            </FadeUp>
            <FadeUp style={{ background: "var(--gold)", borderRadius: "10px", padding: "2.5rem", textAlign: "center" }}>
              <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>⚓</div>
              <h3 style={{ color: "var(--navy)", marginBottom: "1rem" }}>Our Motto</h3>
              <p style={{ color: "rgba(10,22,40,0.8)", fontSize: "1.1rem", fontFamily: "var(--font-display)", fontStyle: "italic", fontWeight: "700", lineHeight: "1.5" }}>&quot;Foundation for Success&quot;</p>
              <p style={{ color: "rgba(10,22,40,0.7)", fontSize: "0.88rem", marginTop: "0.75rem" }}>Everything we do is designed to lay a strong, lasting foundation for every student&apos;s lifelong journey of success.</p>
            </FadeUp>
          </div>

          {/* Core Values */}
          <div style={{ marginTop: "3rem" }} id="values">
            <h3 style={{ textAlign: "center", marginBottom: "2rem" }}>Our Core Values</h3>
            <div className="grid-3">
              <FadeUp className="icon-box" style={{ textAlign: "center" }}>
                <div className="icon" style={{ margin: "0 auto 1rem" }}>✝️</div>
                <h4>Glorifying God</h4>
                <p>Grounded in Christian values that shape character and guide every decision we make.</p>
              </FadeUp>
              <FadeUp className="icon-box" style={{ textAlign: "center" }}>
                <div className="icon" style={{ margin: "0 auto 1rem" }}>⚡</div>
                <h4>Excellence</h4>
                <p>An unwavering commitment to the highest standards in everything we do.</p>
              </FadeUp>
              <FadeUp className="icon-box" style={{ textAlign: "center" }}>
                <div className="icon" style={{ margin: "0 auto 1rem" }}>🤝</div>
                <h4>Discipline</h4>
                <p>Honesty and transparency, doing the right thing even when no one is watching.</p>
              </FadeUp>
            </div>
          </div>
        </div>
      </section>

      {/* PRINCIPAL'S MESSAGE */}
      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: "center", gap: "4rem" }}>
            <FadeUp style={{ textAlign: "center" }}>
              <div style={{ width: "200px", height: "200px", borderRadius: "50%", background: "linear-gradient(135deg,var(--navy),var(--navy-light))", margin: "0 auto 1.5rem", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "5rem", border: "5px solid var(--gold)" }}>
                👨‍💼
              </div>
              <h3>The Principal</h3>
              <p style={{ color: "var(--gold)", fontWeight: "600", fontSize: "0.9rem", letterSpacing: "0.05em" }}>Chrisco Educational Centre</p>
            </FadeUp>
            <FadeUp>
              <div className="section-label">From the Principal&apos;s Desk</div>
              <h2 className="section-heading">A Message of <span className="text-gold">Welcome</span></h2>
              <span className="gold-divider"></span>
              <p style={{ marginBottom: "1rem", fontStyle: "italic", fontSize: "1.05rem", color: "var(--text-body)", borderLeft: "3px solid var(--gold)", paddingLeft: "1rem" }}>&quot;At Chrisco, we believe education is the greatest gift we can give a child. It is not merely academic. It is about shaping a human being of character, courage, and compassion.&quot;</p>
              <p style={{ marginBottom: "1rem" }}>Welcome to Chrisco Educational Centre. Whether you are a current family, a prospective parent, or a member of our school community, we are delighted you are here. Our school is a place where every child matters, every teacher is passionate, and every day presents a new opportunity to grow.</p>
              <p>I invite you to come and visit us, walk our corridors, speak to our teachers, and see for yourself the extraordinary environment we have built together. We would be honoured to welcome your family into ours.</p>
              <div style={{ marginTop: "1.5rem", display: "flex", alignItems: "center", gap: "1rem" }}>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", fontStyle: "italic", color: "var(--text-strong)" }}>The Principal</div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* LEADERSHIP TEAM */}
      <section className="section bg-off">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: "500px", margin: "0 auto 3rem" }}>
            <div className="section-label">Our Leadership</div>
            <h2 className="section-heading">The Team Behind <span className="text-gold">Our Success</span></h2>
            <span className="gold-divider centered"></span>
          </div>
          <div className="grid-4">
            <FadeUp className="card" style={{ textAlign: "center", padding: "2rem 1.5rem" }}>
              <div style={{ width: "80px", height: "80px", borderRadius: "50%", background: "linear-gradient(135deg,var(--navy),var(--navy-light))", margin: "0 auto 1rem", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2.2rem", border: "3px solid var(--gold)" }}>👨‍💼</div>
              <h4 style={{ fontSize: "0.98rem" }}>Principal</h4>
              <p style={{ fontSize: "0.8rem", color: "var(--grey)", marginTop: "0.2rem" }}>School Leadership &amp; Vision</p>
            </FadeUp>
            <FadeUp className="card" style={{ textAlign: "center", padding: "2rem 1.5rem" }}>
              <div style={{ width: "80px", height: "80px", borderRadius: "50%", background: "linear-gradient(135deg,var(--crimson),#a82020)", margin: "0 auto 1rem", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2.2rem", border: "3px solid var(--gold)" }}>👩‍💼</div>
              <h4 style={{ fontSize: "0.98rem" }}>Deputy Principal</h4>
              <p style={{ fontSize: "0.8rem", color: "var(--grey)", marginTop: "0.2rem" }}>Academics &amp; Curriculum</p>
            </FadeUp>
            <FadeUp className="card" style={{ textAlign: "center", padding: "2rem 1.5rem" }}>
              <div style={{ width: "80px", height: "80px", borderRadius: "50%", background: "linear-gradient(135deg,var(--gold),#b8821a)", margin: "0 auto 1rem", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2.2rem", border: "3px solid var(--navy)" }}>👩‍🏫</div>
              <h4 style={{ fontSize: "0.98rem" }}>Head of Academics</h4>
              <p style={{ fontSize: "0.8rem", color: "var(--grey)", marginTop: "0.2rem" }}>Teaching &amp; Learning</p>
            </FadeUp>
            <FadeUp className="card" style={{ textAlign: "center", padding: "2rem 1.5rem" }}>
              <div style={{ width: "80px", height: "80px", borderRadius: "50%", background: "linear-gradient(135deg,var(--navy-light),var(--navy))", margin: "0 auto 1rem", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2.2rem", border: "3px solid var(--gold)" }}>👨‍💻</div>
              <h4 style={{ fontSize: "0.98rem" }}>Director of Admissions</h4>
              <p style={{ fontSize: "0.8rem", color: "var(--grey)", marginTop: "0.2rem" }}>Enrolment &amp; Parent Relations</p>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* COMMUNITY PHOTO BANNER */}
      <section style={{ position: "relative", height: "360px", overflow: "hidden" }}>
        <Image
          src="/img/image2.jpeg"
          alt="The Chrisco student community gathered outside the main building"
          fill
          sizes="100vw"
          style={{ objectFit: "cover" }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 0%, transparent 55%, rgba(10,22,40,0.55) 100%)" }}></div>
        <div className="container" style={{ position: "relative", height: "100%", display: "flex", alignItems: "flex-end", paddingBottom: "2rem" }}>
          <div>
            <p style={{ color: "var(--gold-light)", fontWeight: "700", letterSpacing: "0.08em", textTransform: "uppercase", fontSize: "0.8rem", marginBottom: "0.4rem", textShadow: "0 1px 8px rgba(0,0,0,0.7)" }}>One Big Family</p>
            <h3 style={{ color: "white", margin: 0, textShadow: "0 2px 10px rgba(0,0,0,0.7)" }}>Built and Led by People Who Care</h3>
          </div>
        </div>
      </section>

      {/* AWARDS & RECOGNITION */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: "500px", margin: "0 auto 3rem" }}>
            <div className="section-label">Recognition</div>
            <h2 className="section-heading">Awards &amp; <span className="text-gold">Achievements</span></h2>
            <span className="gold-divider centered"></span>
          </div>
          <div className="grid-3">
            <FadeUp className="card" style={{ padding: "2rem", display: "flex", gap: "1.2rem", alignItems: "flex-start" }}>
              <div style={{ fontSize: "2.5rem", flexShrink: 0 }}>🏅</div>
              <div>
                <h4>Best School in Woodley</h4>
                <p style={{ fontSize: "0.88rem", color: "var(--grey)" }}>Recognised by the Nairobi County Education Board for outstanding academic results and community impact.</p>
              </div>
            </FadeUp>
            <FadeUp className="card" style={{ padding: "2rem", display: "flex", gap: "1.2rem", alignItems: "flex-start" }}>
              <div style={{ fontSize: "2.5rem", flexShrink: 0 }}>🎖</div>
              <div>
                <h4>CBC Implementation Champion</h4>
                <p style={{ fontSize: "0.88rem", color: "var(--grey)" }}>Commended by the Kenya Institute of Curriculum Development for exemplary CBC curriculum delivery.</p>
              </div>
            </FadeUp>
            <FadeUp className="card" style={{ padding: "2rem", display: "flex", gap: "1.2rem", alignItems: "flex-start" }}>
              <div style={{ fontSize: "2.5rem", flexShrink: 0 }}>⭐</div>
              <div>
                <h4>Community Excellence Award</h4>
                <p style={{ fontSize: "0.88rem", color: "var(--grey)" }}>Honoured for consistent community service, character development, and faith based education leadership.</p>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>
    </>
  );
}
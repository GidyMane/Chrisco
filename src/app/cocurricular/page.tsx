// src/app/cocurricular/page.tsx
import Link from "next/link";
import Image from "next/image";
import FadeUp from "@/components/FadeUp";

export default function CoCurricular() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-content">
          <div className="breadcrumb"><Link href="/">Home</Link> › <span>Co Curricular</span></div>
          <h1>Beyond the<br />Classroom</h1>
          <p>Developing the whole child, every talent, every passion, every strength, through vibrant co curricular programmes.</p>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: "center", gap: "4rem" }}>
            <FadeUp>
              <div className="section-label">Our Philosophy</div>
              <h2 className="section-heading">Education Beyond<br />the <span className="text-gold">Textbook</span></h2>
              <span className="gold-divider"></span>
              <p style={{ marginBottom: "1rem" }}>At Chrisco, we deeply believe that the most important qualities a child develops, teamwork, resilience, creativity, leadership, and confidence, are often forged outside the classroom.</p>
              <p style={{ marginBottom: "1rem" }}>Our co curricular programme is extensive, inclusive, and designed to ensure every child finds something they love. Whether on the football pitch, in the choir, at a Scout camp, or behind an easel, we want every student to discover and develop their unique gifts.</p>
              <p>These activities are not extras. They are an integral part of the Chrisco education, weaving character development and holistic growth into every aspect of school life.</p>
            </FadeUp>
            <FadeUp>
              <div className="grid-2" style={{ gap: "1rem" }}>
                <div style={{ background: "var(--navy)", borderRadius: "8px", padding: "1.5rem", textAlign: "center", color: "var(--white)" }}>
                  <div style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>🎯</div>
                  <strong style={{ color: "var(--gold)" }}>Leadership</strong>
                  <p style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.7)", marginTop: "0.3rem" }}>Opportunities to lead, inspire, and take responsibility</p>
                </div>
                <div style={{ background: "var(--crimson)", borderRadius: "8px", padding: "1.5rem", textAlign: "center", color: "var(--white)" }}>
                  <div style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>🤝</div>
                  <strong style={{ color: "var(--gold-light)" }}>Teamwork</strong>
                  <p style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.7)", marginTop: "0.3rem" }}>Learning to collaborate, support, and achieve together</p>
                </div>
                <div style={{ background: "var(--gold)", borderRadius: "8px", padding: "1.5rem", textAlign: "center" }}>
                  <div style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>💡</div>
                  <strong style={{ color: "var(--navy)" }}>Creativity</strong>
                  <p style={{ fontSize: "0.82rem", color: "rgba(10,22,40,0.7)", marginTop: "0.3rem" }}>Freedom to explore, create, and express</p>
                </div>
                <div style={{ background: "var(--navy-light)", borderRadius: "8px", padding: "1.5rem", textAlign: "center", color: "var(--white)" }}>
                  <div style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>💪</div>
                  <strong style={{ color: "var(--gold)" }}>Resilience</strong>
                  <p style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.7)", marginTop: "0.3rem" }}>Building grit, determination, and a growth mindset</p>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ACTIVITIES */}
      <section className="section bg-off">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: "540px", margin: "0 auto 3rem" }}>
            <div className="section-label">Our Programmes</div>
            <h2 className="section-heading">Something for <span className="text-gold">Every Child</span></h2>
            <span className="gold-divider centered"></span>
          </div>

          {/* MUSIC */}
          <FadeUp style={{ background: "var(--bg-surface)", borderRadius: "10px", overflow: "hidden", boxShadow: "var(--shadow-sm)", marginBottom: "2rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "280px 1fr" }}>
              <div style={{ background: "linear-gradient(135deg,#8b1a1a,#a82020)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "3rem 2rem", textAlign: "center" }}>
                <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>🎵</div>
                <h3 style={{ color: "var(--white)" }}>Music<br />Programme</h3>
                <span style={{ background: "rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.85)", fontSize: "0.75rem", padding: "0.3rem 0.8rem", borderRadius: "3px", marginTop: "0.5rem", letterSpacing: "0.08em" }}>ALL LEVELS</span>
              </div>
              <div style={{ padding: "2.5rem" }}>
                <p style={{ marginBottom: "1.2rem" }}>Music is a cornerstone of the Chrisco co curricular programme. Our music department nurtures vocal talent, instrumental skills, and an appreciation for the power of music as a form of communication, worship, and expression.</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem", marginBottom: "1.5rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.88rem" }}><span style={{ color: "var(--gold)" }}>♪</span> School Choir (primary &amp; junior)</div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.88rem" }}><span style={{ color: "var(--gold)" }}>♪</span> Individual instrument lessons</div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.88rem" }}><span style={{ color: "var(--gold)" }}>♪</span> Piano, guitar, keyboard &amp; more</div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.88rem" }}><span style={{ color: "var(--gold)" }}>♪</span> Annual School Concert</div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.88rem" }}><span style={{ color: "var(--gold)" }}>♪</span> Music Festival participation</div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.88rem" }}><span style={{ color: "var(--gold)" }}>♪</span> Praise &amp; Worship team</div>
                </div>
                <div style={{ background: "var(--bg-surface-soft)", borderRadius: "6px", padding: "1rem", fontSize: "0.85rem", color: "var(--grey)" }}>
                  🏅 Our choir has represented the school at multiple Nairobi Music Festival competitions with distinction.
                </div>
              </div>
            </div>
          </FadeUp>

          {/* SPORTS */}
          <FadeUp style={{ background: "var(--bg-surface)", borderRadius: "10px", overflow: "hidden", boxShadow: "var(--shadow-sm)", marginBottom: "2rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "280px 1fr" }}>
              <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", padding: "1.5rem", textAlign: "center", minHeight: "100%" }}>
                <Image
                  src="/img/image15.jpeg"
                  alt="Chrisco pupils warming up outdoors for sports"
                  fill
                  sizes="280px"
                  style={{ objectFit: "cover", zIndex: 0 }}
                />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 0%, transparent 45%, rgba(13,74,45,0.55) 100%)", zIndex: 1 }}></div>
                <div style={{ position: "relative", zIndex: 2 }}>
                  <h3 style={{ color: "var(--white)", textShadow: "0 2px 10px rgba(0,0,0,0.7)" }}>Sports<br />Programme</h3>
                  <span style={{ background: "rgba(0,0,0,0.4)", color: "rgba(255,255,255,0.95)", fontSize: "0.75rem", padding: "0.3rem 0.8rem", borderRadius: "3px", marginTop: "0.5rem", letterSpacing: "0.08em", display: "inline-block" }}>GRADES 3 TO 9</span>
                </div>
              </div>
              <div style={{ padding: "2.5rem" }}>
                <p style={{ marginBottom: "1.2rem" }}>Sport at Chrisco is about more than winning. It is about building character, discipline, and the ability to perform under pressure. Our competitive sports programme gives students the opportunity to develop athletically and represent their school with pride.</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem", marginBottom: "1.5rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.88rem" }}><span style={{ color: "var(--gold)" }}>⚡</span> Boys&apos; &amp; Girls&apos; Football Teams</div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.88rem" }}><span style={{ color: "var(--gold)" }}>⚡</span> Athletics (track &amp; field)</div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.88rem" }}><span style={{ color: "var(--gold)" }}>⚡</span> Basketball &amp; Volleyball</div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.88rem" }}><span style={{ color: "var(--gold)" }}>⚡</span> Netball for girls</div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.88rem" }}><span style={{ color: "var(--gold)" }}>⚡</span> Competitions against other schools</div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.88rem" }}><span style={{ color: "var(--gold)" }}>⚡</span> Nairobi Regional Championships</div>
                </div>
                <div style={{ background: "var(--bg-surface-soft)", borderRadius: "6px", padding: "1rem", fontSize: "0.85rem", color: "var(--grey)" }}>
                  🏅 Our football team qualified for the Nairobi Zonal Championship finals in 2024/2025.
                </div>
              </div>
            </div>
          </FadeUp>

          {/* SCOUTS */}
          <FadeUp style={{ background: "var(--bg-surface)", borderRadius: "10px", overflow: "hidden", boxShadow: "var(--shadow-sm)", marginBottom: "2rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "280px 1fr" }}>
              <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", padding: "1.5rem", textAlign: "center", minHeight: "100%" }}>
                <Image
                  src="/img/image12.jpeg"
                  alt="Chrisco scouts on an outdoor trip near the camp office"
                  fill
                  sizes="280px"
                  style={{ objectFit: "cover", zIndex: 0 }}
                />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 0%, transparent 45%, rgba(26,52,96,0.55) 100%)", zIndex: 1 }}></div>
                <div style={{ position: "relative", zIndex: 2 }}>
                  <h3 style={{ color: "var(--white)", textShadow: "0 2px 10px rgba(0,0,0,0.7)" }}>Scouts &amp;<br />Life Skills</h3>
                  <span style={{ background: "rgba(0,0,0,0.4)", color: "rgba(255,255,255,0.95)", fontSize: "0.75rem", padding: "0.3rem 0.8rem", borderRadius: "3px", marginTop: "0.5rem", letterSpacing: "0.08em", display: "inline-block" }}>GRADES 4 TO 9</span>
                </div>
              </div>
              <div style={{ padding: "2.5rem" }}>
                <p style={{ marginBottom: "1.2rem" }}>Scouting at Chrisco develops the leadership, service, and practical life skills that no textbook can teach. Through structured programme activities, community service, and outdoor adventures, our scouts emerge as capable, confident, and compassionate young leaders.</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem", marginBottom: "1.5rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.88rem" }}><span style={{ color: "var(--gold)" }}>⚜</span> Registered Kenya Scouts troop</div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.88em" }}><span style={{ color: "var(--gold)" }}>⚜</span> Leadership development</div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.88rem" }}><span style={{ color: "var(--gold)" }}>⚜</span> Community service projects</div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.88rem" }}><span style={{ color: "var(--gold)" }}>⚜</span> Outdoor camping &amp; navigation</div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.88rem" }}><span style={{ color: "var(--gold)" }}>⚜</span> First aid &amp; survival skills</div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.88rem" }}><span style={{ color: "var(--gold)" }}>⚜</span> National Jamboree participation</div>
                </div>
                <div style={{ background: "var(--bg-surface-soft)", borderRadius: "6px", padding: "1rem", fontSize: "0.85rem", color: "var(--grey)" }}>
                  🏅 Our scouts regularly participate in the Kenya Scout Association district activities and leadership programmes.
                </div>
              </div>
            </div>
          </FadeUp>

          {/* ARTS */}
          <FadeUp style={{ background: "var(--bg-surface)", borderRadius: "10px", overflow: "hidden", boxShadow: "var(--shadow-sm)" }}>
            <div style={{ display: "grid", gridTemplateColumns: "280px 1fr" }}>
              <div style={{ background: "linear-gradient(135deg,#4a1a6b,#6b2d9b)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "3rem 2rem", textAlign: "center" }}>
                <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>🎨</div>
                <h3 style={{ color: "var(--white)" }}>Arts &amp;<br />Crafts</h3>
                <span style={{ background: "rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.85)", fontSize: "0.75rem", padding: "0.3rem 0.8rem", borderRadius: "3px", marginTop: "0.5rem", letterSpacing: "0.08em" }}>ALL LEVELS</span>
              </div>
              <div style={{ padding: "2.5rem" }}>
                <p style={{ marginBottom: "1.2rem" }}>Creativity is one of the most valuable competencies a child can develop. Our arts and crafts programme provides rich, hands on opportunities for students to express themselves visually, develop fine motor skills, and explore their aesthetic sensibilities.</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem", marginBottom: "1.5rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.88rem" }}><span style={{ color: "var(--gold)" }}>★</span> Drawing &amp; Painting</div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.88rem" }}><span style={{ color: "var(--gold)" }}>★</span> Sculpture &amp; Modelling</div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.88rem" }}><span style={{ color: "var(--gold)" }}>★</span> Textile art &amp; weaving</div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.88rem" }}><span style={{ color: "var(--gold)" }}>★</span> Mixed media projects</div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.88rem" }}><span style={{ color: "var(--gold)" }}>★</span> Annual Art Exhibition</div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.88rem" }}><span style={{ color: "var(--gold)" }}>★</span> National competition entries</div>
                </div>
                <div style={{ background: "var(--bg-surface-soft)", borderRadius: "6px", padding: "1rem", fontSize: "0.85rem", color: "var(--grey)" }}>
                  🏅 Students showcase their work annually at our School Arts Exhibition, attended by parents and the wider community.
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* CLUBS */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: "500px", margin: "0 auto 3rem" }}>
            <div className="section-label">Student Clubs</div>
            <h2 className="section-heading">Our Student <span className="text-gold">Clubs</span></h2>
            <span className="gold-divider centered"></span>
          </div>
          <div className="grid-4">
            <FadeUp className="icon-box" style={{ textAlign: "center" }}>
              <div className="icon" style={{ margin: "0 auto 1rem" }}>📖</div>
              <h4>Reading Club</h4>
              <p style={{ fontSize: "0.85rem" }}>Fostering a love of literature through guided reading, book discussions, and storytelling.</p>
            </FadeUp>
            <FadeUp className="icon-box" style={{ textAlign: "center" }}>
              <div className="icon" style={{ margin: "0 auto 1rem" }}>🔭</div>
              <h4>Science Club</h4>
              <p style={{ fontSize: "0.85rem" }}>Hands on experiments, science fairs, and exploration beyond the classroom curriculum.</p>
            </FadeUp>
            <FadeUp className="icon-box" style={{ textAlign: "center" }}>
              <div className="icon" style={{ margin: "0 auto 1rem" }}>🎭</div>
              <h4>Drama Club</h4>
              <p style={{ fontSize: "0.85rem" }}>Building confidence, public speaking, and expression through theatre and performance.</p>
            </FadeUp>
            <FadeUp className="icon-box" style={{ textAlign: "center" }}>
              <div className="icon" style={{ margin: "0 auto 1rem" }}>🌍</div>
              <h4>Debate Club</h4>
              <p style={{ fontSize: "0.85rem" }}>Developing critical thinking, research skills, and the courage to speak persuasively.</p>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: "linear-gradient(135deg,var(--navy),var(--navy-light))", padding: "4rem 0" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <h2 style={{ color: "var(--white)", marginBottom: "0.75rem" }}>Help Your Child <span style={{ color: "var(--gold)" }}>Find Their Passion</span></h2>
          <p style={{ color: "rgba(255,255,255,0.7)", maxWidth: "480px", margin: "0 auto 2rem" }}>Enrol at Chrisco and watch your child discover talents you never knew they had.</p>
          <Link href="/admissions" className="btn btn-gold">Apply for Admission →</Link>
        </div>
      </section>
    </>
  );
}
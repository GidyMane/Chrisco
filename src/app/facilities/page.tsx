import Link from "next/link";
import Image from "next/image";
import FadeUp from "@/components/FadeUp";

export default function Facilities() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-content">
          <div className="breadcrumb"><Link href="/">Home</Link> › <span>Facilities</span></div>
          <h1>Facilities Built<br />to Inspire</h1>
          <p>Every space at Chrisco is designed to inspire discovery, fuel curiosity, and support every dimension of your child&apos;s development.</p>
        </div>
      </section>

      {/* INTRO */}
      <section className="section">
        <div className="container" style={{ textAlign: "center", maxWidth: "700px", margin: "0 auto" }}>
          <div className="section-label">Our Campus</div>
          <h2 className="section-heading">An Environment Built for <span className="text-gold">Learning</span></h2>
          <span className="gold-divider centered"></span>
          <p>Great education requires great spaces. At Chrisco Educational Centre, we have invested in facilities that don&apos;t just support learning, they inspire it. From advanced laboratories to vibrant creative spaces and spacious sports grounds, every corner of our campus is designed with our students in mind.</p>
        </div>
      </section>

      {/* CAMPUS PHOTO */}
      <section className="container" style={{ marginBottom: "1rem" }}>
        <div style={{ position: "relative", width: "100%", aspectRatio: "21/9", borderRadius: "12px", overflow: "hidden", boxShadow: "var(--shadow-md)" }}>
          <Image
            src="/img/image4.jpeg"
            alt="The Chrisco Educational Centre campus courtyard and main building"
            fill
            sizes="100vw"
            style={{ objectFit: "cover" }}
            priority
          />
        </div>
      </section>

      {/* FACILITIES GRID */}
      <section className="section bg-off">
        <div className="container">
          <div className="grid-2" style={{ gap: "2.5rem" }}>

            <FadeUp className="facility-card">
              <div className="facility-img" style={{ background: "linear-gradient(135deg, #0a1628, #1a3460)" }}>
                🔬
                <span className="facility-badge">STEM Hub</span>
              </div>
              <div className="facility-body">
                <h3 style={{ marginBottom: "0.5rem" }}>Science Laboratory</h3>
                <p style={{ marginBottom: "1.2rem", fontSize: "0.93rem", color: "var(--grey)" }}>Our fully equipped science laboratory brings the wonders of biology, chemistry, and physics to life. Students conduct hands on experiments that transform abstract concepts into vivid, memorable understanding.</p>
                <div className="facility-feature">Modern lab benches with safety equipment</div>
                <div className="facility-feature">Biology, Chemistry and Physics experiment kits</div>
                <div className="facility-feature">Microscopes and scientific instruments</div>
                <div className="facility-feature">Safety equipment and protective gear provided</div>
                <div className="facility-feature">Dedicated science teacher support</div>
              </div>
            </FadeUp>

            <FadeUp className="facility-card">
              <div className="facility-img" style={{ background: "linear-gradient(135deg, #112240, #0a3060)" }}>
                💻
                <span className="facility-badge">Digital Learning</span>
              </div>
              <div className="facility-body">
                <h3 style={{ marginBottom: "0.5rem" }}>Computer Laboratory</h3>
                <p style={{ marginBottom: "1.2rem", fontSize: "0.93rem", color: "var(--grey)" }}>In the digital age, computer literacy is not optional, it is essential. Our modern computer lab gives every student hands on access to technology, coding, digital literacy, and the confidence to thrive in a connected world.</p>
                <div className="facility-feature">Modern desktop and laptop computers</div>
                <div className="facility-feature">Fast, reliable internet connectivity</div>
                <div className="facility-feature">Digital literacy and coding programmes</div>
                <div className="facility-feature">Microsoft Office and educational software suite</div>
                <div className="facility-feature">Supervised, structured computer lessons</div>
              </div>
            </FadeUp>

            <FadeUp className="facility-card">
              <div className="facility-img" style={{ background: "linear-gradient(135deg, #8b1a1a, #a82020)" }}>
                🎵
                <span className="facility-badge">Creative Arts</span>
              </div>
              <div className="facility-body">
                <h3 style={{ marginBottom: "0.5rem" }}>Music Room</h3>
                <p style={{ marginBottom: "1.2rem", fontSize: "0.93rem", color: "var(--grey)" }}>Music is a language that crosses all boundaries. Our dedicated music room provides a vibrant space for students to discover instruments, develop vocal skills, and experience the joy and discipline of musical performance.</p>
                <div className="facility-feature">Wide range of musical instruments available</div>
                <div className="facility-feature">Individual and group music instruction</div>
                <div className="facility-feature">Choir rehearsal and performance preparation</div>
                <div className="facility-feature">Acoustic treatment for quality sound experience</div>
                <div className="facility-feature">Annual music recitals and performances</div>
              </div>
            </FadeUp>

            <FadeUp className="facility-card">
              <div className="facility-img" style={{ position: "relative" }}>
                <Image
                  src="/img/image10.jpeg"
                  alt="Chrisco pupils playing on the school sports field"
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  style={{ objectFit: "cover" }}
                />
                <span className="facility-badge">Active Learning</span>
              </div>
              <div className="facility-body">
                <h3 style={{ marginBottom: "0.5rem" }}>Sports Grounds</h3>
                <p style={{ marginBottom: "1.2rem", fontSize: "0.93rem", color: "var(--grey)" }}>Physical activity is integral to a child&apos;s wellbeing and development. Our spacious, well kept sports grounds provide the arena for competition, teamwork, discipline, and the pure joy of play.</p>
                <div className="facility-feature">Football pitch for matches and training</div>
                <div className="facility-feature">Athletics track for running and field events</div>
                <div className="facility-feature">Basketball and volleyball courts</div>
                <div className="facility-feature">Structured PE curriculum and sports coaching</div>
                <div className="facility-feature">Participation in competitions against other schools</div>
              </div>
            </FadeUp>

            <FadeUp className="facility-card">
              <div className="facility-img" style={{ background: "linear-gradient(135deg, #4a1a6b, #6b2d9b)" }}>
                🎨
                <span className="facility-badge">Creativity</span>
              </div>
              <div className="facility-body">
                <h3 style={{ marginBottom: "0.5rem" }}>Arts &amp; Creative Studio</h3>
                <p style={{ marginBottom: "1.2rem", fontSize: "0.93rem", color: "var(--grey)" }}>Creativity is a core competency in CBC, and in life. Our arts and creative studio is a vibrant, inspiring space where students explore visual arts, crafts, and creative expression as part of their holistic education.</p>
                <div className="facility-feature">Visual arts: painting, drawing, sculpture</div>
                <div className="facility-feature">Craft materials and textile arts</div>
                <div className="facility-feature">Annual student art exhibitions</div>
                <div className="facility-feature">Integration with CBC creative arts curriculum</div>
                <div className="facility-feature">Opportunities for national art competitions</div>
              </div>
            </FadeUp>

            <FadeUp className="facility-card">
              <div className="facility-img" style={{ background: "linear-gradient(135deg, #1a3460, #2a5080)" }}>
                📚
                <span className="facility-badge">Knowledge Hub</span>
              </div>
              <div className="facility-body">
                <h3 style={{ marginBottom: "0.5rem" }}>Library &amp; Resource Centre</h3>
                <p style={{ marginBottom: "1.2rem", fontSize: "0.93rem", color: "var(--grey)" }}>A love of reading is one of the greatest gifts education can give a child. Our library provides a rich, well stocked resource centre that supports independent research, guided reading, and a lifelong love of books.</p>
                <div className="facility-feature">Extensive collection of curriculum textbooks and fiction</div>
                <div className="facility-feature">Quiet study areas for focused learning</div>
                <div className="facility-feature">Structured library lessons and reading programmes</div>
                <div className="facility-feature">Digital resources and reference materials</div>
                <div className="facility-feature">Reading challenges and literacy competitions</div>
              </div>
            </FadeUp>

          </div>
        </div>
      </section>

      {/* ADDITIONAL FEATURES */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: "500px", margin: "0 auto 3rem" }}>
            <div className="section-label">Campus Features</div>
            <h2 className="section-heading">A Safe, Caring <span className="text-gold">Campus</span></h2>
            <span className="gold-divider centered"></span>
          </div>
          <div className="grid-4">
            <FadeUp className="icon-box" style={{ textAlign: "center" }}>
              <div className="icon" style={{ margin: "0 auto 1rem" }}>🔒</div>
              <h4>Secure Campus</h4>
              <p style={{ fontSize: "0.85rem" }}>Controlled access, perimeter fencing, and dedicated security personnel ensure every child is safe.</p>
            </FadeUp>
            <FadeUp className="icon-box" style={{ textAlign: "center" }}>
              <div className="icon" style={{ margin: "0 auto 1rem" }}>🍽️</div>
              <h4>Dining Hall</h4>
              <p style={{ fontSize: "0.85rem" }}>A clean, well run dining space serving nutritious, hygienically prepared meals daily.</p>
            </FadeUp>
            <FadeUp className="icon-box" style={{ textAlign: "center" }}>
              <div className="icon" style={{ margin: "0 auto 1rem" }}>🏥</div>
              <h4>First Aid Room</h4>
              <p style={{ fontSize: "0.85rem" }}>On site first aid facilities staffed by trained personnel, with emergency protocols in place.</p>
            </FadeUp>
            <FadeUp className="icon-box" style={{ textAlign: "center" }}>
              <div className="icon" style={{ margin: "0 auto 1rem" }}>🚌</div>
              <h4>Transport Links</h4>
              <p style={{ fontSize: "0.85rem" }}>Conveniently located in Woodley with easy matatu and public transport access from across Nairobi.</p>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: "var(--navy)", padding: "4rem 0" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <h2 style={{ color: "var(--white)", marginBottom: "0.75rem" }}>See Our Facilities <span style={{ color: "var(--gold)" }}>In Person</span></h2>
          <p style={{ color: "rgba(255,255,255,0.7)", maxWidth: "480px", margin: "0 auto 2rem" }}>Words and images can only tell part of the story. Book a school tour and walk our campus with your family.</p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/contact" className="btn btn-gold">Book a School Tour</Link>
            <Link href="/gallery" className="btn btn-outline">View Our Gallery</Link>
          </div>
        </div>
      </section>
    </>
  );
}
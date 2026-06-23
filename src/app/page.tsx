// src/app/page.tsx
import Link from "next/link";
import Image from "next/image";
import FadeUp from "@/components/FadeUp";
import Counter from "@/components/Counter";
import HeroCarousel from "@/components/HeroCarousel";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <HeroCarousel />
        <div className="hero-pattern"></div>
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">✦ Woodley, Nairobi, Est. 2005</div>
            <h1>A <em>Foundation</em> Built<br />for Every Child&apos;s<br />Success</h1>
            <p>Chrisco Educational Centre provides an enriching, faith based education that nurtures academic excellence, strong character, and lifelong curiosity.</p>
            <div className="hero-buttons">
              <Link href="/admissions" className="btn btn-gold">Apply for Admission</Link>
              <Link href="/about" className="btn btn-outline">Discover Our Story</Link>
            </div>
            <div className="hero-stats">
              <div className="hero-stat">
                <strong><Counter target={32} suffix="+" /></strong>
                <span>Years of Excellence</span>
              </div>
              <div className="hero-stat">
                <strong><Counter target={800} suffix="+" /></strong>
                <span>Students Enrolled</span>
              </div>
              <div className="hero-stat">
                <strong><Counter target={50} suffix="+" /></strong>
                <span>Qualified Educators</span>
              </div>
              <div className="hero-stat">
                <strong><Counter target={95} suffix="%" /></strong>
                <span>Parent Satisfaction</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <div className="stats-strip">
        <div className="container">
          <div className="grid-4">
            <FadeUp className="stat-item"><strong>CBC</strong><span>Curriculum Aligned</span></FadeUp>
            <FadeUp className="stat-item"><strong>5</strong><span>Academic Levels</span></FadeUp>
            <FadeUp className="stat-item"><strong>8+</strong><span>Co Curricular Clubs</span></FadeUp>
            <FadeUp className="stat-item"><strong>24/7</strong><span>Parent Portal Access</span></FadeUp>
          </div>
        </div>
      </div>

      {/* WHY CHRISCO */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: "600px", margin: "0 auto 3.5rem" }}>
            <div className="section-label">Why Choose Us</div>
            <h2 className="section-heading">More Than a School,<br />A Place Where Children <span className="text-gold">Thrive</span></h2>
            <span className="gold-divider centered"></span>
          </div>
          <div className="grid-3">
            <FadeUp className="icon-box">
              <div className="icon">🎓</div>
              <h4>Academic Excellence</h4>
              <p>Our CBC aligned curriculum is designed to challenge, inspire, and unlock every child&apos;s unique potential through holistic learning experiences.</p>
            </FadeUp>

            <FadeUp className="icon-box">
              <div className="icon">✝️</div>
              <h4>Faith Centred Values</h4>
              <p>We ground every student in strong moral values, integrity, and a sense of purpose that extends far beyond the classroom.</p>
            </FadeUp>

            <FadeUp className="icon-box">
              <div className="icon">🏫</div>
              <h4>Facilities Built to Inspire</h4>
              <p>From our science labs to our computer centre and sports grounds, our facilities create an environment of discovery and creativity.</p>
            </FadeUp>

            <FadeUp className="icon-box">
              <div className="icon">🌱</div>
              <h4>Holistic Development</h4>
              <p>Sports, music, scouts, and arts, we nurture the whole child, cultivating confidence, teamwork, and leadership at every level.</p>
            </FadeUp>

            <FadeUp className="icon-box">
              <div className="icon">👨‍🏫</div>
              <h4>Dedicated Educators</h4>
              <p>Our passionate, highly qualified teachers are committed to knowing each student personally and adapting to their individual learning style.</p>
            </FadeUp>

            <FadeUp className="icon-box">
              <div className="icon">🤝</div>
              <h4>Strong Community</h4>
              <p>We partner with parents as fellow educators, fostering open communication and a warm school community where every family belongs.</p>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* PHOTO STRIP */}
      <section className="container" style={{ marginBottom: "1rem" }}>
        <div className="grid-3" style={{ gap: "1rem" }}>
          <div style={{ position: "relative", width: "100%", aspectRatio: "1/1", borderRadius: "10px", overflow: "hidden" }}>
            <Image src="/img/image11.jpeg" alt="Chrisco pupils at morning assembly" fill sizes="(max-width: 900px) 100vw, 33vw" style={{ objectFit: "cover" }} />
          </div>
          <div style={{ position: "relative", width: "100%", aspectRatio: "1/1", borderRadius: "10px", overflow: "hidden" }}>
            <Image src="/img/image8.jpeg" alt="Chrisco learners working together on a class activity" fill sizes="(max-width: 900px) 100vw, 33vw" style={{ objectFit: "cover" }} />
          </div>
          <div style={{ position: "relative", width: "100%", aspectRatio: "1/1", borderRadius: "10px", overflow: "hidden" }}>
            <Image src="/img/image10.jpeg" alt="Chrisco pupils playing sports on the school field" fill sizes="(max-width: 900px) 100vw, 33vw" style={{ objectFit: "cover" }} />
          </div>
        </div>
      </section>

      {/* ACADEMIC LEVELS QUICK NAV */}
      <section className="section bg-off">
        <div className="container">
          <div style={{ maxWidth: "580px", marginBottom: "3rem" }}>
            <div className="section-label">Academic Pathway</div>
            <h2 className="section-heading">From Play Group to <span className="text-gold">Junior Secondary</span></h2>
            <span className="gold-divider"></span>
            <p className="section-subtext">A carefully structured journey that grows with your child from their very first day to the start of a bright future.</p>
          </div>
          <div className="grid-3" style={{ gap: "1.2rem" }}>
            <FadeUp className="card" style={{ padding: "2rem", display: "flex", alignItems: "center", gap: "1.2rem" }}>
              <div style={{ fontSize: "2.5rem" }}>🧸</div>
              <div>
                <h4>Play Group</h4>
                <p style={{ fontSize: "0.85rem", marginTop: "0.2rem" }}>Ages 2.5 – 4 · Joyful early learning foundations</p>
                <Link href="/academics" style={{ fontSize: "0.82rem", color: "var(--gold)", fontWeight: "600", marginTop: "0.5rem", display: "inline-block" }}>Learn more →</Link>
              </div>
            </FadeUp>

            <FadeUp className="card" style={{ padding: "2rem", display: "flex", alignItems: "center", gap: "1.2rem" }}>
              <div style={{ fontSize: "2.5rem" }}>🌟</div>
              <div>
                <h4>Pre-Primary (PP1–PP2)</h4>
                <p style={{ fontSize: "0.85rem", marginTop: "0.2rem" }}>Ages 4 – 6 · Literacy, numeracy &amp; creativity</p>
                <Link href="/academics" style={{ fontSize: "0.82rem", color: "var(--gold)", fontWeight: "600", marginTop: "0.5rem", display: "inline-block" }}>Learn more →</Link>
              </div>
            </FadeUp>

            <FadeUp className="card" style={{ padding: "2rem", display: "flex", alignItems: "center", gap: "1.2rem" }}>
              <div style={{ fontSize: "2.5rem" }}>📚</div>
              <div>
                <h4>Lower Primary (Gr 1–3)</h4>
                <p style={{ fontSize: "0.85rem", marginTop: "0.2rem" }}>Ages 6 – 9 · Core skills &amp; character building</p>
                <Link href="/academics" style={{ fontSize: "0.82rem", color: "var(--gold)", fontWeight: "600", marginTop: "0.5rem", display: "inline-block" }}>Learn more →</Link>
              </div>
            </FadeUp>

            <FadeUp className="card" style={{ padding: "2rem", display: "flex", alignItems: "center", gap: "1.2rem" }}>
              <div style={{ fontSize: "2.5rem" }}>🔬</div>
              <div>
                <h4>Upper Primary (Gr 4–6)</h4>
                <p style={{ fontSize: "0.85rem", marginTop: "0.2rem" }}>Ages 9 – 12 · Critical thinking &amp; discovery</p>
                <Link href="/academics" style={{ fontSize: "0.82rem", color: "var(--gold)", fontWeight: "600", marginTop: "0.5rem", display: "inline-block" }}>Learn more →</Link>
              </div>
            </FadeUp>

            <FadeUp className="card" style={{ padding: "2rem", display: "flex", alignItems: "center", gap: "1.2rem" }}>
              <div style={{ fontSize: "2.5rem" }}>🏆</div>
              <div>
                <h4>Junior Secondary (Gr 7–9)</h4>
                <p style={{ fontSize: "0.85rem", marginTop: "0.2rem" }}>Ages 12 – 15 · Advanced CBC &amp; leadership</p>
                <Link href="/academics" style={{ fontSize: "0.82rem", color: "var(--gold)", fontWeight: "600", marginTop: "0.5rem", display: "inline-block" }}>Learn more →</Link>
              </div>
            </FadeUp>

            <FadeUp className="highlight-box" style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "2rem" }}>
              <h3 style={{ fontSize: "1.2rem", marginBottom: "0.4rem" }}>Ready to Join Us?</h3>
              <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.88rem", marginBottom: "1.2rem" }}>Applications open throughout the year. Start your child&apos;s journey today.</p>
              <Link href="/admissions" className="btn btn-gold" style={{ alignSelf: "flex-start" }}>Apply Now →</Link>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: "540px", margin: "0 auto 3rem" }}>
            <div className="section-label">Parent Voices</div>
            <h2 className="section-heading">What Our Families <span className="text-gold">Say</span></h2>
            <span className="gold-divider centered"></span>
          </div>
          <div className="grid-3">
            <FadeUp className="testimonial-card">
              <div className="stars">★★★★★</div>
              <p>&quot;Chrisco has been transformative for our daughter. The teachers genuinely know each child and the environment is both nurturing and academically rigorous.&quot;</p>
              <div className="testimonial-author">
                <div className="avatar">AM</div>
                <div><strong>Amina M.</strong><span>Parent of Grade 5 student</span></div>
              </div>
            </FadeUp>

            <FadeUp className="testimonial-card">
              <div className="stars">★★★★★</div>
              <p>&quot;The CBC implementation here is outstanding. My son now loves learning. He comes home excited to share what he discovered. That&apos;s rare and truly special.&quot;</p>
              <div className="testimonial-author">
                <div className="avatar">DK</div>
                <div><strong>David K.</strong><span>Parent of Grade 3 student</span></div>
              </div>
            </FadeUp>

            <FadeUp className="testimonial-card">
              <div className="stars">★★★★★</div>
              <p>&quot;From the admissions process to daily school life, Chrisco is professional, warm, and genuinely invested in every child&apos;s success. We couldn&apos;t be happier.&quot;</p>
              <div className="testimonial-author">
                <div className="avatar">GW</div>
                <div><strong>Grace W.</strong><span>Parent of PP2 &amp; Grade 7 students</span></div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* LATEST NEWS */}
      <section className="section bg-off">
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "2.5rem", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <div className="section-label">School Updates</div>
              <h2 className="section-heading">News &amp; <span className="text-gold">Events</span></h2>
              <span className="gold-divider"></span>
            </div>
            <Link href="/gallery" className="btn btn-navy">View All →</Link>
          </div>
          <div className="grid-3">
            <FadeUp className="news-card">
              <div className="news-card-img">🏅</div>
              <div className="news-card-body">
                <span className="news-tag">Achievement</span>
                <h4>Outstanding CBC Assessment Results</h4>
                <p>Our Grade 6 students achieved exceptional marks in this year&apos;s Competency Based Assessment, with 94% meeting or exceeding standards.</p>
                <div className="news-meta">📅 March 2025</div>
              </div>
            </FadeUp>

            <FadeUp className="news-card">
              <div className="news-card-img">⚽</div>
              <div className="news-card-body">
                <span className="news-tag">Sports</span>
                <h4>Football Team Advances to Zonal Finals</h4>
                <p>Our boys&apos; football team has qualified for the Nairobi Zonal Championship finals after a brilliant performance in the group stage.</p>
                <div className="news-meta">📅 April 2025</div>
              </div>
            </FadeUp>

            <FadeUp className="news-card">
              <div className="news-card-img">🎨</div>
              <div className="news-card-body">
                <span className="news-tag">Events</span>
                <h4>Annual Arts &amp; Culture Day, Save the Date</h4>
                <p>Celebrate creativity with us at our Annual Arts &amp; Culture Day. Performances, exhibitions, and food for the whole family.</p>
                <div className="news-meta">📅 June 2025</div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section style={{ background: "linear-gradient(135deg, var(--crimson), #a82020)", padding: "4rem 0" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <h2 style={{ color: "var(--white)", marginBottom: "0.75rem" }}>Give Your Child the <span style={{ color: "var(--gold-light)" }}>Foundation</span> They Deserve</h2>
          <p style={{ color: "rgba(255,255,255,0.8)", maxWidth: "500px", margin: "0 auto 2rem" }}>Join hundreds of families who trust Chrisco Educational Centre with the most important years of their child&apos;s life.</p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/admissions" className="btn btn-gold">Start Application</Link>
            <Link href="/contact" className="btn btn-outline">Book a School Tour</Link>
          </div>
        </div>
      </section>
    </>
  );
}
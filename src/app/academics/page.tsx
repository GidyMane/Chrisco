import Link from "next/link";
import Image from "next/image";
import FadeUp from "@/components/FadeUp";
import Counter from "@/components/Counter";

export default function Academics() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-content">
          <div className="breadcrumb"><Link href="/">Home</Link> › <span>Academics</span></div>
          <h1>Academic<br />Excellence</h1>
          <p>A rigorous, joyful CBC aligned curriculum that unlocks every child&apos;s unique potential, from Play Group through Junior Secondary.</p>
        </div>
      </section>

      {/* CBC OVERVIEW */}
      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: "center", gap: "4rem" }}>
            <FadeUp>
              <div className="section-label">Our Curriculum</div>
              <h2 className="section-heading">Competency Based<br />Curriculum <span className="text-gold">(CBC)</span></h2>
              <span className="gold-divider"></span>
              <p style={{ marginBottom: "1rem" }}>Kenya&apos;s Competency Based Curriculum represents a bold reimagining of how children learn, moving from rote memorisation to genuine understanding, practical skills, and applied knowledge.</p>
              <p style={{ marginBottom: "1rem" }}>At Chrisco, we have fully embraced CBC since its introduction. Our teachers are comprehensively trained, our learning resources are aligned to CBC, and our assessment approaches reflect the spirit of the curriculum.</p>
              <p>The result: students who don&apos;t just know information, but can <em>use</em> it, creatively, confidently, and collaboratively.</p>
            </FadeUp>
            <FadeUp>
              <div className="grid-2" style={{ gap: "1.2rem" }}>
                <div className="icon-box"><div className="icon">🧠</div><h4>Critical Thinking</h4><p style={{ fontSize: "0.85rem" }}>Students learn to analyse, question, and solve, not just memorise.</p></div>
                <div className="icon-box"><div className="icon">🤲</div><h4>Practical Skills</h4><p style={{ fontSize: "0.85rem" }}>Learning is hands on, project based, and rooted in real world application.</p></div>
                <div className="icon-box"><div className="icon">👥</div><h4>Collaboration</h4><p style={{ fontSize: "0.85rem" }}>Group work and peer learning build communication and teamwork.</p></div>
                <div className="icon-box"><div className="icon">🌱</div><h4>Holistic Growth</h4><p style={{ fontSize: "0.85rem" }}>Cognitive, social, emotional, and physical development in balance.</p></div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* LEARNING IN ACTION */}
      <section className="section bg-off">
        <div className="container">
          <div className="grid-2" style={{ alignItems: "center", gap: "4rem" }}>
            <FadeUp>
              <div style={{ position: "relative", width: "100%", aspectRatio: "4/3", borderRadius: "12px", overflow: "hidden", boxShadow: "var(--shadow-md)" }}>
                <Image
                  src="/img/image13.jpeg"
                  alt="Chrisco learners building a robotics project together in class"
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
            </FadeUp>
            <FadeUp>
              <div className="section-label">Learning in Action</div>
              <h2 className="section-heading">Where Lessons Become <span className="text-gold">Real Projects</span></h2>
              <span className="gold-divider"></span>
              <p style={{ marginBottom: "1rem" }}>CBC comes alive in our classrooms through small group projects, where learners build, test, and problem solve together instead of just reading about it.</p>
              <p>From simple robotics kits to science experiments, our learners are encouraged to ask questions and find answers with their own hands.</p>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ACADEMIC PATHWAY */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: "540px", margin: "0 auto 3rem" }}>
            <div className="section-label">Educational Journey</div>
            <h2 className="section-heading">Your Child&apos;s Academic <span className="text-gold">Pathway</span></h2>
            <span className="gold-divider centered"></span>
            <p>From their very first day, each child follows a thoughtfully structured journey designed to grow with them at every stage.</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "2rem" }}>

            <FadeUp className="level-card" id="playgroup">
              <div className="level-card-header">
                <div className="level-emoji">🧸</div>
                <div><h3>Play Group</h3><p>Ages 2.5 – 4 years · The very beginning of the journey</p></div>
              </div>
              <div className="level-card-body">
                <p style={{ marginBottom: "1rem" }}>Play Group is where curiosity is ignited. In a safe, warm, stimulating environment, our youngest learners explore the world through play, creativity, and guided discovery. We focus on social skills, language development, and building the confidence to learn.</p>
                <div style={{ marginBottom: "1rem" }}>
                  <strong style={{ fontSize: "0.82rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--grey)" }}>Learning Areas:</strong><br /><br />
                  <span className="subject-pill">Language Play</span>
                  <span className="subject-pill">Number Concepts</span>
                  <span className="subject-pill">Arts &amp; Crafts</span>
                  <span className="subject-pill">Music &amp; Movement</span>
                  <span className="subject-pill">Sensory Play</span>
                  <span className="subject-pill">Social Skills</span>
                </div>
                <div style={{ background: "rgba(201,149,42,0.08)", borderRadius: "6px", padding: "1rem", fontSize: "0.88rem", color: "var(--text-strong)" }}>
                  ✨ <strong>Focus:</strong> Building confidence, social skills, and early literacy and numeracy foundations through joyful play.
                </div>
              </div>
            </FadeUp>

            <FadeUp className="level-card" id="preprimary">
              <div className="level-card-header">
                <div className="level-emoji">🌟</div>
                <div><h3>Pre-Primary (PP1 – PP2)</h3><p>Ages 4 – 6 years · CBC Pre-Primary Level</p></div>
              </div>
              <div className="level-card-body">
                <p style={{ marginBottom: "1rem" }}>Pre-Primary follows the CBC pre-primary framework, introducing structured learning through rich, activity based lessons. Children develop foundational literacy and numeracy, explore their environment, and grow in confidence and independence.</p>
                <div style={{ marginBottom: "1rem" }}>
                  <strong style={{ fontSize: "0.82rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--grey)" }}>Learning Areas:</strong><br /><br />
                  <span className="subject-pill">Language Activities</span>
                  <span className="subject-pill">Mathematical Activities</span>
                  <span className="subject-pill">Environmental Activities</span>
                  <span className="subject-pill">Psychomotor &amp; Creative</span>
                  <span className="subject-pill">Religious Education</span>
                  <span className="subject-pill">Social Skills</span>
                </div>
                <div style={{ background: "rgba(201,149,42,0.08)", borderRadius: "6px", padding: "1rem", fontSize: "0.88rem", color: "var(--text-strong)" }}>
                  ✨ <strong>Focus:</strong> Literacy, numeracy, creativity, and social and emotional development through structured, play based learning.
                </div>
              </div>
            </FadeUp>

            <FadeUp className="level-card" id="lower">
              <div className="level-card-header">
                <div className="level-emoji">📚</div>
                <div><h3>Lower Primary (Grades 1 – 3)</h3><p>Ages 6 – 9 years · CBC Lower Primary</p></div>
              </div>
              <div className="level-card-body">
                <p style={{ marginBottom: "1rem" }}>In Lower Primary, children transition into more structured academic learning. The CBC curriculum focuses on developing strong reading, writing, and mathematical skills while fostering creativity, critical thinking, and a love of learning.</p>
                <div style={{ marginBottom: "1rem" }}>
                  <strong style={{ fontSize: "0.82rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--grey)" }}>Key Subjects:</strong><br /><br />
                  <span className="subject-pill">Literacy (English &amp; Kiswahili)</span>
                  <span className="subject-pill">Numeracy / Mathematics</span>
                  <span className="subject-pill">Environmental &amp; Social Activities</span>
                  <span className="subject-pill">Religious Education</span>
                  <span className="subject-pill">Creative Arts</span>
                  <span className="subject-pill">Movement &amp; Creative Arts</span>
                </div>
                <div style={{ background: "rgba(201,149,42,0.08)", borderRadius: "6px", padding: "1rem", fontSize: "0.88rem", color: "var(--text-strong)" }}>
                  ✨ <strong>Focus:</strong> Building robust reading and numeracy skills, environmental awareness, and character foundations.
                </div>
              </div>
            </FadeUp>

            <FadeUp className="level-card" id="upper">
              <div className="level-card-header">
                <div className="level-emoji">🔬</div>
                <div><h3>Upper Primary (Grades 4 – 6)</h3><p>Ages 9 – 12 years · CBC Upper Primary</p></div>
              </div>
              <div className="level-card-body">
                <p style={{ marginBottom: "1rem" }}>Upper Primary is where intellectual curiosity deepens. Students engage with a richer, more challenging curriculum that builds analytical and critical thinking skills. This stage prepares students for the transition to Junior Secondary with confidence and competency.</p>
                <div style={{ marginBottom: "1rem" }}>
                  <strong style={{ fontSize: "0.82rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--grey)" }}>Key Subjects:</strong><br /><br />
                  <span className="subject-pill">English Language</span>
                  <span className="subject-pill">Kiswahili</span>
                  <span className="subject-pill">Mathematics</span>
                  <span className="subject-pill">Integrated Science</span>
                  <span className="subject-pill">Social Studies</span>
                  <span className="subject-pill">Creative Arts &amp; Sports</span>
                  <span className="subject-pill">Religious Education</span>
                  <span className="subject-pill">Agriculture</span>
                </div>
                <div style={{ background: "rgba(201,149,42,0.08)", borderRadius: "6px", padding: "1rem", fontSize: "0.88rem", color: "var(--text-strong)" }}>
                  ✨ <strong>Focus:</strong> Deepening subject knowledge, analytical thinking, and preparing for Junior Secondary transition.
                </div>
              </div>
            </FadeUp>

            <FadeUp className="level-card" id="junior">
              <div className="level-card-header" style={{ background: "linear-gradient(135deg, var(--crimson), #a82020)" }}>
                <div className="level-emoji">🏆</div>
                <div><h3>Junior Secondary (Grades 7 – 9)</h3><p>Ages 12 – 15 years · CBC Junior Secondary Level</p></div>
              </div>
              <div className="level-card-body">
                <p style={{ marginBottom: "1rem" }}>Our Junior Secondary programme represents the exciting new frontier of Kenya&apos;s CBC journey. With a broader, more specialised curriculum, students begin to explore their interests, develop advanced competencies, and prepare for the Senior School pathway.</p>
                <div style={{ marginBottom: "1rem" }}>
                  <strong style={{ fontSize: "0.82rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--grey)" }}>Key Subjects:</strong><br /><br />
                  <span className="subject-pill">English</span>
                  <span className="subject-pill">Kiswahili</span>
                  <span className="subject-pill">Mathematics</span>
                  <span className="subject-pill">Integrated Science</span>
                  <span className="subject-pill">Health Education</span>
                  <span className="subject-pill">Pre-Technical &amp; Pre-Career</span>
                  <span className="subject-pill">Social Studies</span>
                  <span className="subject-pill">Business Studies</span>
                  <span className="subject-pill">Agriculture</span>
                  <span className="subject-pill">Creative Arts</span>
                  <span className="subject-pill">Life Skills</span>
                  <span className="subject-pill">Religious Education</span>
                </div>
                <div style={{ background: "rgba(139,26,26,0.08)", borderRadius: "6px", padding: "1rem", fontSize: "0.88rem", color: "var(--text-strong)" }}>
                  ✨ <strong>Focus:</strong> Advanced CBC competencies, career exploration, critical thinking, and preparation for Senior Secondary.
                </div>
              </div>
            </FadeUp>

          </div>
        </div>
      </section>

      {/* TEACHER QUALITY */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: "540px", margin: "0 auto 3rem" }}>
            <div className="section-label">Our Educators</div>
            <h2 className="section-heading">Teachers Who <span className="text-gold">Inspire</span></h2>
            <span className="gold-divider centered"></span>
          </div>
          <div className="grid-3">
            <FadeUp className="icon-box" style={{ textAlign: "center" }}>
              <div className="icon" style={{ margin: "0 auto 1rem" }}>🎓</div>
              <h4>Qualified &amp; Certified</h4>
              <p>All teaching staff hold TSC registration and relevant degree or diploma qualifications for their level and subject area.</p>
            </FadeUp>
            <FadeUp className="icon-box" style={{ textAlign: "center" }}>
              <div className="icon" style={{ margin: "0 auto 1rem" }}>📖</div>
              <h4>CBC Trained</h4>
              <p>Every teacher has undergone comprehensive CBC facilitator training and receives ongoing professional development support.</p>
            </FadeUp>
            <FadeUp className="icon-box" style={{ textAlign: "center" }}>
              <div className="icon" style={{ margin: "0 auto 1rem" }}>💛</div>
              <h4>Child Centred</h4>
              <p>Our educators genuinely know and care about each student, adapting their teaching approach to individual learning styles and needs.</p>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <div className="stats-strip">
        <div className="container">
          <div className="grid-4">
            <FadeUp className="stat-item"><strong><Counter target={95} suffix="%" /></strong><span>CBC Assessment Pass Rate</span></FadeUp>
            <FadeUp className="stat-item"><strong><Counter target={50} suffix="+" /></strong><span>Qualified Teachers</span></FadeUp>
            <FadeUp className="stat-item"><strong><Counter target={5} /></strong><span>Academic Levels</span></FadeUp>
            <FadeUp className="stat-item"><strong><Counter target={100} suffix="%" /></strong><span>CBC Curriculum Aligned</span></FadeUp>
          </div>
        </div>
      </div>

      {/* CTA */}
      <section style={{ padding: "4rem 0" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <h2 style={{ marginBottom: "0.75rem" }}>Ready to Begin Your <span className="text-gold">Child&apos;s Journey?</span></h2>
          <p style={{ color: "var(--grey)", maxWidth: "480px", margin: "0 auto 2rem" }}>Enquire about admission today and find out more about how we can support your child&apos;s unique learning needs.</p>
          <Link href="/admissions" className="btn btn-gold">Start the Admissions Process →</Link>
        </div>
      </section>
    </>
  );
}
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import FadeUp from "@/components/FadeUp";

const items = [
  { cat: "student-life", src: "/img/image11.jpeg", title: "Morning Assembly" },
  { cat: "student-life", src: "/img/image1.jpeg", title: "Students Outside the Main Building" },
  { cat: "student-life", src: "/img/image2.jpeg", title: "Our School Community" },
  { cat: "student-life", src: "/img/image3.jpeg", title: "Friends Sharing a Moment" },
  { cat: "learning", src: "/img/image8.jpeg", title: "Hands On Group Learning" },
  { cat: "learning", src: "/img/image13.jpeg", title: "Building Together in Class" },
  { cat: "learning", src: "/img/image14.jpeg", title: "A Young Engineer at Work" },
  { cat: "sports", src: "/img/image10.jpeg", title: "Games on the School Field" },
  { cat: "sports", src: "/img/image15.jpeg", title: "Warming Up Outdoors" },
  { cat: "grounds", src: "/img/image4.jpeg", title: "Our School Courtyard" },
  { cat: "grounds", src: "/img/image6.jpeg", title: "The Main School Building" },
  { cat: "events", src: "/img/image12.jpeg", title: "A Day Out on a School Trip" },
];

const catLabel: Record<string, string> = {
  "student-life": "Student Life", learning: "Learning and Activities",
  sports: "Sports", grounds: "School Grounds", events: "Trips and Events",
};

const tabs = [
  { key: "all", label: "All Photos" },
  { key: "student-life", label: "Student Life" },
  { key: "learning", label: "Learning and Activities" },
  { key: "sports", label: "Sports" },
  { key: "grounds", label: "School Grounds" },
  { key: "events", label: "Trips and Events" },
];

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [lightbox, setLightbox] = useState<{ index: number } | null>(null);

  const visible = items.filter(i => activeFilter === "all" || i.cat === activeFilter);
  const current = lightbox !== null ? visible[lightbox.index] : null;

  const changeLightbox = (dir: number) => {
    if (!lightbox) return;
    setLightbox({ index: (lightbox.index + dir + visible.length) % visible.length });
  };

  // Keyboard navigation
  useEffect(() => {
    if (!lightbox) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowLeft") changeLightbox(-1);
      if (e.key === "ArrowRight") changeLightbox(1);
    };
    document.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [lightbox, visible.length]);

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-content">
          <div className="breadcrumb"><Link href="/">Home</Link> › <span>Gallery</span></div>
          <h1>Life at<br />Chrisco</h1>
          <p>A window into the vibrant, joyful, and inspiring world of our school community, told in pictures.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* FILTER TABS */}
          <div className="filter-tabs">
            {tabs.map(tab => (
              <button
                key={tab.key}
                className={`filter-tab ${activeFilter === tab.key ? "active" : ""}`}
                onClick={() => setActiveFilter(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* GALLERY GRID */}
          <div className="gallery-grid">
            {visible.map((item, i) => (
              <FadeUp
                key={item.title}
                className="gallery-item"
                onClick={() => setLightbox({ index: i })}
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  style={{ objectFit: "cover" }}
                />
                <div className="gallery-cat-badge">{catLabel[item.cat]}</div>
                <div className="gallery-overlay">
                  <div className="g-cat">{catLabel[item.cat]}</div>
                  <div className="g-title">{item.title}</div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* VIDEO SECTION */}
      <section className="section bg-off">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: "540px", margin: "0 auto 3rem" }}>
            <div className="section-label">School Videos</div>
            <h2 className="section-heading">See Chrisco in <span className="text-gold">Action</span></h2>
            <span className="gold-divider centered"></span>
            <p>Watch our school promotional videos and event recordings to get an even better feel for life at Chrisco.</p>
          </div>
          <div className="grid-2" style={{ gap: "2rem" }}>
            <div style={{ background: "var(--navy)", borderRadius: "10px", aspectRatio: "16/9", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", cursor: "pointer", position: "relative", overflow: "hidden" }}>
              <p style={{ color: "rgba(255,255,255,0.8)", fontWeight: "600" }}>School Tour, Chrisco 2024</p>
              <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.82rem" }}>3:42 min</p>
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,rgba(10,22,40,0.7),rgba(26,52,96,0.5))" }}></div>
              <div style={{ position: "absolute", width: "70px", height: "70px", borderRadius: "50%", background: "rgba(201,149,42,0.9)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.8rem", color: "var(--navy)" }}>▶</div>
            </div>
            <div style={{ background: "var(--crimson)", borderRadius: "10px", aspectRatio: "16/9", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", cursor: "pointer", position: "relative", overflow: "hidden" }}>
              <p style={{ color: "rgba(255,255,255,0.8)", fontWeight: "600" }}>Graduation Day Highlights 2024</p>
              <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.82rem" }}>5:18 min</p>
              <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.3)" }}></div>
              <div style={{ position: "absolute", width: "70px", height: "70px", borderRadius: "50%", background: "rgba(201,149,42,0.9)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.8rem", color: "var(--navy)" }}>▶</div>
            </div>
          </div>
          <p style={{ textAlign: "center", color: "var(--grey)", fontSize: "0.85rem", marginTop: "1.5rem" }}>📹 Videos will be available once your school&apos;s media content is uploaded.</p>
        </div>
      </section>

      {/* LIGHTBOX */}
      {lightbox && current && (
        <div className="lightbox open" onClick={() => setLightbox(null)}>
          <div className="lightbox-content" onClick={e => e.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setLightbox(null)}>✕</button>
            <div className="lightbox-box">
              <Image
                src={current.src}
                alt={current.title}
                fill
                sizes="(max-width: 900px) 90vw, 800px"
                style={{ objectFit: "contain" }}
              />
            </div>
            <div className="lightbox-cat">{catLabel[current.cat]}</div>
            <div className="lightbox-caption">{current.title}</div>
            <div className="lightbox-nav">
              <button onClick={() => changeLightbox(-1)}>← Previous</button>
              <button onClick={() => changeLightbox(1)}>Next →</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
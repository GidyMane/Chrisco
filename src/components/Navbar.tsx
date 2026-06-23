"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

// Anchors we track per route so the dropdown can show exactly which
// part of the page is currently in view as the visitor scrolls.
const SECTION_MAP: Record<string, string[]> = {
  "/about": ["vision", "values"],
  "/academics": ["playgroup", "preprimary", "lower", "upper", "junior"],
  "/admissions": ["age-guide", "requirements"],
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const pathname = usePathname();
  const observerRef = useRef<IntersectionObserver | null>(null);

  // Scroll position drives both the "scrolled" navbar style and the
  // thin progress bar so a visitor always has a sense of how far down
  // the current page they are.
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  // Reset transient UI state whenever the route changes.
  useEffect(() => {
    setOpenDropdown(null);
    setDrawerOpen(false);
    setActiveSection(null);
  }, [pathname]);

  // Watch whichever sections exist on the current page so the matching
  // dropdown link (and its parent toggle) can light up as you scroll.
  useEffect(() => {
    const ids = SECTION_MAP[pathname];
    if (!ids || ids.length === 0) return;

    if (observerRef.current) observerRef.current.disconnect();

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-140px 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    observerRef.current = observer;
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!openDropdown) return;

    const closeDropdown = () => setOpenDropdown(null);
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenDropdown(null);
    };

    document.addEventListener("click", closeDropdown);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("click", closeDropdown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [openDropdown]);

  const isActive = (href: string) => pathname === href;
  const isSection = (root: string) => pathname === root || pathname.startsWith(`${root}/`);
  const isHashActive = (hash: string) => activeSection === hash;

  return (
    <header id="navbar" className={scrolled ? "scrolled" : ""}>
      <div className="navbar-top">
        <div className="container">
          <span className="navbar-top-location">📍 Woodley Estate, Nairobi, Kenya</span>
          <div className="navbar-top-links">
            <a href="tel:+254722407837">📞 +254 728 411 547</a>
            <span className="nb-sep nb-hide-mobile">|</span>
            <a href="mailto:chriscoeducational@yahoo.com " className="nb-hide-mobile">✉ chriscoeducational@yahoo.com </a>
            <span className="nb-sep nb-hide-mobile">|</span>
            <span className="nb-hide-mobile">Mon to Fri, 7:00am to 5:00pm</span>
          </div>
        </div>
      </div>

      <div className="navbar-main">
        <div className="container">
          <nav className="navbar-inner">
            <Link href="/" className="navbar-logo">
              <Image src="/img/clear-logo.png" alt="Chrisco Educational Centre" width={48} height={48} />
              <div className="navbar-logo-text">
                <strong>Chrisco Educational Centre</strong>
              </div>
            </Link>

            <div className="nav-links">
              <div className="nav-item">
                <Link href="/" className={isActive("/") ? "active" : ""}>Home</Link>
              </div>

              <div className={`nav-item ${openDropdown === "about" ? "open" : ""}`}>
                <button
                  className={`nav-toggle ${isSection("/about") ? "active" : ""}`}
                  aria-expanded={openDropdown === "about"}
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpenDropdown(openDropdown === "about" ? null : "about");
                  }}
                >
                  About <span className="chev">▼</span>
                </button>
                <div className="dropdown">
                  <Link href="/about" className={isActive("/about") && !activeSection ? "active" : ""}>
                    <span className="dd-icon">🏫</span>
                    <span className="dd-text"><strong>About Us</strong><span>Our story and leadership</span></span>
                  </Link>
                  <Link href="/about#vision" className={isHashActive("vision") ? "active" : ""}>
                    <span className="dd-icon">🎯</span>
                    <span className="dd-text"><strong>Vision and Mission</strong><span>What drives us</span></span>
                  </Link>
                  <Link href="/about#values" className={isHashActive("values") ? "active" : ""}>
                    <span className="dd-icon">✝️</span>
                    <span className="dd-text"><strong>Core Values</strong><span>Faith, excellence, integrity</span></span>
                  </Link>
                </div>
              </div>

              <div className={`nav-item ${openDropdown === "academics" ? "open" : ""}`}>
                <button
                  className={`nav-toggle ${isSection("/academics") ? "active" : ""}`}
                  aria-expanded={openDropdown === "academics"}
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpenDropdown(openDropdown === "academics" ? null : "academics");
                  }}
                >
                  Academics <span className="chev">▼</span>
                </button>
                <div className="dropdown">
                  <Link href="/academics" className={isActive("/academics") && !activeSection ? "active" : ""}>
                    <span className="dd-icon">📋</span>
                    <span className="dd-text"><strong>Overview</strong><span>Our CBC curriculum</span></span>
                  </Link>
                  <div className="dropdown-divider"></div>
                  <Link href="/academics#playgroup" className={isHashActive("playgroup") ? "active" : ""}>
                    <span className="dd-icon">🧸</span>
                    <span className="dd-text"><strong>Play Group</strong><span>Ages 2.5 to 4</span></span>
                  </Link>
                  <Link href="/academics#preprimary" className={isHashActive("preprimary") ? "active" : ""}>
                    <span className="dd-icon">🌟</span>
                    <span className="dd-text"><strong>Pre Primary, PP1 to PP2</strong><span>Ages 4 to 6</span></span>
                  </Link>
                  <Link href="/academics#lower" className={isHashActive("lower") ? "active" : ""}>
                    <span className="dd-icon">📚</span>
                    <span className="dd-text"><strong>Lower Primary, Grades 1 to 3</strong><span>Ages 6 to 9</span></span>
                  </Link>
                  <Link href="/academics#upper" className={isHashActive("upper") ? "active" : ""}>
                    <span className="dd-icon">🔬</span>
                    <span className="dd-text"><strong>Upper Primary, Grades 4 to 6</strong><span>Ages 9 to 12</span></span>
                  </Link>
                  <Link href="/academics#junior" className={isHashActive("junior") ? "active" : ""}>
                    <span className="dd-icon">🏆</span>
                    <span className="dd-text"><strong>Junior Secondary, Grades 7 to 9</strong><span>Ages 12 to 15</span></span>
                  </Link>
                </div>
              </div>

              <div className="nav-item">
                <Link href="/facilities" className={isActive("/facilities") ? "active" : ""}>Facilities</Link>
              </div>

              <div className="nav-item">
                <Link href="/cocurricular" className={isActive("/cocurricular") ? "active" : ""}>Co Curricular</Link>
              </div>

              <div className={`nav-item ${openDropdown === "admissions" ? "open" : ""}`}>
                <button
                  className={`nav-toggle ${isSection("/admissions") ? "active" : ""}`}
                  aria-expanded={openDropdown === "admissions"}
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpenDropdown(openDropdown === "admissions" ? null : "admissions");
                  }}
                >
                  Admissions <span className="chev">▼</span>
                </button>
                <div className="dropdown">
                  <Link href="/admissions" className={isActive("/admissions") && !activeSection ? "active" : ""}>
                    <span className="dd-icon">📝</span>
                    <span className="dd-text"><strong>How to Apply</strong><span>Our enrolment process</span></span>
                  </Link>
                  <Link href="/admissions#age-guide" className={isHashActive("age-guide") ? "active" : ""}>
                    <span className="dd-icon">📅</span>
                    <span className="dd-text"><strong>Age Guide</strong><span>Entry levels by age</span></span>
                  </Link>
                  <Link href="/admissions#requirements" className={isHashActive("requirements") ? "active" : ""}>
                    <span className="dd-icon">📄</span>
                    <span className="dd-text"><strong>Requirements</strong><span>Documents needed</span></span>
                  </Link>
                  <div className="dropdown-divider"></div>
                  <a href="https://wa.me/254722407837" target="_blank" rel="noopener">
                    <span className="dd-icon">💬</span>
                    <span className="dd-text"><strong>WhatsApp Enquiry</strong><span>Chat with us now</span></span>
                  </a>
                </div>
              </div>

              <div className="nav-item">
                <Link href="/gallery" className={isActive("/gallery") ? "active" : ""}>Gallery</Link>
              </div>

              <div className="nav-item">
                <Link href="/contact" className={isActive("/contact") ? "active" : ""}>Contact</Link>
              </div>
            </div>

            <div className="nav-cta-wrap">
              <Link href="/admissions" className="btn btn-gold">Apply Now</Link>
            </div>

            <button
              className={`hamburger ${drawerOpen ? "open" : ""}`}
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(!drawerOpen)}
            >
              <span></span><span></span><span></span>
            </button>
          </nav>
        </div>
        <span className="scroll-progress" style={{ width: `${progress}%` }} aria-hidden="true"></span>
      </div>

      {/* Mobile drawer */}
      <div className={`mobile-drawer ${drawerOpen ? "open" : ""}`} role="dialog" aria-label="Navigation menu">
        <div className="drawer-overlay" onClick={() => setDrawerOpen(false)}></div>
        <div className="drawer-panel">
          <div className="drawer-panel-inner">
            <div className="drawer-section-label">Main Pages</div>
            <Link href="/" className={`drawer-link ${isActive("/") ? "active" : ""}`} onClick={() => setDrawerOpen(false)}>
              <span className="dl-icon">🏠</span> Home
            </Link>
            <Link href="/about" className={`drawer-link ${isSection("/about") ? "active" : ""}`} onClick={() => setDrawerOpen(false)}>
              <span className="dl-icon">🏫</span> About Us
            </Link>
            <div className="drawer-sub">
              <Link href="/about#vision" onClick={() => setDrawerOpen(false)}>Vision and Mission</Link>
              <Link href="/about#values" onClick={() => setDrawerOpen(false)}>Core Values</Link>
            </div>

            <Link href="/academics" className={`drawer-link ${isSection("/academics") ? "active" : ""}`} onClick={() => setDrawerOpen(false)}>
              <span className="dl-icon">📋</span> Academics
            </Link>
            <div className="drawer-sub">
              <Link href="/academics#playgroup" onClick={() => setDrawerOpen(false)}>Play Group</Link>
              <Link href="/academics#preprimary" onClick={() => setDrawerOpen(false)}>Pre Primary</Link>
              <Link href="/academics#lower" onClick={() => setDrawerOpen(false)}>Lower Primary</Link>
              <Link href="/academics#upper" onClick={() => setDrawerOpen(false)}>Upper Primary</Link>
              <Link href="/academics#junior" onClick={() => setDrawerOpen(false)}>Junior Secondary</Link>
            </div>

            <Link href="/facilities" className={`drawer-link ${isActive("/facilities") ? "active" : ""}`} onClick={() => setDrawerOpen(false)}>
              <span className="dl-icon">🏗️</span> Facilities
            </Link>

            <Link href="/cocurricular" className={`drawer-link ${isActive("/cocurricular") ? "active" : ""}`} onClick={() => setDrawerOpen(false)}>
              <span className="dl-icon">⚽</span> Co Curricular
            </Link>

            <Link href="/admissions" className={`drawer-link ${isSection("/admissions") ? "active" : ""}`} onClick={() => setDrawerOpen(false)}>
              <span className="dl-icon">📝</span> Admissions
            </Link>
            <div className="drawer-sub">
              <Link href="/admissions#age-guide" onClick={() => setDrawerOpen(false)}>Age Guide</Link>
              <Link href="/admissions#requirements" onClick={() => setDrawerOpen(false)}>Requirements</Link>
            </div>

            <Link href="/gallery" className={`drawer-link ${isActive("/gallery") ? "active" : ""}`} onClick={() => setDrawerOpen(false)}>
              <span className="dl-icon">🖼️</span> Gallery
            </Link>

            <Link href="/contact" className={`drawer-link ${isActive("/contact") ? "active" : ""}`} onClick={() => setDrawerOpen(false)}>
              <span className="dl-icon">✉️</span> Contact
            </Link>

            <div className="drawer-divider"></div>

            <div className="drawer-cta">
              <Link href="/admissions" className="btn btn-gold" onClick={() => setDrawerOpen(false)} style={{ justifyContent: "center", width: "100%" }}>
                Apply Now
              </Link>
            </div>

            <div className="drawer-contact">
              <div className="drawer-contact-row">
                <span>📞</span>
                <a href="tel:+254722407837">+254 728 411 547</a>
              </div>
              <div className="drawer-contact-row">
                <span>📍</span>
                <span>Woodley Estate, Nairobi</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
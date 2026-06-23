// src/components/HeroCarousel.tsx
"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";

type Slide = { src: string; alt: string };

const SLIDES: Slide[] = [
  { src: "/img/image11.jpeg", alt: "Chrisco pupils gathered for morning assembly" },
  { src: "/img/image8.jpeg", alt: "Chrisco learners collaborating on a hands-on activity" },
  { src: "/img/image15.jpeg", alt: "Chrisco students stretching during outdoor games" },
  { src: "/img/image1.jpeg", alt: "Chrisco secondary students outside the school building" },
  { src: "/img/image10.jpeg", alt: "Chrisco pupils enjoying sports on the school field" },
  { src: "/img/image14.jpeg", alt: "A Chrisco learner proudly showing her robotics project" },
];

const AUTOPLAY_MS = 5500;

export default function HeroCarousel() {
  const [active, setActive] = useState(0);
  const [loaded, setLoaded] = useState<Record<number, boolean>>({});
  const [failed, setFailed] = useState<Record<number, boolean>>({});
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback((i: number) => {
    setActive(((i % SLIDES.length) + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    timerRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length);
    }, AUTOPLAY_MS);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [paused]);

  // Pause autoplay when the tab isn't visible (saves cycles, avoids jarring jumps)
  useEffect(() => {
    const onVisibility = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const visibleSlides = SLIDES.filter((_, i) => !failed[i]);
  if (visibleSlides.length === 0) {
    // Fallback: quiet gradient so the hero never breaks if no images exist yet
    return <div className="hero-carousel-fallback" aria-hidden="true" />;
  }

  return (
    <div
      className="hero-carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      role="region"
      aria-label="Chrisco school life photo carousel"
    >
      {SLIDES.map((slide, i) =>
        failed[i] ? null : (
          <div
            key={slide.src}
            className={`hero-carousel-slide ${i === active ? "is-active" : ""} ${loaded[i] ? "is-loaded" : ""} ${i % 2 === 0 ? "pan-in" : "pan-out"}`}
            aria-hidden={i !== active}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={i === 0}
              sizes="100vw"
              style={{ objectFit: "cover" }}
              onLoad={() => setLoaded((s) => ({ ...s, [i]: true }))}
              onError={() => setFailed((s) => ({ ...s, [i]: true }))}
            />
          </div>
        )
      )}

      {/* Scrim so the headline / badge text stays readable over any photo */}
      <div className="hero-carousel-scrim" aria-hidden="true"></div>

      {/* Pagination dots */}
      {visibleSlides.length > 1 && (
        <div className="hero-carousel-dots" role="tablist" aria-label="Choose slide">
          {SLIDES.map((slide, i) =>
            failed[i] ? null : (
              <button
                key={slide.src}
                role="tab"
                aria-selected={i === active}
                aria-label={`Show slide ${i + 1}`}
                className={`hero-carousel-dot ${i === active ? "is-active" : ""}`}
                onClick={() => goTo(i)}
              />
            )
          )}
        </div>
      )}
    </div>
  );
}

// src/components/Counter.tsx
"use client";

import { useEffect, useRef, useState } from "react";

export default function Counter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;

      let cur = 0;
      const step = target / (1800 / 16);
      const timer = setInterval(() => {
        cur = Math.min(cur + step, target);
        setValue(Math.floor(cur));
        if (cur >= target) clearInterval(timer);
      }, 16);

      io.unobserve(el);
    }, { threshold: 0.4 });

    io.observe(el);
    return () => io.disconnect();
  }, [target]);

  return <span ref={ref}>{value}{suffix}</span>;
}
"use client";

import { useEffect, useRef } from "react";

// Красная линия таймлайна, заполняющаяся по мере скролла секции.
export function TimelineLine() {
  const trackRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const fill = fillRef.current;
    if (!track || !fill) return;

    const update = () => {
      const rect = track.getBoundingClientRect();
      // линия дорисовывается, когда точка на 70% высоты вьюпорта проходит таймлайн
      const progress = Math.min(
        1,
        Math.max(0, (window.innerHeight * 0.7 - rect.top) / rect.height),
      );
      fill.style.height = `${progress * 100}%`;
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      ref={trackRef}
      aria-hidden
      className="absolute inset-y-1 left-4 w-px -translate-x-1/2 bg-line md:left-1/2"
    >
      <div ref={fillRef} className="w-full bg-accent" style={{ height: 0 }} />
    </div>
  );
}

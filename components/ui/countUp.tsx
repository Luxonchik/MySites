"use client";

import { useEffect, useRef, useState } from "react";

interface CountUpProps {
  value: string;
  className?: string;
}

const DURATION_MS = 1200;
const TICK_MS = 30;

// Отсчитывает число от нуля, когда элемент попадает в поле зрения.
// В SSR-разметке сразу финальное значение, суффиксы вида "+" сохраняются.
export function CountUp({ value, className }: CountUpProps) {
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : null;
  const suffix = match ? match[2] : "";

  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (
      target === null ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const el = ref.current;
    if (!el) return;

    let timer: ReturnType<typeof setInterval> | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        const start = Date.now();
        timer = setInterval(() => {
          const progress = Math.min(1, (Date.now() - start) / DURATION_MS);
          const eased = 1 - (1 - progress) ** 3;
          setDisplay(`${Math.round(target * eased)}${suffix}`);
          if (progress >= 1 && timer) clearInterval(timer);
        }, TICK_MS);
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      if (timer) clearInterval(timer);
    };
  }, [target, suffix]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}

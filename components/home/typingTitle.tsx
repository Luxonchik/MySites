"use client";

import { useEffect, useState } from "react";

interface TypingTitleProps {
  line1: string;
  line2: string;
}

const CHAR_DELAY_MS = 65;

export function TypingTitle({ line1, line2 }: TypingTitleProps) {
  const total = line1.length + line2.length;
  // до маунта показываем полный текст: он же уходит в SSR-разметку (SEO, no-JS)
  const [count, setCount] = useState(total);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    // печать стартует с первого тика — до него SSR-текст остаётся видимым
    let typedChars = -1;
    const timer = setInterval(() => {
      typedChars += 1;
      if (typedChars > total) {
        clearInterval(timer);
        return;
      }
      setStarted(true);
      setCount(typedChars);
    }, CHAR_DELAY_MS);
    return () => clearInterval(timer);
  }, [line1, line2, total]);

  const typed1 = line1.slice(0, count);
  const typed2 = line2.slice(0, Math.max(0, count - line1.length));
  const done = count >= total;

  return (
    <h1
      aria-label={`${line1} ${line2}`}
      className="mt-4 text-4xl font-bold leading-tight tracking-tight md:text-5xl"
    >
      {/* невидимая копия держит высоту блока, пока текст печатается */}
      <span aria-hidden className="relative block">
        <span className="invisible">
          {line1}
          <br />
          {line2}
        </span>
        <span className="absolute inset-0">
          {typed1}
          <br />
          <span
            className={done ? "glitch text-accent" : "text-accent"}
            data-text={line2}
          >
            {typed2}
          </span>
          {started && <span className="typing-caret" aria-hidden />}
        </span>
      </span>
    </h1>
  );
}

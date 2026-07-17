"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { navLinks } from "@/lib/content";

export function MainNav() {
  const t = useTranslations("nav");
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);

    // окно по центру вьюпорта: активна секция, попавшая в него
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="hidden items-center gap-8 md:flex">
      {navLinks.map((link) => (
        <a
          key={link.href}
          href={link.href}
          className={`font-mono text-xs uppercase tracking-[0.15em] transition-colors ${
            activeId === link.href.slice(1)
              ? "text-accent"
              : "text-muted hover:text-foreground"
          }`}
        >
          {t(link.key)}
        </a>
      ))}
    </nav>
  );
}

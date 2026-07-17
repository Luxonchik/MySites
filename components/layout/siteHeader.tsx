import Link from "next/link";
import { navLinks } from "@/lib/content";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" aria-label="Home" className="text-accent">
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden>
            <path
              d="M4 20V4l8 9 8-9v16"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="square"
            />
          </svg>
        </Link>
        {/* simplification: nav скрыт на мобильных; бургер-меню добавить, когда секций станет больше */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs uppercase tracking-[0.15em] text-muted transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
          <span className="h-px w-8 bg-accent" aria-hidden />
        </nav>
      </div>
    </header>
  );
}

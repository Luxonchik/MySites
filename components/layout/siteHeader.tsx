import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { navLinks } from "@/lib/content";

export function SiteHeader() {
  const t = useTranslations("nav");
  const locale = useLocale();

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
        <div className="flex items-center gap-8">
          {/* simplification: nav скрыт на мобильных; бургер-меню добавить, когда секций станет больше */}
          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono text-xs uppercase tracking-[0.15em] text-muted transition-colors hover:text-foreground"
              >
                {t(link.key)}
              </a>
            ))}
          </nav>
          {/* simplification: href="/" достаточно, пока страница одна; с появлением блога — переключать через usePathname */}
          <div className="flex items-center gap-3">
            {routing.locales.map((l) => (
              <Link
                key={l}
                href="/"
                locale={l}
                className={`font-mono text-xs uppercase tracking-[0.15em] transition-colors ${
                  l === locale
                    ? "text-accent"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {l}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}

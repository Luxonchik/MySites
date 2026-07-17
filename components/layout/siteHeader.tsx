import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { MainNav } from "@/components/layout/mainNav";

export function SiteHeader() {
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
          <MainNav />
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

import Image from "next/image";
import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { Nav } from "@/components/layout/nav";

export function Header() {
  const locale = useLocale();

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" aria-label="Home" className="flex items-center">
          <Image
            src="/nikita-logo-transparent.png"
            alt="Nikita"
            width={32}
            height={37}
            className="h-8 w-auto"
            priority
          />
        </Link>
        <div className="flex items-center gap-8">
          {/* simplification: nav скрыт на мобильных; бургер-меню добавить, когда секций станет больше */}
          <Nav />
          {/* simplification: href="/" достаточно, пока страница одна; с появлением блога - переключать через usePathname */}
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

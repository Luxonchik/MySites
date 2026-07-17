import Image from "next/image";
import { ArrowUpRight, Mail } from "lucide-react";
import { useTranslations } from "next-intl";

export function HeroSection() {
  const t = useTranslations("hero");

  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
      <div>
        <p className="font-mono text-sm text-accent">{t("greeting")}</p>
        <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight md:text-5xl">
          {t("titleLine1")}
          <br />
          <span className="text-accent">{t("titleLine2")}</span>
        </h1>
        <p className="mt-6 max-w-md text-sm leading-relaxed text-muted">
          {t("description")}
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 bg-accent px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-background transition-opacity hover:opacity-85"
          >
            {t("viewProjects")}
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 border border-line px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-foreground transition-colors hover:border-accent"
          >
            {t("contactMe")}
            <Mail className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </div>
      <div className="relative">
        <div className="absolute -right-4 top-1/2 hidden h-28 w-20 bg-accent md:block" aria-hidden />
        <div className="relative aspect-square overflow-hidden border border-line bg-[linear-gradient(135deg,#0e0e0e_0%,#1a0808_100%)]">
          <Image
            src="/hero.jpg"
            alt={t("imageAlt")}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover object-top"
            priority
          />
        </div>
      </div>
    </section>
  );
}

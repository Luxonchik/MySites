import { CircleAlert } from "lucide-react";
import { useTranslations } from "next-intl";
import { aboutTraitKeys, stats } from "@/lib/content";

export function AboutSection() {
  const t = useTranslations("about");
  const tStats = useTranslations("stats");

  return (
    <section id="about" data-reveal className="mx-auto grid max-w-6xl gap-6 px-6 pb-16 lg:grid-cols-2">
      <div className="border border-line bg-panel p-8">
        <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          {t("label")}
        </h2>
        <div className="mt-6 grid gap-8 sm:grid-cols-2">
          <p className="text-sm leading-relaxed text-muted">{t("text")}</p>
          <ul className="space-y-4">
            {aboutTraitKeys.map((key) => (
              <li key={key} className="flex items-center gap-3 text-sm">
                <CircleAlert className="h-4 w-4 shrink-0 text-accent" aria-hidden />
                {t(`traits.${key}`)}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="grid grid-cols-2 border border-line bg-panel sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.labelKey}
            className="flex flex-col items-center justify-center gap-3 p-6 text-center"
          >
            <stat.icon className="h-6 w-6 text-accent" aria-hidden />
            <p className="text-3xl font-bold">{stat.value}</p>
            <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
              {tStats(stat.labelKey)}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

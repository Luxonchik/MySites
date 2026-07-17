import { CircleAlert } from "lucide-react";
import { useTranslations } from "next-intl";
import { aboutTraitKeys, languageSkills, stats } from "@/lib/content";
import { CountUp } from "@/components/ui/countUp";

const LEVEL_SEGMENTS = 5;

export function AboutSection() {
  const t = useTranslations("about");
  const tStats = useTranslations("stats");
  const tLang = useTranslations("languages");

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
      <div className="flex flex-col gap-6">
        <div className="grid grid-cols-3 border border-line bg-panel">
          {stats.map((stat) => (
            <div
              key={stat.labelKey}
              className="flex flex-col items-center justify-center gap-3 p-6 text-center"
            >
              <stat.icon className="h-6 w-6 text-accent" aria-hidden />
              <p className="text-3xl font-bold">
                <CountUp value={stat.value} />
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
                {tStats(stat.labelKey)}
              </p>
            </div>
          ))}
        </div>
        <div className="flex-1 border border-line bg-panel p-6">
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            {tLang("label")}
          </h3>
          <ul className="mt-5 space-y-5">
            {languageSkills.map((lang) => (
              <li key={lang.key}>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-sm font-semibold">
                    {tLang(`names.${lang.key}`)}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
                    {tLang(`levels.${lang.levelKey}`)}
                  </span>
                </div>
                <div
                  className="mt-2 flex gap-1"
                  role="meter"
                  aria-valuemin={0}
                  aria-valuemax={LEVEL_SEGMENTS}
                  aria-valuenow={lang.segments}
                  aria-label={`${tLang(`names.${lang.key}`)} - ${tLang(`levels.${lang.levelKey}`)}`}
                >
                  {Array.from({ length: LEVEL_SEGMENTS }, (_, i) => (
                    <span
                      key={i}
                      className={`h-1.5 flex-1 ${i < lang.segments ? "bg-accent" : "bg-line"}`}
                    />
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

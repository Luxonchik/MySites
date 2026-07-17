import { useTranslations } from "next-intl";
import { timelineItems } from "@/lib/content";
import { TimelineLine } from "@/components/home/timelineLine";

export function TimelineSection() {
  const t = useTranslations("timeline");

  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 pb-20">
      <div className="flex items-start gap-3">
        <span className="mt-2 h-px w-8 bg-accent" aria-hidden />
        <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          {t("label")}
        </h2>
      </div>
      <div className="relative mt-12">
        <TimelineLine />
        <ol className="space-y-12">
          {timelineItems.map((item, index) => {
            const alignRight = index % 2 === 1;
            return (
              <li
                key={item.key}
                data-reveal
                className={`relative pl-12 md:w-1/2 ${
                  alignRight
                    ? "md:ml-auto md:pl-12"
                    : "md:pl-0 md:pr-12 md:text-right"
                }`}
              >
                {/* ромб на линии */}
                <span
                  aria-hidden
                  className={`absolute left-4 top-1.5 h-3 w-3 -translate-x-1/2 rotate-45 border border-accent bg-background ${
                    alignRight
                      ? "md:left-0"
                      : "md:left-auto md:right-0 md:translate-x-1/2"
                  }`}
                />
                <div
                  className={`flex items-center gap-2 font-mono text-xs tracking-[0.15em] text-accent ${
                    alignRight ? "" : "md:justify-end"
                  }`}
                >
                  <item.icon className="h-4 w-4" aria-hidden />
                  <span>{item.period}</span>
                </div>
                <h3 className="mt-2 text-sm font-semibold">
                  {t(`items.${item.key}.title`)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {t(`items.${item.key}.text`)}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

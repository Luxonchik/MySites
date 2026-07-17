import { useTranslations } from "next-intl";
import { experienceHighlights } from "@/lib/content";
import { SectionHeading } from "@/components/ui/sectionHeading";

export function ExperienceSection() {
  const t = useTranslations("experience");

  return (
    <section id="experience" data-reveal className="mx-auto flex max-w-6xl flex-col gap-8 px-6 pb-16 md:flex-row">
      <SectionHeading label={t("label")} />
      <div className="grid flex-1 gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {experienceHighlights.map((highlight) => (
          <div key={highlight.key} className="flex items-center gap-4 bg-panel p-6">
            <highlight.icon className="h-6 w-6 shrink-0 text-accent" aria-hidden />
            <p className="text-xs leading-relaxed text-muted">
              {t(`items.${highlight.key}`)}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

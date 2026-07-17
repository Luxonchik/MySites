import { useTranslations } from "next-intl";
import { coreSkills } from "@/lib/content";
import { SectionHeading } from "@/components/ui/sectionHeading";

export function CoreSkillsSection() {
  const t = useTranslations("coreSkills");

  return (
    <section data-reveal className="mx-auto flex max-w-6xl flex-col gap-8 px-6 pb-16 md:flex-row">
      <SectionHeading label={t("label")} />
      <div className="grid flex-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {coreSkills.map((skill, index) => (
          <div
            key={skill.key}
            data-reveal
            style={{ transitionDelay: `${index * 80}ms` }}
            className="border border-line bg-panel p-6"
          >
            <skill.icon className="h-6 w-6 text-accent" aria-hidden />
            {/* min-h на 2 строки: длинный заголовок не сдвигает описание относительно соседних карточек */}
            <h3 className="mt-4 min-h-10 text-sm font-semibold">
              {t(`${skill.key}.title`)}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {t(`${skill.key}.description`)}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

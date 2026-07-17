import { coreSkills } from "@/lib/content";
import { SectionHeading } from "@/components/ui/sectionHeading";

export function CoreSkillsSection() {
  return (
    <section className="mx-auto flex max-w-6xl flex-col gap-8 px-6 pb-16 md:flex-row">
      <SectionHeading label="Core skills" />
      <div className="grid flex-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {coreSkills.map((skill) => (
          <div key={skill.title} className="border border-line bg-panel p-6">
            <skill.icon className="h-6 w-6 text-accent" aria-hidden />
            {/* min-h на 2 строки: длинный заголовок не сдвигает описание относительно соседних карточек */}
            <h3 className="mt-4 min-h-10 text-sm font-semibold">{skill.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {skill.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

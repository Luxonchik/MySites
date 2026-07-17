import { experienceHighlights } from "@/lib/content";
import { SectionHeading } from "@/components/ui/sectionHeading";

export function ExperienceSection() {
  return (
    <section id="experience" className="mx-auto flex max-w-6xl flex-col gap-8 px-6 pb-16 md:flex-row">
      <SectionHeading label="Experience highlights" />
      <div className="grid flex-1 gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {experienceHighlights.map((highlight) => (
          <div key={highlight.text} className="flex items-center gap-4 bg-panel p-6">
            <highlight.icon className="h-6 w-6 shrink-0 text-accent" aria-hidden />
            <p className="text-xs leading-relaxed text-muted">{highlight.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

import { techStack } from "@/lib/content";
import { SectionHeading } from "@/components/ui/sectionHeading";

export function TechStackSection() {
  return (
    <section id="skills" className="mx-auto flex max-w-6xl flex-col gap-8 px-6 pb-16 md:flex-row">
      <SectionHeading label="Tech stack" />
      <div className="grid flex-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {techStack.map((category) => (
          <div key={category.title} className="border border-line bg-panel p-5">
            <div className="flex items-center gap-3">
              <category.icon className="h-5 w-5 text-accent" aria-hidden />
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.1em]">
                {category.title}
              </h3>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              {category.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

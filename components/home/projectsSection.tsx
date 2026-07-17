import { ArrowUpRight } from "lucide-react";
import { contacts, projects } from "@/lib/content";
import { SectionHeading } from "@/components/ui/sectionHeading";

export function ProjectsSection() {
  return (
    <section id="projects" className="mx-auto flex max-w-6xl flex-col gap-8 px-6 pb-16 md:flex-row">
      <SectionHeading label="Featured projects" />
      <div className="flex-1">
        <div className="grid gap-4 lg:grid-cols-3">
          {projects.map((project) => (
            <article key={project.title} className="border border-line bg-panel p-5">
              {/* simplification: вместо скриншотов проектов — плейсхолдер; заменить на реальные превью в public/projects/ */}
              <div
                className="aspect-video border border-line bg-[linear-gradient(135deg,#141414_0%,#1d0a0a_100%)]"
                aria-hidden
              />
              <h3 className="mt-4 text-sm font-semibold">{project.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                {project.description}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="border border-line px-2 py-1 font-mono text-[10px] uppercase tracking-wide text-accent"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="mt-8 text-center">
          <a
            href={contacts.github.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent transition-opacity hover:opacity-80"
          >
            View all projects
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}

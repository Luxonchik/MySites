import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { contacts, projects } from "@/lib/content";
import { SectionHeading } from "@/components/ui/sectionHeading";
import { TiltCard } from "@/components/ui/tiltCard";

export function ProjectsSection() {
  const t = useTranslations("projects");

  return (
    <section id="projects" data-reveal className="mx-auto flex max-w-6xl flex-col gap-8 px-6 pb-16 md:flex-row">
      <SectionHeading label={t("label")} />
      <div className="flex-1">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <TiltCard key={project.title}>
              <article className="h-full border border-line bg-panel p-5">
                <div className="relative aspect-video overflow-hidden border border-line bg-[linear-gradient(135deg,#141414_0%,#1d0a0a_100%)]">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                      className="object-cover"
                    />
                  ) : (
                    // обложка-монограмма, пока нет реального скриншота в public/projects/
                    <span
                      aria-hidden
                      className="absolute inset-0 flex items-center justify-center font-mono text-6xl font-bold text-accent/15"
                    >
                      {project.title.charAt(0)}
                    </span>
                  )}
                  {project.pet && (
                    <span className="absolute left-0 top-0 bg-accent px-2 py-1 font-mono text-[10px] uppercase tracking-wide text-background">
                      {t("petBadge")}
                    </span>
                  )}
                </div>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <h3 className="text-sm font-semibold">
                    {project.href ? (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
                      >
                        {project.title}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                      </a>
                    ) : (
                      project.title
                    )}
                  </h3>
                  <span
                    className={`shrink-0 border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide ${
                      project.status === "live"
                        ? "border-accent text-accent"
                        : project.status === "wip"
                          ? "border-accent/60 text-accent"
                          : "border-line text-muted"
                    }`}
                  >
                    {t(`status.${project.status}`)}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {t(`descriptions.${project.descriptionKey}`)}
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
            </TiltCard>
          ))}
        </div>
        <div className="mt-8 text-center">
          <a
            href={contacts.github.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent transition-opacity hover:opacity-80"
          >
            {t("viewAll")}
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}

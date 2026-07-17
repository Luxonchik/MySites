import { useTranslations } from "next-intl";
import { aiCards } from "@/lib/content";
import { SectionHeading } from "@/components/ui/sectionHeading";

export function AiSection() {
  const t = useTranslations("ai");

  return (
    <section id="ai" data-reveal className="mx-auto flex max-w-6xl flex-col gap-8 px-6 pb-16 md:flex-row">
      <SectionHeading label={t("label")} />
      <div className="flex-1">
        <p className="max-w-2xl text-sm leading-relaxed text-muted">
          {t("intro")}
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {aiCards.map((card, index) => (
            <div
              key={card.key}
              data-reveal
              style={{ transitionDelay: `${index * 80}ms` }}
              className="border border-line bg-panel p-6"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center border border-accent">
                <card.icon className="h-5 w-5 text-accent" aria-hidden />
              </span>
              <h3 className="mt-4 text-sm font-semibold">
                {t(`cards.${card.key}.title`)}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {t(`cards.${card.key}.text`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

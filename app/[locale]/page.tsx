import { setRequestLocale } from "next-intl/server";
import { techStack } from "@/lib/content";
import { Header } from "@/components/layout/header";
import { Marquee } from "@/components/ui/marquee";
import { HeroSection } from "@/components/home/heroSection";
import { AboutSection } from "@/components/home/aboutSection";
import { TechStackSection } from "@/components/home/techStackSection";
import { AiSection } from "@/components/home/aiSection";
import { CoreSkillsSection } from "@/components/home/coreSkillsSection";
import { ProjectsSection } from "@/components/home/projectsSection";
import { TimelineSection } from "@/components/home/timelineSection";
import { Footer } from "@/components/layout/footer";

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Header />
      <main className="flex-1">
        <HeroSection />
        <Marquee items={techStack.flatMap((category) => category.items)} />
        <div className="h-10" aria-hidden />
        <AboutSection />
        <TimelineSection />
        <TechStackSection />
        <AiSection />
        <CoreSkillsSection />
        <ProjectsSection />
      </main>
      <Footer />
    </>
  );
}

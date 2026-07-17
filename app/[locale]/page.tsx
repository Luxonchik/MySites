import { setRequestLocale } from "next-intl/server";
import { SiteHeader } from "@/components/layout/siteHeader";
import { HeroSection } from "@/components/home/heroSection";
import { AboutSection } from "@/components/home/aboutSection";
import { TechStackSection } from "@/components/home/techStackSection";
import { CoreSkillsSection } from "@/components/home/coreSkillsSection";
import { ProjectsSection } from "@/components/home/projectsSection";
import { ExperienceSection } from "@/components/home/experienceSection";
import { SiteFooter } from "@/components/layout/siteFooter";

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <TechStackSection />
        <CoreSkillsSection />
        <ProjectsSection />
        <ExperienceSection />
      </main>
      <SiteFooter />
    </>
  );
}

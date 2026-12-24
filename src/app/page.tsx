import React from "react";
import { ProfileHeader } from "@/features/portfolio/components/profile-header";
import { SocialLinks } from "@/features/portfolio/components/social-links";
import { Summary } from "@/features/portfolio/components/summary";
import { Overview } from "@/features/portfolio/components/overview";
import { ProjectsShowcase } from "@/features/portfolio/components/projects-showcase";
import { AIArchitectureShowcase } from "@/features/portfolio/components/ai-architecture-showcase";
import { TechStackShowcase } from "@/features/portfolio/components/tech-stack-showcase";
import { ExperiencesShowcase } from "@/features/portfolio/components/experiences-showcase";
import { EducationShowcase } from "@/features/portfolio/components/education-showcase";
import { CertificationsShowcase } from "@/features/portfolio/components/certifications-showcase";
import { GitHubContributions } from "@/components/github-contributions";
import { SectionSeparator } from "@/components/panel";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, pageMetadata } from "@/lib/site";
import { SITE_CONTAINER } from "@/lib/layout";

export const metadata = pageMetadata({
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <div className="**:data-[slot=panel]:scroll-mt-[calc(var(--header-height)+var(--separator-height))]">
      <div className={SITE_CONTAINER}>
        <ProfileHeader />
        <Summary />
        <SocialLinks />
        <ProjectsShowcase />
        <SectionSeparator />

        <GitHubContributions />
        <SectionSeparator />

        <Overview />
        <SectionSeparator />

        <TechStackShowcase />
        <SectionSeparator />

        <ExperiencesShowcase />
        <SectionSeparator />

        <EducationShowcase />
        <SectionSeparator />

        <AIArchitectureShowcase />
        <SectionSeparator />

        <CertificationsShowcase />
      </div>
    </div>
  );
}

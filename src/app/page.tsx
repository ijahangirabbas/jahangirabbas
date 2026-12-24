import React from "react";
import { ProfileHeader } from "@/features/portfolio/components/profile-header";
import { ProjectsShowcase } from "@/features/portfolio/components/projects-showcase";
import { Overview } from "@/features/portfolio/components/overview";
import { AIArchitectureShowcase } from "@/features/portfolio/components/ai-architecture-showcase";
import { TechStackShowcase } from "@/features/portfolio/components/tech-stack-showcase";
import { ExperiencesShowcase } from "@/features/portfolio/components/experiences-showcase";
import { EducationShowcase } from "@/features/portfolio/components/education-showcase";
import { CertificationsShowcase } from "@/features/portfolio/components/certifications-showcase";
import { ContactShowcase } from "@/features/portfolio/components/contact-showcase";
import { GitHubContributions } from "@/components/github-contributions";
import { SectionSeparator } from "@/components/panel";
import { SITE_CONTAINER } from "@/lib/layout";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, pageMetadata } from "@/lib/site";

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
        <ProjectsShowcase />
        <SectionSeparator />

        <GitHubContributions />
        <SectionSeparator />

        <AIArchitectureShowcase />
        <SectionSeparator />

        <Overview />
        <SectionSeparator />

        <TechStackShowcase />
        <SectionSeparator />

        <div className="grid lg:grid-cols-2">
          <ExperiencesShowcase className="lg:border-r-0" />
          <EducationShowcase className="screen-line-join-mobile" />
        </div>
        <SectionSeparator />

        <CertificationsShowcase />
        <SectionSeparator />

        <ContactShowcase />
      </div>
    </div>
  );
}

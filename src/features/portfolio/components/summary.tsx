import React from "react";
import { Panel, PanelContent } from "@/components/panel";
import { USER } from "@/features/portfolio/data/user";
import {
  BriefcaseBusiness,
  CodeXml,
  GraduationCap,
  Lightbulb,
  Mail,
  MapPin,
} from "lucide-react";
import { cn } from "@/lib/utils";

export function Summary() {
  return (
    <Panel id="summary" className="screen-line-top-none screen-line-bottom-none">
      <h2 className="sr-only">Summary</h2>

      <PanelContent className="relative grid gap-x-4 gap-y-2.5 sm:grid-cols-2">
        {USER.jobs.map((job) => (
          <IntroRow
            key={`${job.title}-${job.company}`}
            className="order-1"
            icon={getJobIcon(job.title)}
          >
            {job.title} <span aria-label="at">@</span>{" "}
            <a
              href={job.experienceId ? `#experience-${job.experienceId}` : job.website}
              className="link-underline font-medium"
              {...(job.experienceId
                ? {}
                : { target: "_blank", rel: "noopener noreferrer" })}
            >
              {job.company}
            </a>
          </IntroRow>
        ))}

        <IntroRow className="order-3 sm:order-2" icon={<Mail className="size-4" />}>
          <a href={`mailto:${USER.email}`} className="link-underline">
            {USER.email}
          </a>
        </IntroRow>

        <IntroRow className="order-2 sm:order-3" icon={<MapPin className="size-4" />}>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(USER.address)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline"
          >
            {USER.address}
          </a>
        </IntroRow>

        <IntroRow className="order-4" icon={<GraduationCap className="size-4" />}>
          {USER.education}
        </IntroRow>

        <div
          className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 bg-[linear-gradient(to_bottom,var(--line)_4px,transparent_2px)] bg-size-[1px_6px] bg-repeat-y sm:block"
          aria-hidden
        />
      </PanelContent>
    </Panel>
  );
}

function IntroRow({
  icon,
  className,
  children,
}: {
  icon: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("flex items-center gap-4 text-sm", className)}>
      <div className="flex size-6 shrink-0 items-center justify-center rounded-md border border-muted-foreground/15 bg-muted ring-1 ring-border/50 ring-offset-1 ring-offset-background dark:ring-line [&_svg]:text-muted-foreground">
        {icon}
      </div>
      <p className="text-balance text-foreground">{children}</p>
    </div>
  );
}

function getJobIcon(title: string) {
  if (/(developer|engineer)/i.test(title)) return <CodeXml className="size-4" />;
  if (/(founder|co-founder)/i.test(title)) return <Lightbulb className="size-4" />;
  return <BriefcaseBusiness className="size-4" />;
}

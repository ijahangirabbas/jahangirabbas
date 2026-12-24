import React from "react";
import Link from "next/link";
import { PROJECTS } from "@/features/portfolio/data/projects";
import { SITE_CONTAINER } from "@/lib/layout";
import { pageMetadata } from "@/lib/site";
import { cn } from "@/lib/utils";
import { ArrowUpRight, ExternalLink, Github, Lock } from "lucide-react";

export const metadata = pageMetadata({
  title: "Projects",
  description:
    "Case studies of Jahangir Abbas projects, including Chaibook LLM, Equilibrium AI, RAG Subtitle Search, Persona AI, and freelance client platforms.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <div className={SITE_CONTAINER}>
      <div className="screen-line-bottom border-x border-line px-4 py-6">
        <h1 className="font-heading text-3xl font-medium tracking-tight text-foreground">
          Projects Directory
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Production applications, RAG pipelines, multi-LLM consensus engines, and freelance client platforms.
        </p>
      </div>

      <div className="screen-line-bottom grid border-x border-line md:grid-cols-2">
        {PROJECTS.map((project, index) => (
          <article
            key={project.id}
            className={cn(
              "flex min-w-0 flex-col border-line p-5",
              index > 0 && "border-t",
              index % 2 === 0 && "md:border-r",
              index === 1 && "md:border-t-0",
              index >= 2 && "md:border-t",
              index === PROJECTS.length - 1 &&
                PROJECTS.length % 2 === 1 &&
                "md:col-span-2 md:border-r-0"
            )}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xl font-medium tracking-tight text-foreground">
                {project.title}
              </h2>
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                {project.category}
              </span>
            </div>
            <p className="mt-1 font-mono text-sm text-muted-foreground">{project.subtitle}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.description}</p>

            {project.metrics && (
              <p className="mt-3 font-mono text-[11px] text-foreground/80">
                {[project.metrics.latency, project.metrics.accuracy].filter(Boolean).join(" · ")}
              </p>
            )}

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.tags.slice(0, 5).map((tag) => (
                <span
                  key={tag}
                  className="border border-line px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 text-xs">
              <Link
                href={`/projects/${project.id}`}
                className="flex items-center gap-1 font-medium text-foreground transition-colors hover:text-muted-foreground"
              >
                <span>View Case Study</span>
                <ArrowUpRight className="size-3.5" />
              </Link>

              <div className="flex items-center gap-3">
                {project.githubUrl && (
                  project.githubPrivate ? (
                    <span
                      className="inline-flex cursor-help select-none items-center gap-1 text-[11px] text-muted-foreground"
                      title="This repository is private."
                    >
                      <Lock className="size-3" />
                      <span>Private Repo</span>
                    </span>
                  ) : (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <Github className="size-3.5" />
                      <span>GitHub</span>
                    </a>
                  )
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 border border-line px-2 py-1 font-medium text-foreground transition-colors hover:bg-muted"
                  >
                    <ExternalLink className="size-3.5" />
                    <span>Live</span>
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

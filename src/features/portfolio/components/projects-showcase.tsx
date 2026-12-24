import React from "react";
import Link from "next/link";
import {
  Panel,
  PanelAction,
  PanelContent,
  PanelHeader,
  PanelTitle,
} from "@/components/panel";
import { PROJECTS } from "@/features/portfolio/data/projects";
import { ArrowUpRight, ExternalLink, Github, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

export function ProjectsShowcase() {
  const featured = PROJECTS.filter((project) => project.featured);

  return (
    <Panel id="projects">
      <PanelHeader>
        <div className="flex items-center justify-between gap-3">
          <PanelTitle>Featured Projects</PanelTitle>
          <PanelAction>
            <Link
              href="/projects"
              className="text-xs font-mono text-muted-foreground transition-colors hover:text-foreground"
            >
              View All ({PROJECTS.length}) →
            </Link>
          </PanelAction>
        </div>
      </PanelHeader>

      <PanelContent className="grid gap-0 p-0 md:grid-cols-2">
        {featured.map((project, index) => (
          <article
            key={project.id}
            className={cn(
              "flex min-w-0 flex-col border-line p-5",
              index > 0 && "border-t",
              index % 2 === 0 && "md:border-r",
              index === 1 && "md:border-t-0",
              index >= 2 && "md:border-t"
            )}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg font-semibold tracking-tight text-foreground">
                {project.title}
              </h3>
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                {project.category}
              </span>
            </div>

            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {project.subtitle}
            </p>

            {project.metrics?.latency && (
              <p className="mt-3 font-mono text-[11px] text-foreground/80">
                {project.metrics.latency}
              </p>
            )}

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.tags.slice(0, 4).map((tag) => (
                <span
                  key={tag}
                  className="border border-line px-2 py-0.5 font-mono text-[10px] text-foreground/80"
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
                <span>Read Case Study</span>
                <ArrowUpRight className="size-3.5" />
              </Link>

              <div className="flex items-center gap-3">
                {project.githubUrl &&
                  (project.githubPrivate ? (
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
                  ))}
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
      </PanelContent>
    </Panel>
  );
}

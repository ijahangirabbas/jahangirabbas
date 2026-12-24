import React from "react";
import Link from "next/link";
import { USER } from "@/features/portfolio/data/user";
import { ArrowUpRight } from "lucide-react";

export function ProfileHeader() {
  return (
    <div className="screen-line-top screen-line-bottom flex flex-col gap-4 border-x border-line px-4 py-6">
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center gap-1.5 border border-line bg-muted/40 px-2.5 py-0.5 text-xs text-muted-foreground">
          <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-mono text-[11px]">{USER.availability}</span>
        </span>
      </div>

      <div className="flex flex-col gap-2">
        <h1 className="font-heading text-[2rem]/none font-medium tracking-tight text-foreground">
          {USER.displayName}
        </h1>

        <p className="font-mono text-sm font-medium text-muted-foreground">
          {USER.title}
        </p>

        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {USER.bio}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <Link
          href="/contact"
          className="inline-flex items-center gap-1.5 border border-foreground bg-foreground px-3.5 py-1.5 text-xs font-medium text-background hover:opacity-90 transition-opacity"
        >
          <span>Hire for Freelance</span>
          <ArrowUpRight className="size-3.5" />
        </Link>

        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 border border-line px-3.5 py-1.5 text-xs font-medium text-foreground hover:bg-muted transition-colors"
        >
          <span>View Projects</span>
          <ArrowUpRight className="size-3.5" />
        </Link>
      </div>
    </div>
  );
}

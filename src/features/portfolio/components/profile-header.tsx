import React from "react";
import Link from "next/link";
import { USER } from "@/features/portfolio/data/user";

const PROFILE_ROWS = [
  { label: "Location", value: USER.address },
  { label: "Education", value: USER.education },
  { label: "Focus", value: USER.focus },
  { label: "Stack", value: USER.stack },
] as const;

const SOCIALS = [
  { name: "GitHub", href: USER.github },
  { name: "LinkedIn", href: USER.linkedin },
  { name: "X", href: USER.twitter },
] as const;

export function ProfileHeader() {
  return (
    <section
      data-slot="panel"
      className="screen-line-top screen-line-bottom border-x border-line"
    >
      <div className="grid lg:grid-cols-[minmax(0,1.65fr)_minmax(18rem,1fr)]">
        <div className="flex flex-col justify-center gap-5 px-4 py-8 sm:py-10 lg:border-r lg:border-line">
          <div className="flex flex-col gap-3">
            <h1 className="font-heading text-[2.15rem]/none font-semibold tracking-tight text-foreground sm:text-5xl">
              {USER.displayName}
            </h1>
            <p className="text-base font-medium text-muted-foreground sm:text-lg">
              {USER.title}
            </p>
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
              {USER.bio}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center border border-foreground bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              View Projects
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center border border-line px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              Hire for Freelance
            </Link>
          </div>
        </div>

        <aside className="flex flex-col border-t border-line lg:border-t-0">
          <div className="flex items-center gap-2 border-b border-line px-4 py-4">
            <span className="size-2 shrink-0 rounded-full bg-emerald-500" />
            <p className="text-sm text-foreground">{USER.availability}</p>
          </div>

          <dl className="flex flex-1 flex-col">
            {PROFILE_ROWS.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-3 border-b border-line px-4 py-3.5"
              >
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                  {row.label}
                </dt>
                <dd className="font-mono text-sm text-foreground">{row.value}</dd>
              </div>
            ))}
          </dl>

          <div className="grid grid-cols-3 gap-2 p-4">
            {SOCIALS.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center border border-line px-2 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted"
              >
                {item.name}
              </a>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}

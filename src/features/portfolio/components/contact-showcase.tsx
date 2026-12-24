import React from "react";
import Link from "next/link";
import {
  Panel,
  PanelContent,
  PanelHeader,
  PanelTitle,
} from "@/components/panel";
import { USER } from "@/features/portfolio/data/user";
import { ArrowUpRight } from "lucide-react";

export function ContactShowcase() {
  return (
    <Panel id="contact">
      <PanelHeader>
        <PanelTitle>Contact</PanelTitle>
      </PanelHeader>

      <PanelContent className="grid gap-0 p-0 md:grid-cols-2">
        <div className="flex flex-col justify-center gap-4 border-line p-5 md:border-r">
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Available for freelance AI engineering, RAG systems, and full-stack
            product work. Share a brief and I will reply within 24 hours.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 border border-foreground bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              <span>Hire for Freelance</span>
              <ArrowUpRight className="size-3.5" />
            </Link>
            <a
              href={`mailto:${USER.email}`}
              className="inline-flex items-center border border-line px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              {USER.email}
            </a>
          </div>
        </div>

        <dl className="flex flex-col border-t border-line md:border-t-0">
          <ContactRow label="Location" value={USER.address} />
          <ContactRow label="GitHub" href={USER.github} value="ijahangirabbas" />
          <ContactRow
            label="LinkedIn"
            href={USER.linkedin}
            value="jahangirabbas"
          />
          <ContactRow label="X" href={USER.twitter} value={USER.twitterHandle} />
        </dl>
      </PanelContent>
    </Panel>
  );
}

function ContactRow({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href?: string;
}) {
  return (
    <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-3 border-t border-line px-5 py-3.5 first:border-t-0">
      <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </dt>
      <dd className="min-w-0 truncate font-mono text-sm text-foreground">
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline"
          >
            {value}
          </a>
        ) : (
          value
        )}
      </dd>
    </div>
  );
}

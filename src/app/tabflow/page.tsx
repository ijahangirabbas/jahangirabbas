import React from "react";
import Link from "next/link";
import {
  Panel,
  PanelContent,
  PanelDescription,
  PanelHeader,
  PanelTitle,
  SectionSeparator,
} from "@/components/panel";
import {
  TABFLOW,
  TABFLOW_COMPARISON,
  TABFLOW_FAQS,
  TABFLOW_FEATURES,
  TABFLOW_SHORTCUTS,
  tabflowFaqJsonLd,
  tabflowSoftwareJsonLd,
} from "@/features/tabflow/data";
import { pageMetadata } from "@/lib/site";
import { SITE_CONTAINER } from "@/lib/layout";
import { ExternalLink, Github, Keyboard, ShieldCheck } from "lucide-react";

export const metadata = pageMetadata({
  title: TABFLOW.title,
  description: TABFLOW.description,
  path: TABFLOW.path,
  absoluteTitle: true,
});

export default function TabFlowPage() {
  return (
    <div className={SITE_CONTAINER}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(tabflowSoftwareJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(tabflowFaqJsonLd) }}
      />

      <div className="screen-line-bottom border-x border-line px-4 py-6">
        <div className="mb-1 flex flex-col gap-1 font-mono text-xs uppercase tracking-wider text-muted-foreground sm:flex-row sm:flex-wrap sm:items-center sm:gap-2">
          <span className="inline-flex items-center gap-2">
            <Keyboard className="size-4" />
            <span>{TABFLOW.category}</span>
          </span>
          <span className="hidden text-line sm:inline">•</span>
          <span>{TABFLOW.price}</span>
        </div>
        <h1 className="font-heading text-3xl font-medium tracking-tight text-foreground">
          TabFlow — Keyboard-First Previous Tab Switcher for Chrome
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {TABFLOW.heroStatement}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <a
            href={TABFLOW.chromeWebStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border border-foreground bg-foreground px-4 py-2 text-xs font-semibold text-background hover:opacity-90 transition-opacity"
          >
            <ExternalLink className="size-3.5" />
            <span>Install on Chrome Web Store</span>
          </a>
          <a
            href={TABFLOW.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border border-line px-4 py-2 text-xs font-semibold text-foreground hover:bg-muted transition-colors"
          >
            <Github className="size-3.5" />
            <span>View on GitHub</span>
          </a>
        </div>
        <p className="mt-3 font-mono text-[11px] text-muted-foreground">
          Publisher: {TABFLOW.publisher}
        </p>
      </div>

      <Panel>
        <PanelHeader>
          <PanelTitle>Keyboard shortcuts</PanelTitle>
          <PanelDescription>
            Default TabFlow shortcuts for jumping back through recently used tabs
          </PanelDescription>
        </PanelHeader>
        <PanelContent className="grid gap-0 p-0 md:grid-cols-3">
          {TABFLOW_SHORTCUTS.map((shortcut, index) => (
            <div
              key={shortcut.keys}
              className={`screen-line-top min-w-0 border-line p-4 ${
                index < TABFLOW_SHORTCUTS.length - 1 ? "md:border-r" : ""
              }`}
            >
              <kbd className="inline-flex border border-line bg-muted/40 px-2 py-1 font-mono text-xs text-foreground">
                {shortcut.keys}
              </kbd>
              <h2 className="mt-3 text-sm font-semibold tracking-tight text-foreground">
                {shortcut.title}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {shortcut.description}
              </p>
            </div>
          ))}
        </PanelContent>
      </Panel>

      <SectionSeparator />

      <Panel>
        <PanelHeader>
          <PanelTitle>Core features</PanelTitle>
          <PanelDescription>
            Workflow tools that stay on your device: switching, workspaces, recovery, and review
          </PanelDescription>
        </PanelHeader>
        <PanelContent className="grid gap-0 p-0 md:grid-cols-2">
          {TABFLOW_FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="screen-line-top min-w-0 border-line p-4 md:odd:border-r"
            >
              <h2 className="text-sm font-semibold tracking-tight text-foreground">
                {feature.title}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </PanelContent>
      </Panel>

      <SectionSeparator />

      <Panel>
        <PanelHeader>
          <PanelTitle>TabFlow vs QuicKey vs CLUT vs OneTab</PanelTitle>
          <PanelDescription>
            A factual comparison of previous-tab switching, workspaces, recovery, duplicate review, and privacy
          </PanelDescription>
        </PanelHeader>
        <PanelContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[44rem] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-line">
                  <th className="px-4 py-3 font-mono text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                    Capability
                  </th>
                  {TABFLOW_COMPARISON.columns.map((column) => (
                    <th
                      key={column}
                      className="px-4 py-3 font-mono text-[10px] font-medium uppercase tracking-wider text-foreground"
                    >
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {TABFLOW_COMPARISON.rows.map((row) => (
                  <tr key={row.capability} className="border-b border-line last:border-b-0">
                    <th className="align-top px-4 py-3 font-medium text-foreground">
                      {row.capability}
                    </th>
                    {row.values.map((value, index) => (
                      <td
                        key={`${row.capability}-${TABFLOW_COMPARISON.columns[index]}`}
                        className="align-top px-4 py-3 leading-relaxed text-muted-foreground"
                      >
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </PanelContent>
      </Panel>

      <SectionSeparator />

      <Panel>
        <PanelHeader>
          <PanelTitle>Privacy</PanelTitle>
          <PanelDescription>
            Local-only tab switching and workspace data, with no account required
          </PanelDescription>
        </PanelHeader>
        <PanelContent className="flex flex-col gap-3">
          <div className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
            <ShieldCheck className="mt-0.5 size-4 shrink-0 text-foreground" />
            <p>
              TabFlow is 100% local-only. It does not require an account and does not use cloud
              sync or tracking. Read the{" "}
              <a
                href={TABFLOW.privacyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline text-foreground"
              >
                TabFlow privacy policy
              </a>
              .
            </p>
          </div>
        </PanelContent>
      </Panel>

      <SectionSeparator />

      <Panel>
        <PanelHeader>
          <PanelTitle>Frequently asked questions</PanelTitle>
          <PanelDescription>
            Answers about previous-tab shortcuts, windows, privacy, alternatives, and Chrome shortcut settings
          </PanelDescription>
        </PanelHeader>
        <PanelContent className="flex flex-col gap-0 p-0">
          {TABFLOW_FAQS.map((item) => (
            <div key={item.question} className="screen-line-top border-line p-4">
              <h2 className="text-sm font-semibold tracking-tight text-foreground">
                {item.question}
              </h2>
              <p className="mt-2 max-w-3xl text-xs leading-relaxed text-muted-foreground">
                {item.answer}
              </p>
            </div>
          ))}
        </PanelContent>
      </Panel>

      <div className="flex flex-wrap items-center gap-4 border-x border-line screen-line-top px-4 py-4">
        <a
          href={TABFLOW.chromeWebStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 border border-foreground bg-foreground px-4 py-2 text-xs font-semibold text-background hover:opacity-90 transition-opacity"
        >
          <ExternalLink className="size-4" />
          <span>Install on Chrome Web Store</span>
        </a>
        <a
          href={TABFLOW.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 border border-line px-4 py-2 text-xs font-semibold text-foreground hover:bg-muted transition-colors"
        >
          <Github className="size-4" />
          <span>View on GitHub</span>
        </a>
        <Link
          href="/projects"
          className="text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          Back to projects
        </Link>
      </div>
    </div>
  );
}

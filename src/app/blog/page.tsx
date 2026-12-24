import React from "react";
import Link from "next/link";
import { BLOG_POSTS } from "@/features/portfolio/data/blog";
import { SITE_CONTAINER } from "@/lib/layout";
import { pageMetadata } from "@/lib/site";
import { cn } from "@/lib/utils";
import { ArrowUpRight, BookOpen, Clock } from "lucide-react";

export const metadata = pageMetadata({
  title: "Blog",
  description:
    "Technical articles by Jahangir Abbas on RAG retrieval latency, multi-LLM consensus architectures, prompt engineering, and production AI guardrails.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <div className={SITE_CONTAINER}>
      <div className="screen-line-bottom border-x border-line px-4 py-6">
        <div className="mb-1 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">
          <BookOpen className="size-4" />
          <span>Engineering Writings & Notes</span>
        </div>
        <h1 className="font-heading text-3xl font-medium tracking-tight text-foreground">
          Technical Articles
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Deep dives into RAG retrieval latency, multi-LLM consensus architectures, prompt engineering patterns, and production system guardrails.
        </p>
      </div>

      <div className="screen-line-bottom grid border-x border-line md:grid-cols-2">
        {BLOG_POSTS.map((post, index) => (
          <article
            key={post.slug}
            className={cn(
              "flex min-w-0 flex-col border-line p-5",
              index > 0 && "border-t",
              index % 2 === 0 && "md:border-r",
              index === 1 && "md:border-t-0",
              index >= 2 && "md:border-t",
              index === BLOG_POSTS.length - 1 &&
                BLOG_POSTS.length % 2 === 1 &&
                "md:col-span-2 md:border-r-0"
            )}
          >
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              {post.category} • {post.date}
            </p>
            <h2 className="mt-2 text-xl font-medium tracking-tight text-foreground">
              {post.title}
            </h2>
            <p className="mt-1 font-mono text-xs font-medium text-muted-foreground">{post.subtitle}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>

            <div className="mt-auto flex items-center justify-between border-t border-line pt-4 text-xs">
              <div className="flex items-center gap-1.5 font-mono text-muted-foreground">
                <Clock className="size-3.5" />
                <span>{post.readTime}</span>
              </div>

              <Link
                href={`/blog/${post.slug}`}
                className="flex items-center gap-1 font-medium text-foreground transition-colors hover:text-muted-foreground"
              >
                <span>Read Article</span>
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
